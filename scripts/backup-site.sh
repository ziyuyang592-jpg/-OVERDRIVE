#!/usr/bin/env bash
set -euo pipefail
STAMP=$(date +%Y%m%d-%H%M%S)
BASE=/root/sonic-liberation
DB="$BASE/data/directus/database.sqlite"
UPLOADS="$BASE/data/uploads"
OUT="$BASE/backups/$STAMP"
mkdir -p "$OUT"
cp "$DB" "$OUT/database.sqlite"
tar -czf "$OUT/uploads.tar.gz" -C "$BASE/data" uploads
printf 'backup created: %s\n' "$OUT"
