# 404error — Backend checks (29 Dec 2026)

- Python: 37 lesson sections, 134 executable teaching examples, 37 practice solutions and 56 output-based quiz snippets checked against the printed result.
- PostgreSQL: 11 SQL lessons, 22 example/practice scripts executed in a PostgreSQL-compatible PGlite engine (EXPLAIN plan itself varies). The Psycopg lesson requires a live database.
- Django reference application: 7 tests passing (SQLite test database; production PostgreSQL not substituted).
- Curriculum: 72 lessons, 18 modules, 315 lesson questions. Checked question structure and indices; refined ambiguous or inaccurate terminology and output options. Automated checks do not certify every theoretical statement, shell command or deployment workflow.
- Auth: Supabase password signup/login UI, duplicate response handling, and PKCE callback. Production OAuth requires the GitHub provider credentials and allowed callback URL in Supabase. Confirmed-user duplicate responses are handled; unconfirmed email signups are handled by Supabase's verification workflow.
- 80% exam unlocking and server-saved official exam history are not implemented. Frontend courses are not yet complete.

Run `npm run check:python`, `npm run check:backend`, `npm run typecheck`, `npm run build`.
