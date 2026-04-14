# Rollback Runbook - 2026-04-01

## Purpose
Rollback from active root `/srv/sonic-liberation` to retained legacy root `/root/sonic-liberation` if the new runtime chain becomes unstable.

## Preconditions
- Do not delete `/root/sonic-liberation`
- Keep existing backups under `/root/sonic-liberation/backups` and `/srv/sonic-liberation/backups`

## Rollback steps
1. Stop current PM2 apps:
   ```bash
   pm2 delete sonic-frontend sonic-directus
   ```

2. Start frontend from legacy root:
   ```bash
   cd /root/sonic-liberation/frontend
   pm2 start npm --name sonic-frontend -- run start
   ```

3. Start Directus from legacy root using the previously working Node 18 path:
   ```bash
   cd /root/sonic-liberation/directus-clean
   pm2 start /usr/bin/bash --name sonic-directus -- -lc "export PATH=/opt/node18/bin:$PATH; set -a; source /root/sonic-liberation/directus-clean/.env; set +a; exec /opt/node18/bin/npx directus start"
   ```

4. Save PM2 state:
   ```bash
   pm2 save
   ```

5. Validate:
   ```bash
   curl -I http://127.0.0.1/
   curl -I http://127.0.0.1/admin/
   pm2 ls
   ```

## Notes
- This rollback restores the old working root but does not automatically restore the old security posture.
- If rollback is used, re-check whether Directus is still local-only or became public again.
- If rollback is used, do not delete `/srv/sonic-liberation`; keep it for postmortem.
