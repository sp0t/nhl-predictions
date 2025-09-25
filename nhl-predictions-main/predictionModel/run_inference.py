import os
import json

from app.constants import RANDOM_SELECTED_GAMES
from app.handler import handler


if __name__ == "__main__":
    for file in os.listdir(RANDOM_SELECTED_GAMES):
        path = os.path.join(RANDOM_SELECTED_GAMES, file)
        print(f"Running inference on {path}")

        with open(path) as f:
            event = json.load(f)

        handler(event, None)
