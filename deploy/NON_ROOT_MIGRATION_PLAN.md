# Non-root Migration Plan

## Target users
- frontend service user: webapp
- directus service user: directus

## Candidate ownership model
- /root/sonic-liberation/frontend -> webapp:webapp
- /root/sonic-liberation/directus-clean -> directus:directus
- /root/sonic-liberation/data/directus -> directus:directus
- /root/sonic-liberation/data/uploads -> directus:directus

## Risks
- current project root is under /root, which is not ideal for long-term non-root operation
- direct ownership switch may break PM2 startup, build output reads, or file access
- safer future direction is to relocate production root to /srv/sonic-liberation or /opt/sonic-liberation

## Recommended transition order
1. keep current services online
2. create service users and backup configs
3. verify read/write permissions on database and uploads
4. prepare PM2 configs for per-user launch or systemd replacement
5. run a controlled cutover window
6. verify frontend, admin, uploads, Directus writes, and backups

## Current decision
This document is a migration baseline only. No runtime ownership cutover has been applied yet.
