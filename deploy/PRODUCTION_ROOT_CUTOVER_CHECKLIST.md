# Production Root Cutover Checklist (Short)

## Pre-cutover
- [ ] Confirm frontend and Directus are healthy on the current root
- [ ] Run backup-site.sh and verify backup output exists
- [ ] Confirm `/srv/sonic-liberation-preview` exists and has copied frontend / directus-clean / data / uploads / deploy / scripts
- [ ] Freeze unrelated changes during the cutover window

## Cutover
- [ ] Copy `/root/sonic-liberation` to `/srv/sonic-liberation`
- [ ] Verify key files exist under `/srv/sonic-liberation`
- [ ] Update PM2 launch paths / ecosystem baseline to `/srv/sonic-liberation`
- [ ] Check whether nginx config contains any absolute `/root/sonic-liberation` references
- [ ] Restart frontend and Directus from the new root

## Validation
- [ ] `/` returns 200
- [ ] `/people` returns 200
- [ ] `/bands` returns 200
- [ ] `/gallery` returns 200
- [ ] `/wall` returns 200
- [ ] `/admin/` opens normally
- [ ] PM2 shows `sonic-frontend` and `sonic-directus` online
- [ ] uploads still load
- [ ] Directus still reads the SQLite database
- [ ] backup-site.sh still runs successfully

## Rollback
- [ ] Stop services started from `/srv/sonic-liberation`
- [ ] Restore launch paths back to `/root/sonic-liberation`
- [ ] Restart frontend and Directus
- [ ] Re-check `/`, `/admin/`, and PM2 status

## Important
Do not combine this cutover with:
- non-root ownership migration
- Directus major upgrade
- broad Nginx refactors
- schema cleanup
