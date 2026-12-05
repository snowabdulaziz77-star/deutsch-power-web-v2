# DeutschPower — backend rollout checklist

This repository contains the GitHub Pages WebApp and the Cloudflare Worker entry point. The Telegram bot source and its SQLite database are still maintained in the separate `DeutschPower_v5` project archive.

## Implemented in this branch

- Continuous integration checks all changed app/backend JavaScript modules and the automated test suites.

- Shared `core.js` for Telegram Mini App initData verification, Uzbekistan day boundaries, streak rules and server XP rules.
- A 1-hour initData freshness window, duplicate-parameter rejection and positive Telegram user ID validation.
- Worker health endpoint, safer response headers and refreshed Telegram display names.
- Atomic D1 XP insertion: concurrent events cannot pass the per-kind daily XP cap; duplicate event references are idempotent.
- WebApp API client can retrieve the authenticated D1 profile.
- XP event kinds are explicit in learning, review, quiz, lesson and daily quest flows.
- Tashkent timezone is used for local activity dates and the profile heatmap.
- A local-only SQLite → D1 SQL exporter is included under `tools/`. It never uploads the database itself.
- CI checks JavaScript syntax, backend authentication/streak rules, migration export and atomic XP cap behavior.

## Deliberately not enabled yet

`store.js` keeps `SERVER_SYNC_ENABLED = false` until the existing SQLite totals have been imported into the correct D1 database and the updated Worker has been deployed. Do not enable it before migration: otherwise a fresh D1 profile could overwrite an existing local XP total.

The Python Telegram bot still writes to SQLite. Bot → Worker XP integration, complete profile migration (including mistakes/review state and AI usage), and live end-to-end verification are still pending.

## Safe activation order

1. Replace any previously exposed bot token and AI provider key. Keep the new values only in local `.env` or Cloudflare secrets; never commit them or paste them into chat.
2. Confirm the exact production D1 database name and ID in Cloudflare. Do not assume an old `wrangler.toml` ID is still current.
3. Apply the Worker schema to that D1 database and deploy the Worker with `BOT_TOKEN` and a long random `BOT_KEY` stored as Cloudflare secrets.
4. Generate a private migration SQL file from the current SQLite database using `tools/export_sqlite_to_d1.py`; review it locally and execute it against the confirmed D1 database. The export includes Telegram IDs and display names, so never commit or share it.
5. Verify `/health`, authenticated `/api/me`, a test XP event, duplicate rejection, daily cap, and leaderboard from Telegram.
6. Only after these checks, set `SERVER_SYNC_ENABLED = true` and call `syncServer()` during app startup.
7. Integrate the Python bot with the same Worker and remove SQLite as the authoritative XP source only after parity tests pass.

## Current boundaries

All changes remain isolated on a feature branch until the review and deployment gates are complete.

- A green CI run proves automated checks pass; it does not prove the Worker is deployed or Telegram end-to-end integration works.
- The migration exporter preserves aggregate XP and the last-day activity available in SQLite. It cannot reconstruct historical XP events that were never stored.
- The A1 practice bank is independent learning content inspired by telc-style preparation, not official telc exam material.
