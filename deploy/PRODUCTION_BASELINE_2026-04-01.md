# Production Baseline - 2026-04-01

## Host
- Server: `115.191.33.129`
- Runtime users:
  - frontend: `webapp`
  - directus: `directus`

## Production root
- Active root: `/srv/sonic-liberation`
- Legacy rollback root retained: `/root/sonic-liberation`

## Services
### Frontend
- PM2 app: `sonic-frontend`
- cwd: `/srv/sonic-liberation/frontend`
- start command: `npm run start`
- process user: `webapp`
- listen: `127.0.0.1` via Next.js on port `3100`, exposed through Nginx `:80`

### Directus
- PM2 app: `sonic-directus`
- cwd: `/srv/sonic-liberation/directus-clean`
- start command: `/usr/bin/bash -lc "export PATH=/opt/node18/bin:$PATH; set -a; source /srv/sonic-liberation/directus-clean/.env; set +a; exec /opt/node18/bin/npx directus start"`
- process user: `directus`
- Directus binds: `127.0.0.1:8055`
- public admin entry: `http://115.191.33.129/admin`

## Nginx
- Active config: `/etc/nginx/conf.d/00-marshall-like.conf`
- Nginx public entry: `:80`
- Frontend proxied to: `127.0.0.1:3100`
- Directus proxied to: `127.0.0.1:8055`

## Data
- Directus SQLite DB: `/srv/sonic-liberation/data/directus/database.sqlite`
- Uploads: `/srv/sonic-liberation/data/uploads`
- Backups dir: `/srv/sonic-liberation/backups`

## Directus env baseline
- `HOST=127.0.0.1`
- `PORT=8055`
- `PUBLIC_URL=http://115.191.33.129/admin`
- `DB_FILENAME=/srv/sonic-liberation/data/directus/database.sqlite`
- `STORAGE_LOCAL_ROOT=/srv/sonic-liberation/data/uploads`
- `KEY` / `SECRET` already rotated on 2026-04-01

## Security baseline
- Directus `:8055` no longer publicly reachable from outside
- frontend `.directus-token` removed
- `DIRECTUS_TOKEN=` residues stripped from active frontend tree
- frontend archive / .backup moved out of active production tree to `/srv/sonic-archive/frontend-history`

## Build / validation baseline
- `npm run lint` -> pass
- `npm run typecheck` -> pass
- `npm run build` -> pass
- frontend `/`, `/people`, `/bands`, `/gallery`, `/wall` -> 200
- `/admin/` -> 200

## Known current implementation detail
- `app/api/wall-posts/route.ts` still uses Python + SQLite local API path, now pointed at `/srv/sonic-liberation/data/directus/database.sqlite`
- This is acceptable for now but remains a follow-up refactor item
