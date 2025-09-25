import os
import pandas as pd
from typing import List
import joblib

from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score

from constants import MAX_PLAYERS_TO_CONSIDER_PER_TEAM

def encode_position(df: pd.DataFrame):
    """
    Position should be hot encoded and ensure all expected position columns are present.
    """
    # df = df.rename(columns={"current_game_position": "position"})
    # Create dummy variables
    df = pd.get_dummies(df, columns=["position"], prefix='is_position')
    
    # Define all expected positions
    expected_positions = ['C', 'D', 'G', 'L', 'R', 'F']
    expected_columns = ['is_position_' + pos for pos in expected_positions]

    # Check if expected columns are in the dataframe, add if missing
    for col in expected_columns:
        if col not in df.columns:
            df[col] = 0  # Add missing column with default value of 0

    # Optionally, to ensure consistent column order
    df = df.reindex(columns = sorted(df.columns))

    return df


def drop_columns(df):
    """
    Some columns are not needed for the prediction.
    """
    to_drop = ["is_goaltender", "is_forward", "player_id", "source_file"]
    for col in df.columns:
        if col.startswith("current_game_"):
            to_drop.append(col)

    return df.drop(columns=to_drop)


def get_pivot_df(df: pd.DataFrame):
    game_stats_cols = ['game_id', 'start_time', 'home_team_won']
    player_stats_cols = [c for c in df.columns if c not in game_stats_cols]

    # Step 1: Initialize an empty DataFrame for the pivoted data
    pivoted_data = []

    # Step 2: Iterate through each unique game_id
    for game_id, group_df in df.groupby("game_id"):
        # it's important to sort the data, so that the model can learn to
        # pay more attention to the first players in the list
        sorting_cols = ["plays_for_home_team", "recent_form_time_on_ice"];
        group_df.sort_values(by=sorting_cols, ascending=False, inplace=True)
        
        # Initialize a container for the current game's player stats
        game_info = group_df.iloc[0][['home_team_won']].to_dict()

        # Initialize a container for the current game's player stats
        player_stats = {}
        
        # Track player count to differentiate player columns
        player_count = 1

        # Step 4: Process Player-Level Data 
        # first lets add home team data 
        home_team_df = group_df.loc[group_df["plays_for_home_team"] == 1]
        for index in range(MAX_PLAYERS_TO_CONSIDER_PER_TEAM):
            # get the row from the dataframe, by the index
            if index < len(home_team_df):
                row = home_team_df.iloc[index]
            else:
                row = pd.Series({k: None for k in player_stats_cols}, dtype='object')

            for stat in player_stats_cols:
                column_name = f'player_{player_count}_{stat}'
                player_stats[column_name] = row[stat]
            
            # Increment player count after processing each player
            player_count += 1

        # secondly lets add away team data
        away_team_df = group_df.loc[group_df["plays_for_home_team"] == 0]
        for index in range(MAX_PLAYERS_TO_CONSIDER_PER_TEAM):
            if index < len(away_team_df):
                row = away_team_df.iloc[index]
            else:
                row = pd.Series({k: None for k in player_stats_cols}, dtype='object')
            for stat in player_stats_cols:
                column_name = f'player_{player_count}_{stat}'
                player_stats[column_name] = row[stat]
            
            # Increment player count after processing each player
            player_count += 1
            
        # Combine game-level and player-level data
        game_row = {**player_stats}
        game_row["label"] = game_info["home_team_won"]
        
        # Step 6: Append to the final DataFrame
        pivoted_data.append(game_row)

    return pd.DataFrame(pivoted_data)


def get_game_json_files(path: str):
    """
    Helper function that returns all the json file paths from the directory.
    """
    json_files = []
    for season_dir in os.listdir(path):
        for game_json in os.listdir(os.path.join(path, season_dir)):
            if not game_json.endswith(".json"):
                raise Exception("Unexpected file in directory")

            json_files.append(os.path.join(path, season_dir, game_json))

    return json_files


def get_pandas_dataframe(json_paths: List[str]):
    """
    Loops over the json files and reads them into a pandas dataframe. 
    """
    data = []
    for json_file in json_paths:
        _df = pd.read_json(json_file)
        _df["source_file"] = json_file
        data.append(_df)

    return pd.concat(data, ignore_index=True)


def check_for_duplicated_players(df: pd.DataFrame):
    """
    Check for duplicated players in the dataframe.
    """
    duplicate_player_ids_in_game = []
    for game_id, df_game in df.groupby('game_id'):
        # check if df_game has duplicated player_ids
        if df_game.player_id.duplicated().any():
            duplicate_player_ids_in_game.append(game_id)

    games_with_duplicated_players = df.loc[df.game_id.isin(duplicate_player_ids_in_game)]
    # find duplicates by `game_id` and `player_id`
    dups = games_with_duplicated_players[games_with_duplicated_players.duplicated(subset=['game_id', 'player_id'], keep=False)]
    # sort by `game_id` and `player_id` so they are one below the other
    return dups.sort_values(by=['game_id', 'player_id'])


def train_lr_model(df: pd.DataFrame, random_state=42, test_split=0.2):
    """
    Train logistic regression model.
    """
    X = df.drop('label', axis=1)  # Features
    # sort the columns so that the player_1_ columns are first
    X = X[sorted(X.columns)]

    y = df['label']  # Target variable
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=test_split, random_state=random_state)

    # save X_test for inference
    X_test.to_csv("X_test.csv", index=False)

    # Feature scaling
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    print(X_test_scaled.shape)

    # Model selection and training
    model = LogisticRegression(C=1.0, penalty='l2', solver='lbfgs', max_iter=1000)
    model.fit(X_train_scaled, y_train)

    # Prediction and evaluation
    y_pred = model.predict(X_test_scaled)
    print(model.predict_proba(X_test_scaled))
    accuracy = accuracy_score(y_test, y_pred)

    print(f"Model Accuracy (random_state: {random_state}): {accuracy}")
    print(f"Training with {len(X_train)} samples")
    print(f"Testing with {len(X_test)} samples")

    return model, scaler
