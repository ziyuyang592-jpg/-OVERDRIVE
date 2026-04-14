# Production Root Migration Scope Decisions

## Goal
Clarify which paths should move with the formal production root cutover to `/srv/sonic-liberation`, which should stay as historical archives, and which should be reviewed before migration.

## Migrate as production-critical
These paths are part of the live production chain and should move to `/srv/sonic-liberation`:
- `frontend/`
- `directus-clean/`
- `data/directus/`
- `data/uploads/`
- `backups/`
- `deploy/`
- `scripts/`
- `logs/`

## Keep as historical / do not treat as live production
These paths are currently historical, rebuild, or trial artifacts and should not be treated as the canonical production root after cutover:
- `directus/`
- `directus-rebuild/`
- `directus-rebuild-plan/`
- `site-stage2/`

## Review before migration
These paths exist under the current tree but need an explicit decision before final cutover:
- `frontend/archive/`
- `frontend/.backup/`
- any ad-hoc backup outputs left inside production subtrees

## Recommended default decision
For the first formal cutover:
- migrate the live production-critical paths as-is
- do not rely on historical/rebuild directories after cutover
- keep historical/rebuild directories only as old-root archives under `/root/sonic-liberation`
- avoid mixing production-root migration with historical cleanup in the same window

## Why this matters
If historical rebuild directories are copied forward and later mistaken as live production, the new root can inherit the same ambiguity the migration is trying to remove.
