-- DeutschPower Cloudflare D1 schema.
-- Safe to apply more than once. Keep this file in sync with worker.js and the
-- local SQLite -> D1 exporter in tools/export_sqlite_to_d1.py.

CREATE TABLE IF NOT EXISTS users (
  tg_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL DEFAULT '',
  level TEXT NOT NULL DEFAULT 'A1',
  xp INTEGER NOT NULL DEFAULT 0 CHECK (xp >= 0),
  streak INTEGER NOT NULL DEFAULT 0 CHECK (streak >= 0),
  best INTEGER NOT NULL DEFAULT 0 CHECK (best >= 0),
  freeze INTEGER NOT NULL DEFAULT 1 CHECK (freeze >= 0),
  last_day TEXT,
  goal INTEGER NOT NULL DEFAULT 50 CHECK (goal > 0)
);

CREATE TABLE IF NOT EXISTS xp_events (
  tg_id INTEGER NOT NULL,
  kind TEXT NOT NULL,
  ref TEXT NOT NULL,
  day TEXT NOT NULL,
  xp INTEGER NOT NULL CHECK (xp > 0),
  PRIMARY KEY (tg_id, kind, ref, day)
);

CREATE INDEX IF NOT EXISTS idx_xp_events_daily_kind
  ON xp_events (tg_id, day, kind);

CREATE TABLE IF NOT EXISTS daily_activity (
  tg_id INTEGER NOT NULL,
  day TEXT NOT NULL,
  xp INTEGER NOT NULL DEFAULT 0 CHECK (xp >= 0),
  PRIMARY KEY (tg_id, day)
);

CREATE INDEX IF NOT EXISTS idx_users_leaderboard
  ON users (xp DESC, tg_id ASC);
