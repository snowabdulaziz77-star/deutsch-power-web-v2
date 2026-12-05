import sqlite3
import unittest


class AtomicXpTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.db.executescript("""
            CREATE TABLE users (
                tg_id INTEGER PRIMARY KEY, xp INTEGER DEFAULT 0,
                streak INTEGER DEFAULT 0, best INTEGER DEFAULT 0,
                freeze INTEGER DEFAULT 1, last_day TEXT
            );
            CREATE TABLE xp_events (
                tg_id INTEGER, kind TEXT, ref TEXT, day TEXT, xp INTEGER,
                UNIQUE(tg_id, kind, ref, day)
            );
            CREATE TABLE daily_activity (
                tg_id INTEGER, day TEXT, xp INTEGER,
                PRIMARY KEY(tg_id, day)
            );
            INSERT INTO users(tg_id) VALUES (7);
        """)

    def tearDown(self):
        self.db.close()

    def award(self, ref):
        insert = """INSERT INTO xp_events (tg_id, kind, ref, day, xp)
            SELECT ?, ?, ?, ?, MIN(?, MAX(0, ? - COALESCE(SUM(xp), 0)))
            FROM xp_events
            WHERE tg_id = ? AND day = ? AND kind = ?
            HAVING MIN(?, MAX(0, ? - COALESCE(SUM(xp), 0))) > 0
            ON CONFLICT(tg_id, kind, ref, day) DO NOTHING"""
        self.db.execute(insert, (7, "learn_word", ref, "2026-12-06", 3, 150,
                                 7, "2026-12-06", "learn_word", 3, 150))
        inserted = self.db.execute("SELECT changes()").fetchone()[0]
        self.db.execute("""UPDATE users SET xp=xp+COALESCE(
            (SELECT xp FROM xp_events WHERE tg_id=7 AND kind='learn_word' AND ref=? AND day='2026-12-06'),0)
            WHERE tg_id=7 AND changes()>0""", (ref,))
        self.db.execute("""INSERT INTO daily_activity(tg_id,day,xp)
            SELECT 7,'2026-12-06',(SELECT xp FROM xp_events WHERE tg_id=7 AND kind='learn_word' AND ref=? AND day='2026-12-06')
            WHERE changes()>0
            ON CONFLICT(tg_id,day) DO UPDATE SET xp=xp+excluded.xp""", (ref,))
        return inserted

    def test_daily_cap_cannot_be_exceeded(self):
        for i in range(60):
            self.award(str(i))
        total = self.db.execute("SELECT SUM(xp) FROM xp_events").fetchone()[0]
        user_xp = self.db.execute("SELECT xp FROM users WHERE tg_id=7").fetchone()[0]
        self.assertEqual(total, 150)
        self.assertEqual(user_xp, 150)

    def test_duplicate_event_does_not_award_twice(self):
        self.assertEqual(self.award("same-event"), 1)
        self.assertEqual(self.award("same-event"), 0)
        self.assertEqual(self.db.execute("SELECT xp FROM users WHERE tg_id=7").fetchone()[0], 3)


if __name__ == "__main__":
    unittest.main()
