#!/bin/bash
# Se ejecuta una sola vez, cuando el volumen de Postgres está vacío.
# Crea una base lógica por microservicio. El rol es el de POSTGRES_USER.
set -euo pipefail

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname postgres <<'SQL'
SELECT 'CREATE DATABASE db_auth'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'db_auth')\gexec
SELECT 'CREATE DATABASE db_catalog'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'db_catalog')\gexec
SQL
