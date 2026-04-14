# Production Root Cutover Runbook

## Scope
Move the live production root from `/root/sonic-liberation` to `/srv/sonic-liberation`.
This runbook is for the cutover window only.

## Do not combine with
- non-root ownership migration
- Directus major upgrade
- broad Nginx refactors
- schema cleanup
- unrelated content changes

## Phase 0: Window preparation
1. Announce cutover window and freeze unrelated changes.
2. Confirm current health:
   - frontend `/`
   - Directus `/admin/`
   - PM2 shows `sonic-frontend` and `sonic-directus` online
3. Confirm latest backup exists or run backup-site.sh.
4. Confirm `/srv/sonic-liberation-preview` exists and looks structurally correct.

## Phase 1: Final backup
1. Run:
   ```bash
   /root/sonic-liberation/scripts/backup-site.sh
   ```
2. Record the produced backup directory path.
3. Verify:
   - database snapshot exists
   - uploads tarball exists

## Phase 2: Final copy
1. Create final destination if needed:
   ```bash
   mkdir -p /srv
   ```
2. Copy current root to final destination:
   ```bash
   rm -rf /srv/sonic-liberation
   cp -a /root/sonic-liberation/. /srv/sonic-liberation/
   ```
3. Verify key paths under `/srv/sonic-liberation`:
   - `frontend/`
   - `directus-clean/`
   - `data/directus/database.sqlite`
   - `data/uploads/`
   - `deploy/`
   - `scripts/`
   - `backups/`

## Phase 3: Update runtime path references
1. Review PM2 baseline file:
   - `/srv/sonic-liberation/deploy/ecosystem.config.js`
2. If any absolute `/root/sonic-liberation` paths remain in deploy/runtime docs or scripts, rewrite to `/srv/sonic-liberation`.
3. Check Nginx config for absolute root references:
   ```bash
   grep -R "/root/sonic-liberation" /etc/nginx/conf.d /etc/nginx/nginx.conf || true
   ```
4. If found, patch only the exact production-path references required for cutover.

## Phase 4: Switch service working roots
1. Stop current PM2 services:
   ```bash
   pm2 stop sonic-frontend sonic-directus
   ```
2. Start frontend from new root:
   ```bash
   cd /srv/sonic-liberation/frontend && pm2 start npm --name sonic-frontend -- run start
   ```
3. Start Directus from new root:
   ```bash
   cd /srv/sonic-liberation/directus-clean && pm2 start /usr/bin/bash --name sonic-directus -- -lc "set -a; source /srv/sonic-liberation/directus-clean/.env; set +a; exec /opt/node18/bin/npx directus start"
   ```
4. Save PM2 process list:
   ```bash
   pm2 save
   ```

## Phase 5: Validation
Run all checks before declaring success.

### App checks
- `curl -I http://127.0.0.1:3100/`
- `curl -I http://127.0.0.1/`
- `curl -I http://127.0.0.1/admin/`

### Page checks
- `/`
- `/people`
- `/bands`
- `/gallery`
- `/wall`

### Service checks
- `pm2 status`
- frontend log is clean enough to serve requests
- Directus log is clean enough to serve requests

### Data checks
- SQLite path under `/srv/sonic-liberation/data/directus/database.sqlite` exists
- uploads under `/srv/sonic-liberation/data/uploads` still load
- Directus public items still return expected 200 responses

### Backup checks
- `/srv/sonic-liberation/scripts/backup-site.sh` still runs

## Phase 6: Observation period
1. Keep `/root/sonic-liberation` intact as rollback source.
2. Observe for a stability window before deleting or archiving old root.
3. Do not start non-root cutover until this new-root cutover is verified stable.

## Rollback
If validation fails:
1. Stop services started from `/srv/sonic-liberation`
2. Start services again from `/root/sonic-liberation`
3. Re-check `/`, `/admin/`, PM2, and key public pages
4. Keep `/srv/sonic-liberation` for postmortem, do not delete immediately
