# SQLite → Cloudflare D1 migration

Use this only after confirming that the D1 database configured for the Worker is the intended production database.

1. Keep a private copy of the SQLite database.
2. Apply the repository schema to the confirmed D1 database first:\n\n   ```bash\n   npx wrangler d1 execute deutschpower --remote --file schema.sql\n   ```\n\n3. From the project root, generate the migration file:

   ```bash
   python tools/export_sqlite_to_d1.py --source path/to/deutsch_power.db --output migration.sql
   ```

4. Review the generated SQL locally. It contains Telegram user IDs and display names.
5. From the folder containing the correct `wrangler.toml`, execute it against the intended remote D1 database:

   ```bash
   npx wrangler d1 execute deutschpower --remote --file ../migration.sql
   ```

The exporter is idempotent: rerunning it will not reduce existing total XP or daily XP. It migrates the user totals and current-day activity available in the old SQLite schema. It cannot reconstruct historical per-action XP events or past activity days that SQLite did not store.

**Do not commit `migration.sql` or upload it to a public repository.** The file is private user data.
