# Production Root Migration Plan

## Current production root
- /root/sonic-liberation

## Target production root
- /srv/sonic-liberation

## Why migrate
Current production root is under `/root`, which blocks non-root service users from traversing the path even if child ownership is changed. This is the structural blocker for the planned non-root runtime migration.

## Migration goals
1. Move frontend, Directus, database, uploads, backups, deploy docs, and scripts under `/srv/sonic-liberation`
2. Keep rollback path simple
3. Do not switch runtime users in the same change window unless migration is verified first

## Proposed directory map
- /srv/sonic-liberation/frontend
- /srv/sonic-liberation/directus-clean
- /srv/sonic-liberation/data/directus/database.sqlite
- /srv/sonic-liberation/data/uploads
- /srv/sonic-liberation/backups
- /srv/sonic-liberation/deploy
- /srv/sonic-liberation/scripts

## Proposed cutover order
1. Freeze a change window
2. Run backup-site.sh and verify backup outputs
3. Copy current production tree from `/root/sonic-liberation` to `/srv/sonic-liberation`
4. Verify copied frontend, Directus, DB, uploads, deploy docs, and scripts
5. Update PM2 config / ecosystem baseline paths to `/srv/sonic-liberation`
6. Update Nginx only if any absolute path references exist outside PM2 startup chain
7. Restart frontend and Directus from the new root
8. Verify `/`, `/admin/`, Directus API, uploads, and PM2 status
9. Keep old `/root/sonic-liberation` as rollback source until a full validation period passes

## Rollback plan
If cutover fails:
1. stop services started from `/srv/sonic-liberation`
2. restore PM2 startup paths to `/root/sonic-liberation`
3. restart previous services
4. verify `/health`, frontend `/`, and `/admin/`

## Important constraint
Do NOT combine this migration with:
- non-root ownership cutover
- Directus major upgrade
- schema cleanup
- Nginx security tightening beyond minimal path corrections
