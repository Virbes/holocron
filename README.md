# Holocron

Cómo levantar y operar este monorepo. El frontend y el backend son proyectos propios: cada uno tiene su `Dockerfile`, su manifiesto de dependencias y su código. La raíz solo orquesta.

El backend es un monolito modular. Un proceso atiende toda la API. Cada dominio vive en `backend/app/modules/<dominio>/` con sus modelos, esquemas y servicio. El primer dominio es `auth`.

Hay dos compose, y no se levantan a la vez (comparten nombres de contenedor y el volumen de Postgres):

| Archivo | Uso |
|---|---|
| `docker-compose.yml` | Desarrollo. Monta el código y recarga al guardar |
| `docker-compose.prod.yml` | Producción local. Imagen cerrada, sin montar código ni `--reload` |

## Requisitos

- Docker Engine con Compose v2
- GNU Make
- Para `make test` y `make lint` en el host: [uv](https://docs.astral.sh/uv/), Python 3.12 y Node.js 22

`make up` no necesita uv, Python ni Node en el host. Las imágenes traen lo suyo.

## Tecnologías

| Pieza | Uso |
|---|---|
| Python 3.12 | Lenguaje del backend |
| FastAPI + Uvicorn | HTTP. Docs en `/api/docs`, OpenAPI en `/api/openapi.json` |
| SQLAlchemy 2 + Alembic + psycopg 3 | Persistencia en la base `holocron` |
| Pydantic Settings | Configuración por variables de entorno |
| PostgreSQL 16 (imagen `postgres:16-alpine`) | Un servidor y una base |
| uv 0.13.1 | Lockfile del backend. El `Dockerfile` copia ese binario |
| Ruff, mypy, pytest | Formato, tipos y tests de Python. Corren en el host |
| Node.js 22, Vite, React, TypeScript | Frontend. TanStack Query y React Router |
| nginx 1.27 | Sirve el frontend ya compilado y reenvía `/api` al backend |

Las versiones cerradas están en `backend/uv.lock` y en `frontend/package-lock.json`.

## Árbol

```
holocron/
├── docker-compose.yml          # desarrollo: hot reload
├── docker-compose.prod.yml     # producción: imágenes cerradas
├── docker-compose.debug.yml    # publica Postgres en el host
├── Makefile
├── .env.example
├── backend/                    # monolito modular, base holocron
│   └── app/modules/auth/       # primer dominio
└── frontend/                   # Vite en desarrollo, nginx en producción
```

El contexto de build de cada imagen es su carpeta, no la raíz. El frontend no tiene base de datos.

## Red y puertos

Todos los contenedores están en la red `holocron-network` (bridge). El DNS interno es el nombre del servicio.

| Desde dentro de la red | Destino |
|---|---|
| `http://backend:8000` | backend |
| `postgres:5432` | PostgreSQL, base `holocron` |
| `http://frontend:5173` | Vite, solo en desarrollo |

En el host, el compose de desarrollo publica el backend (`BACKEND_PORT`, por defecto `8000`) y Vite (`FRONTEND_PORT`, por defecto `5173`). Postgres no tiene `ports`. `docker compose ps` puede mostrar `5432/tcp` en ese contenedor: es el puerto interno, no un bind en el host.

El navegador entra por Vite. Vite reenvía `/api` y `/storage` a `http://backend:8000`, así que la página, la API y los archivos públicos comparten origen y `CORS_ORIGINS` puede quedarse vacío. El backend publicado en `8000` sigue sirviendo para `curl` y para `/api/docs`.

Las pantallas de identidad (`/login`, `/register`, verificación de correo, restablecimiento de contraseña y `/profile/edit`) hablan con el módulo auth. La foto del perfil se guarda en `backend/storage/public` y se publica en `/storage/...`. `backend/storage/private` no se monta: un archivo va ahí solo cuando un módulo lo pida. El resto de la maqueta sigue con datos fijos. El estado del backend quedó en `/estado`.

| Petición | Efecto |
|---|---|
| `/api/v1/health/live` y `/api/v1/health/ready` | El proceso. Ready hace `SELECT 1` sobre `holocron` |
| `POST /api/v1/auth/register` | Crea la cuenta como `participant` y envía el correo de verificación. No devuelve token |
| `POST /api/v1/auth/login` | Devuelve `access_token` si el correo ya está verificado y la contraseña coincide. Acepta correo o nombre de usuario. Si falta verificar, responde `403` con `code: email_not_verified` |
| `POST /api/v1/auth/verify-email` | Confirma el correo con el token del enlace |
| `POST /api/v1/auth/resend-verification` | Reenvía el enlace si la cuenta sigue sin confirmar |
| `POST /api/v1/auth/forgot-password` | Envía el enlace de restablecimiento si la cuenta existe |
| `POST /api/v1/auth/reset-password` | Cambia la contraseña con el token del enlace |
| `GET /api/v1/auth/me` | Exige `Authorization: Bearer` |
| `PATCH /api/v1/auth/me` | Actualiza el perfil. `multipart/form-data`, con la foto en el campo `photo`. El correo no cambia |
| `GET /storage/{ruta}` | Archivo de `backend/storage/public`. En desarrollo lo reenvía Vite; en producción nginx lo sirve como estático. `storage/private` no tiene ruta |

## Variables

Copia el ejemplo y edítalo. Si no existe `.env`, Compose usa los mismos valores por defecto.

```bash
cp .env.example .env
```

| Variable | Dónde aplica | Default |
|---|---|---|
| `POSTGRES_USER` | Rol de Postgres | `admin` |
| `POSTGRES_PASSWORD` | Rol de Postgres y la URL del backend | `secret` |
| `BACKEND_PORT` | Desarrollo. Puerto publicado del backend | `8000` |
| `FRONTEND_PORT` | Desarrollo. Puerto publicado de Vite | `5173` |
| `HTTP_PORT` | Producción. Puerto publicado de nginx | `8080` |
| `ENVIRONMENT` | Proceso Python. En producción el default del compose es `production` | `development` |
| `VITE_USE_POLLING` | `true` si Vite en Docker no ve los archivos al guardar | `false` |
| `CORS_ORIGINS` | Backend. Orígenes separados por comas. Vacío = sin orígenes extra | vacío |
| `JWT_SECRET` | Firma de los tokens del módulo auth | `holocron-dev-jwt-secret-change-me` |
| `JWT_EXPIRE_MINUTES` | Vida del token | `60` |
| `APP_PUBLIC_URL` | Origen de los enlaces que van en los correos | `http://localhost:5173` |
| `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME`, `MAIL_PASSWORD` | SMTP de verificación y restablecimiento. El puerto `465` usa SSL | vacío, `465`, vacío, vacío |
| `MAIL_FROM_ADDRESS`, `MAIL_FROM_NAME` | Remitente visible | vacío, `Holocron` |
| `MAIL_ENCRYPTION`, `MAIL_SCHEME` | `ssl` y `smtps` en el puerto 465 | `ssl`, `smtps` |

Compose arma la URL. No pongas `DATABASE_URL` en el `.env` de la raíz: pisaría el valor del contenedor si algún día corres el proceso en el host.

```
postgresql+psycopg://<POSTGRES_USER>:<POSTGRES_PASSWORD>@postgres:5432/holocron
```

El esquema `postgresql+psycopg://` elige el driver psycopg 3. Una contraseña con `@`, `:`, `/` o `#` hay que escribirla ya codificada para URL en esa cadena (Compose la interpola tal cual). Un `$` dentro de `.env` se escribe `$$`, porque Compose también interpola.

El rol, la contraseña y la base `holocron` se crean solo cuando el volumen está vacío. Cambiarlos en `.env` con un volumen ya creado no modifica el rol existente. Un volumen creado por el arreglo anterior (bases `db_auth` y `db_catalog`) no tiene `holocron`: haz `make clean` antes de volver a subir. Eso borra los datos.

## Arranque

```bash
make up
```

Equivale a `docker compose up --build -d`. Orden:

1. Postgres pasa el healthcheck (`pg_isready` sobre `holocron`).
2. `backend-init` ejecuta `alembic upgrade head` y termina.
3. Arranca el backend. Su healthcheck pega a `/api/v1/health/ready` (hace `SELECT 1`).
4. Arranca Vite cuando el backend está healthy. El código de `frontend/` está montado en `/app`. `node_modules` vive en el volumen `holocron-frontend-node-modules`, no en ese mount.

La UI queda en <http://127.0.0.1:5173>. El código Python del host está montado en `/app` del backend. Uvicorn corre con `--reload` vigilando `app/`. Las dependencias de Python no están en ese mount: viven en `/opt/venv` dentro de la imagen. Si cambias `backend/pyproject.toml`, hay que regenerar el lock y reconstruir:

```bash
cd backend && uv lock
cd .. && make up
```

Si cambias `frontend/package.json`, el volumen de `node_modules` no se entera solo. Regenera el lock, borra el volumen y vuelve a subir:

```bash
cd frontend && npm install
docker volume rm holocron-frontend-node-modules
cd .. && make up
```

## Comprobación

```bash
curl -fsS http://127.0.0.1:8000/api/v1/health/ready
curl -fsS http://127.0.0.1:5173/api/v1/health/ready
```

Docs del backend: <http://127.0.0.1:8000/api/docs>.

Para abrir la base desde DBeaver, TablePlus u otro cliente, los datos de conexión están en [docs/base-de-datos.md](docs/base-de-datos.md). El atajo es `make debug-up`, que publica Postgres en `5432`.

## Comandos

`make` o `make help` lista los targets.

| Comando | Efecto |
|---|---|
| `make up` | Construye y levanta en segundo plano |
| `make down` | Elimina contenedores. Conserva el volumen |
| `make start` / `make stop` | Arranca o detiene sin reconstruir ni borrar |
| `make logs` | Sigue logs de frontend, backend y Postgres |
| `make ps` | Estado |
| `make config` | Compose interpolado, para revisar la config |
| `make migrate` | `alembic upgrade head`. El stack tiene que estar arriba |
| `make test` | pytest y vitest en el host. No usa Docker |
| `make lint` | ruff, mypy, import-linter, eslint y `tsc` |
| `make fmt` | ruff format |
| `make gen-api` | Regenera los tipos de TypeScript desde el OpenAPI del backend |
| `make shell-backend` / `shell-frontend` | shell del contenedor |
| `make debug-up` | `up` más Postgres publicado en `5432` |
| `make prod-up` | Baja el entorno de desarrollo y levanta producción |
| `make prod-down` | Detiene producción |
| `make prod-logs` / `make prod-ps` | Logs y estado de producción |
| `make prod-migrate` | Migraciones contra el compose de producción |
| `make clean` | Borra contenedores y volúmenes, incluida la base |

Un segundo `make up` no vuelve a migrar: el contenedor init ya salió con código 0 y Compose lo da por cumplido. Después de añadir una revisión, corre `make migrate`.

## Migraciones

El backend tiene un Alembic (`backend/alembic.ini`, `backend/migrations/`). La revisión `0001_baseline` no crea tablas; deja creada `alembic_version`.

Los modelos de cada módulo se importan en `backend/migrations/env.py` para que `Base.metadata` los vea. Generar una revisión dentro del contenedor escribe el archivo en el mount, o sea en el host:

```bash
docker compose exec backend alembic revision --autogenerate -m "mensaje"
make migrate
```

## Siembra local

Los datos de prueba no entran al arranque ni al Makefile. El procedimiento está en [docs/seed.md](docs/seed.md).

## Un dominio nuevo

1. Crea `backend/app/modules/<dominio>/` con `api.py`, `service.py`, `schemas.py`, `models.py` y `repository.py`.
2. Importa los modelos en `backend/migrations/env.py` y monta el router en `backend/app/api.py` con su prefijo.
3. El dominio no consulta las tablas de otro. Pide lo que necesite por el servicio o los schemas de ese módulo.
4. Suma un contrato en `backend/pyproject.toml` si la frontera nueva tiene que vigilarse con `uv run lint-imports`.
5. `make migrate`, `make gen-api` y `make up`.

## Producción

```bash
make prod-up
```

Eso ejecuta `docker compose down` del archivo de desarrollo y luego `docker compose -f docker-compose.prod.yml up --build -d`.

- El backend se construye con el target `prod` del `Dockerfile`: Uvicorn sin `--reload` y sin montar el código del host.
- `backend-init` migra con el código que quedó dentro de la imagen.
- `restart: unless-stopped` en Postgres, el backend y nginx.
- El único puerto publicado es nginx, atado a `127.0.0.1` (`HTTP_PORT`, por defecto `8080`). El backend y Postgres se quedan en la red interna.
- nginx sirve `frontend/dist`, reenvía `/api` a `http://backend:8000` y publica solo `storage/public` en `/storage`. `storage/private` se queda en el volumen del backend.
- Las fotos viven en el volumen `holocron-backend-storage`, bajo `public/`.

```bash
curl -fsS http://127.0.0.1:8080/api/v1/health/ready
```

La UI queda en <http://127.0.0.1:8080>. Las docs, a través de nginx: <http://127.0.0.1:8080/api/docs>.

Para volver al hot reload: `make prod-down` y después `make up`. El volumen `holocron-pgdata` es el mismo en los dos compose.

`make prod-migrate` aplica Alembic cuando el stack de producción ya está arriba. Un segundo `make prod-up` no vuelve a migrar si el contenedor init ya salió con código 0.

## Tests

`make test` y `make lint` crean un `.venv` dentro de `backend/` (está en `.gitignore`) y usan el `node_modules` de `frontend/`. Los tests del backend sustituyen la sesión por SQLite en memoria. Los del frontend sustituyen `fetch`. Ninguno abre Postgres ni los puertos publicados.

## Parar

```bash
make down        # desarrollo: contenedores fuera, datos conservados
make prod-down   # producción
make clean       # además borra holocron-pgdata, el storage y el volumen de node_modules
```
