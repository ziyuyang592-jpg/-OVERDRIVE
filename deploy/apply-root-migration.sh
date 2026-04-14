#!/usr/bin/env bash
set -euo pipefail
SRC=/root/sonic-liberation
DST=/srv/sonic-liberation
mkdir -p /srv
rm -rf "$DST"
cp -a "$SRC/." "$DST/"
printf 'copied to %s\n' "$DST"
