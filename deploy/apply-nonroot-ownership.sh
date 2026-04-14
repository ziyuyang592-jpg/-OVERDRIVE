#!/usr/bin/env bash
set -euo pipefail
base=/root/sonic-liberation
chown -R webapp:webapp "$base/frontend"
chown -R directus:directus "$base/directus-clean"
chown -R directus:directus "$base/data/directus"
chown -R directus:directus "$base/data/uploads"
