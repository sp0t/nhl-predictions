import os
import shutil
import random

from app.constants import RANDOM_SELECTED_GAMES, RAW_DATA_PATH
from app.utils import get_game_json_files

def move_random_files(source_dir, target_dir, num_files):
    """
    Move a specified number of JSON files from one directory to another, chosen randomly.
    
    Parameters:
        source_dir (str): The directory from which to move files.
        target_dir (str): The directory to which the files should be moved.
        num_files (int): The number of files to move.
    """
    # Ensure the target directory exists
    if not os.path.exists(target_dir):
        os.makedirs(target_dir)

    # Get a list of all JSON files in the source directory
    files = get_game_json_files(source_dir)

    # Choose a random sample of files to move
    files_to_move = random.sample(files, num_files)

    # Move the selected files to the target directory
    for source_path in files_to_move:
        filename = os.path.basename(source_path)
        target_path = os.path.join(target_dir, filename)

        print(f"Moving file {filename} to {target_path}")
        
        shutil.move(source_path, target_path)

# Define the source and target directories
if __name__ == '__main__':
    # create the directory if it does not exist
    if not os.path.exists(RANDOM_SELECTED_GAMES):
        os.makedirs(RANDOM_SELECTED_GAMES)
    
    move_random_files(RAW_DATA_PATH, RANDOM_SELECTED_GAMES, 9)

