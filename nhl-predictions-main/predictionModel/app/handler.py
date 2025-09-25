import os
import json
import pandas as pd
import joblib

from constants import LR_MODEL_NAME, LR_SCALER_NAME, RAW_DATA_PATH
from utils import drop_columns, encode_position, get_game_json_files, get_pivot_df, get_pandas_dataframe as get_pandas_dataframe_training, train_lr_model

def get_pandas_dataframe(event):
    """
    Loops over the json files and reads them into a pandas dataframe. 
    """
    df = pd.DataFrame(event)
    # not relevant for this use case (used during training)
    df["source_file"] = "event" 
    return df


def handler(event, context):
    # make sure there are no duplicated players in the dataframe
    df = get_pandas_dataframe(event)
    df = df.drop_duplicates(subset=['game_id', 'player_id'])

    df = encode_position(df)  # hot encode position
    df = drop_columns(df)  # drop unnecessary columns
    df_pivot = get_pivot_df(df)  # pivot the dataframe (changing to one game per row)
    
    # replace NaN values with 0
    df_pivot.fillna(0, inplace=True)
    
    # Load the features and the scaler to scale the features
    df_pivot = df_pivot.fillna(0)
    X = df_pivot.drop("label", axis=1)
    X = X[sorted(X.columns)]

    loaded_scaler = joblib.load(LR_SCALER_NAME)
    expected_features = list(loaded_scaler.get_feature_names_out())

    error = False
    missing_features = []

    # Check for missing expected features in the dataframe
    for feature in expected_features:
        if feature not in X.columns:
            missing_features.append(feature)
            error = True

    # Check for unexpected features in the dataframe
    unexpected_features = []
    for feature in X.columns:
        if feature not in expected_features:
            unexpected_features.append(feature)
            error = True
            
    if error:
        error_message = "Mismatch in dataframe features:"
        if missing_features:
            error_message += f"\nMissing features from dataframe: {', '.join(missing_features)}"
        if unexpected_features:
            error_message += f"\nUnexpected features in dataframe: {', '.join(unexpected_features)}"
        raise ValueError(error_message)

    X_scaled = loaded_scaler.transform(X)
    
    # Load the model
    model = joblib.load(LR_MODEL_NAME)

    # Predict the probability of the home team winning
    # return the percentage of the home team winning
    probabilities = model.predict_proba(X_scaled)
    print(probabilities)
    rounded_number = round(probabilities[:, 1][0], 4)
    
    responseBody = [
    {
      'modelName': 'logistic_regression_1',
      'homeTeamWinProbability': rounded_number
    },
    ]
    print('response:')
    print(responseBody)

    return json.dumps(responseBody)
