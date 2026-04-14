# Follow-ups - 2026-04-01

## P1 follow-ups
1. Review Nginx config again and simplify duplicated `/admin/*` proxy rules where safe.
2. Consider moving PM2 runtime management toward a more formal service baseline if long-term stability needs increase.

## P2 follow-ups
1. Refactor `app/api/wall-posts/route.ts` away from Python fork execution into a cleaner unified service path.
2. Add structured logging / request correlation for frontend API failures and wall post submissions.
3. Add a minimal moderation / abuse control baseline for wall posts beyond in-memory rate limiting.

## P3 follow-ups
1. Clean remaining historical directories under `/srv/sonic-liberation` that are not active production chain:
   - `directus/`
   - `directus-rebuild/`
   - `directus-rebuild-plan/`
   - `site-stage2/`
2. Decide whether backups should remain inside the active production root or move to a dedicated external backup root.
3. Tighten documentation around deployment steps and approved change windows.

## Current no-touch zones
Until a dedicated window is chosen, do not casually modify:
- `/etc/nginx/conf.d/00-marshall-like.conf`
- `/srv/sonic-liberation/deploy/ecosystem.config.js`
- `/srv/sonic-liberation/directus-clean/.env`
- `/srv/sonic-liberation/data/directus/database.sqlite`
- `/srv/sonic-liberation/data/uploads`
