#!/usr/bin/env bash
set -euo pipefail
base=/root/sonic-liberation
for p in "$base/frontend" "$base/directus-clean" "$base/data/directus" "$base/data/uploads"; do
  stat -c '%U:%G %a %n' "$p"
done
