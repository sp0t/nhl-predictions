from database import database
import pandas as pd
import csv
from datetime import datetime

engine = database.connect_to_db()
engine.execute("CREATE TABLE IF NOT EXISTS graph_table(id SERIAL PRIMARY KEY, betdate TEXT, away TEXT, home TEXT, bet TEXT, american TEXT, decimal TEXT, result TEXT, wcount TEXT, ncount TEXT, run_win TEXT, RC TEXT, risk TEXT, pl TEXT, f_pos TEXT, s_pos TEXT, f_neg TEXT, s_neg TEXT);")

with open('Book1.csv', mode='r') as file:
    csv_reader = csv.DictReader(file)
    for row in csv_reader:
        