#!/usr/bin/env bash
set -euo pipefail
SRC=/root/sonic-liberation
DST=/srv/sonic-liberation-preview
rm -rf "$DST"
mkdir -p "$DST"
cp -a "$SRC/." "$DST/"
find "$DST" -maxdepth 2 -type d | sort
