# Sonic Liberation Recovery Notes

## Current production paths
- frontend: /root/sonic-liberation/frontend
- directus: /root/sonic-liberation/directus-clean
- database: /root/sonic-liberation/data/directus/database.sqlite
- uploads: /root/sonic-liberation/data/uploads

## PM2 processes
- sonic-frontend
- sonic-directus

## Backup
Run:
```bash
/root/sonic-liberation/scripts/backup-site.sh
```

## Restart services
```bash
pm2 restart sonic-frontend
pm2 restart sonic-directus
```

## Verify
```bash
pm2 status
curl -I http://127.0.0.1:3100/
curl -I http://127.0.0.1:8055/server/health || true
```

## PM2 config baseline
See:
- /root/sonic-liberation/deploy/ecosystem.config.js

Note: This file is a normalization baseline. Do not switch process ownership or execution model without a separate change window.
