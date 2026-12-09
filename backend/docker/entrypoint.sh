#!/bin/sh
set -eu

if [ "${1:-}" = "init" ]; then
  echo "[init] aplicando migraciones..."
  alembic upgrade head
  echo "[init] listo"
  exit 0
fi

exec "$@"
