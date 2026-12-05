#!/usr/bin/env python3
"""Export local DeutschPower SQLite user totals to idempotent Cloudflare D1 SQL.

This script reads the database locally. It does not connect to Cloudflare or upload
Telegram IDs/names. Review the generated SQL before running Wrangler.
"""
from __future__ import annotations

import argparse
import sqlite3
from pathlib import Path
import re


def sql(value):
    if value is None:
        return "NULL"
    if isinstance(value, bool):
        return "1" if value else "0"
    if isinstance(value, (int, float)):
        return str(value)
    return "'" + str(value).replace("'", "''") + "'"


def export(source: Path) -> str:
    if not source.is_file():
        raise FileNotFoundError(f"SQLite database not found: {source}")
    connection = sqlite3.connect(f"file:{source.resolve()}?mode=ro", uri=True)
    connection.row_factory = sqlite3.Row
    try:
        table = connection.execute(
            "SELECT 1 FROM sqlite_master WHERE type='table' AND name='users'"
        ).fetchone()
        if not table:
            raise ValueError("The source database has no users table.")
        columns = {row["name"] for row in connection.execute("PRAGMA table_info(users)")}
        required = {"id", "name", "level", "xp", "streak", "last_day"}
        missing = required - columns
        if missing:
            raise ValueError("Missing required users columns: " + ", ".join(sorted(missing)))

        rows = connection.execute("SELECT * FROM users ORDER BY id").fetchall()
        output = [
            "-- Generated locally by tools/export_sqlite_to_d1.py",
            "-- Contains Telegram user IDs and display names; keep this file private.",
            "-- Re-running is safe: existing XP and daily totals are never reduced.",
        ]
        for row in rows:
            uid = int(row["id"])
            if uid <= 0:
                continue
            name = str(row["name"] or "")[:80]
            level = row["level"] if row["level"] in {"A1", "A2", "B1", "B2", "C1", "C2"} else "A1"
            xp = max(0, int(row["xp"] or 0))
            streak = max(0, int(row["streak"] or 0))
            best = max(streak, int(row["best"] or 0)) if "best" in columns else streak
            freeze = max(0, int(row["freeze"] or 0)) if "freeze" in columns else 1
            goal = max(1, int(row["goal"] or 50)) if "goal" in columns else 50
            last_day = row["last_day"]
            if last_day and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(last_day)):
                last_day = None

            output.append(
                "INSERT INTO users (tg_id, name, level, xp, streak, best, freeze, last_day, goal) "
                f"VALUES ({uid}, {sql(name)}, {sql(level)}, {xp}, {streak}, {best}, {freeze}, "
                f"{sql(last_day)}, {goal}) "
                "ON CONFLICT(tg_id) DO UPDATE SET "
                "name = CASE WHEN excluded.name <> '' THEN excluded.name ELSE users.name END, "
                "level = excluded.level, xp = MAX(users.xp, excluded.xp), "
                "streak = CASE WHEN COALESCE(excluded.last_day, '') >= COALESCE(users.last_day, '') "
                "THEN excluded.streak ELSE users.streak END, "
                "best = MAX(users.best, excluded.best), freeze = MAX(users.freeze, excluded.freeze), "
                "last_day = MAX(COALESCE(users.last_day, ''), COALESCE(excluded.last_day, ''));"
            )

            if {"dday", "dxp"} <= columns:
                day, daily_xp = row["dday"], max(0, int(row["dxp"] or 0))
                if day and daily_xp and re.fullmatch(r"\d{4}-\d{2}-\d{2}", str(day)):
                    output.append(
                        "INSERT INTO daily_activity (tg_id, day, xp) "
                        f"VALUES ({uid}, {sql(day)}, {daily_xp}) "
                        "ON CONFLICT(tg_id, day) DO UPDATE SET "
                        "xp = MAX(daily_activity.xp, excluded.xp);"
                    )
        output.append(f"-- Exported {len(rows)} source user rows.")
        return "\n".join(output) + "\n"
    finally:
        connection.close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=Path("deutsch_power.db"))
    parser.add_argument("--output", type=Path, default=Path("migration.sql"))
    args = parser.parse_args()
    sql_text = export(args.source)
    args.output.write_text(sql_text, encoding="utf-8")
    print(f"Prepared D1 migration SQL for {sum(1 for line in sql_text.splitlines() if line.startswith('INSERT INTO users'))} users.")
    print(f"Output: {args.output.resolve()}")
    print("This file contains private Telegram account data. Do not commit or share it.")


if __name__ == "__main__":
    main()
