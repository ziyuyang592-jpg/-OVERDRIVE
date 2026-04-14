# Non-root Precheck Result

## Key observation
Current production root is under `/root/sonic-liberation`.
Even if ownership of child directories is changed, non-root service users may still be blocked if parent path traversal on `/root` is not permitted.

## What to verify before cutover
- Can `webapp` traverse `/root` and read `/root/sonic-liberation/frontend/package.json`?
- Can `directus` traverse `/root` and read `/root/sonic-liberation/directus-clean/package.json`?
- Can `directus` read database and write uploads under `/root/sonic-liberation/data/`?

## Recommendation
If `/root` traversal blocks non-root users, do not force ownership switch in place.
Safer long-term direction:
- move production root from `/root/sonic-liberation` to `/srv/sonic-liberation` or `/opt/sonic-liberation`
- then perform user/group ownership cutover
