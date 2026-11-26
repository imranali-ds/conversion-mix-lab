"""Independently verify the conversion dashboard with Python and SQLite."""
import json
import sqlite3
from pathlib import Path
from math import isclose

rows = json.loads(Path(__file__).with_name("data.json").read_text())
db = sqlite3.connect(":memory:")
db.execute("""CREATE TABLE counts(channel TEXT, audience TEXT, sessions INTEGER CHECK(sessions>0),
           orders INTEGER CHECK(orders BETWEEN 0 AND sessions), PRIMARY KEY(channel,audience))""")
db.executemany("INSERT INTO counts VALUES(:channel,:audience,:sessions,:orders)", rows)
observed = dict(db.execute("SELECT channel, 100.0*sum(orders)/sum(sessions) FROM counts GROUP BY channel"))
assert observed == {"Search": 20.0, "Social": 10.4}
pooled, = db.execute("SELECT 1.0*sum(CASE WHEN audience='Returning' THEN sessions ELSE 0 END)/sum(sessions) FROM counts").fetchone()
assert pooled == 0.5
for pct in range(101):
    weight = pct / 100
    adjusted = dict(db.execute("""SELECT channel, SUM(100.0*orders/sessions*
                  CASE audience WHEN 'Returning' THEN ? ELSE 1-? END)
                  FROM counts GROUP BY channel""", (weight, weight)))
    assert isclose(adjusted["Search"], 4 + 20*weight)
    assert isclose(adjusted["Social"], 6 + 22*weight)
    assert adjusted["Social"] > adjusted["Search"]
    if weight == pooled:
        print("At the pooled mix:", adjusted)
print("Observed:", observed)
print("Validated the pooled share and all 101 audience mixes.")
