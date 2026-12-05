import sqlite3
import tempfile
import unittest
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
from export_sqlite_to_d1 import export


class MigrationExportTests(unittest.TestCase):
    def test_exports_user_totals_and_daily_activity_idempotently(self):
        with tempfile.TemporaryDirectory() as tmp:
            db = Path(tmp) / "source.db"
            con = sqlite3.connect(db)
            con.execute("""CREATE TABLE users (
                id INTEGER PRIMARY KEY, name TEXT, level TEXT, xp INTEGER,
                streak INTEGER, last_day TEXT, dxp INTEGER, dday TEXT
            )""")
            con.execute(
                "INSERT INTO users VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
                (12345, "O'Brien", "B1", 120, 4, "2026-12-05", 20, "2026-12-05")
            )
            con.commit()
            con.close()

            output = export(db)
            self.assertIn("VALUES (12345, 'O''Brien', 'B1', 120, 4, 4, 1", output)
            self.assertIn("INSERT INTO daily_activity", output)
            self.assertIn("MAX(users.xp, excluded.xp)", output)
            self.assertIn("MAX(daily_activity.xp, excluded.xp)", output)

    def test_refuses_database_without_users_table(self):
        with tempfile.TemporaryDirectory() as tmp:
            db = Path(tmp) / "empty.db"
            sqlite3.connect(db).close()
            with self.assertRaisesRegex(ValueError, "users table"):
                export(db)


if __name__ == "__main__":
    unittest.main()
