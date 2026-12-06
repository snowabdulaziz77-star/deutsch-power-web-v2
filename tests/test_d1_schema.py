import sqlite3
import unittest
from pathlib import Path


class D1SchemaTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        schema = Path(__file__).resolve().parents[1] / "schema.sql"
        self.db.executescript(schema.read_text(encoding="utf-8"))

    def tearDown(self):
        self.db.close()

    def test_worker_tables_and_required_columns_exist(self):
        expected = {
            "users": {"tg_id", "name", "level", "xp", "streak", "best", "freeze", "last_day", "goal"},
            "xp_events": {"tg_id", "kind", "ref", "day", "xp"},
            "daily_activity": {"tg_id", "day", "xp"},
        }
        for table, columns in expected.items():
            actual = {row[1] for row in self.db.execute(f"PRAGMA table_info({table})")}
            self.assertTrue(columns <= actual, f"{table} is missing {columns - actual}")

    def test_schema_is_idempotent(self):
        schema = Path(__file__).resolve().parents[1] / "schema.sql"
        self.db.executescript(schema.read_text(encoding="utf-8"))
        self.db.execute("INSERT INTO users (tg_id, name) VALUES (123, 'Test')")
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM users").fetchone()[0], 1)

    def test_xp_event_reference_is_idempotent(self):
        self.db.execute("INSERT INTO users (tg_id) VALUES (123)")
        self.db.execute(
            "INSERT INTO xp_events (tg_id, kind, ref, day, xp) VALUES (?, ?, ?, ?, ?)",
            (123, "learn_word", "event-1", "2026-12-06", 3),
        )
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute(
                "INSERT INTO xp_events (tg_id, kind, ref, day, xp) VALUES (?, ?, ?, ?, ?)",
                (123, "learn_word", "event-1", "2026-12-06", 3),
            )


if __name__ == "__main__":
    unittest.main()
