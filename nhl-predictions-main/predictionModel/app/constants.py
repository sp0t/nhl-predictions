import os

# base path of the src/ directory
BASE_PATH = os.path.dirname(os.path.abspath(__file__))

LR_MODEL_NAME = os.path.join(BASE_PATH, "model.pkl")
LR_SCALER_NAME = os.path.join(BASE_PATH, "scaler.pkl")

DATA_PATH = os.path.join(BASE_PATH, "..", "data")
RAW_DATA_PATH = os.path.join(DATA_PATH, "games")
RANDOM_SELECTED_GAMES = os.path.join(DATA_PATH, "random_selected_games", "random")

DUPLICATED_PLAYERS_CSV = os.path.join(DATA_PATH, "duplicated_players.csv")

# this many players will be considered per team (logistic-regression model, maybe others TBD)
MAX_PLAYERS_TO_CONSIDER_PER_TEAM = 10  # NOTE (this should be a hyper parameter)

