import pandas as pd
from typing import List
import joblib

from app.constants import DUPLICATED_PLAYERS_CSV, LR_MODEL_NAME, LR_SCALER_NAME, RAW_DATA_PATH
from app.utils import (
    drop_columns,
    encode_position,
    get_pivot_df,
    check_for_duplicated_players,
    get_pandas_dataframe,
    get_game_json_files,
    train_lr_model
)


if __name__ == "__main__":
    json_paths = get_game_json_files(RAW_DATA_PATH)
    df = get_pandas_dataframe(json_paths)
    dups = check_for_duplicated_players(df)

    if not dups.empty:
        dups.to_csv(DUPLICATED_PLAYERS_CSV, index=False)
        print(f"Found duplicated players in the following games: {dups.game_id.unique()}")

    # make sure there are no duplicated players in the dataframe
    df = df.drop_duplicates(subset=['game_id', 'player_id'])

    df = encode_position(df)  # hot encode position
    df = drop_columns(df)  # drop unnecessary columns
    df_pivot = get_pivot_df(df)  # pivot the dataframe (changing to one game per row)
    
    # replace NaN values with 0
    df_pivot.fillna(0, inplace=True)

    # train logistic regression model and save both model and scaler for inference
    model, scaler = train_lr_model(df_pivot)
    joblib.dump(model, LR_MODEL_NAME)
    joblib.dump(scaler, LR_SCALER_NAME)
