# Holocron

Cómo levantar y operar este monorepo. Cada servicio es un proyecto propio dentro del mismo repositorio: tiene su `Dockerfile`, su manifiesto de dependencias y su código. La raíz solo orquesta.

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
| Python 3.12 | Lenguaje de los tres servicios |
| FastAPI + Uvicorn | HTTP. Docs en `/api/docs`, OpenAPI en `/api/openapi.json` |
| httpx | El gateway reenvía las peticiones |
| SQLAlchemy 2 + Alembic + psycopg 3 | Persistencia de `ms-auth` y `ms-catalog` |
| Pydantic Settings | Configuración por variables de entorno |
| PostgreSQL 16 (imagen `postgres:16-alpine`) | Un servidor, una base lógica por servicio |
| uv 0.13.1 | Lockfile por servicio. El `Dockerfile` copia ese binario |
| Ruff, mypy, pytest | Formato, tipos y tests de Python. Corren en el host |
| Node.js 22, Vite, React, TypeScript | Frontend. TanStack Query y React Router |
| nginx 1.27 | Sirve el frontend ya compilado y reenvía `/api` al gateway |

Las versiones cerradas están en el `uv.lock` de cada servicio Python y en `frontend/package-lock.json`.

## Árbol

```
holocron/
├── docker-compose.yml          # desarrollo: hot reload
├── docker-compose.prod.yml     # producción: imágenes cerradas
├── docker-compose.debug.yml    # publica puertos que el base deja cerrados
├── Makefile
├── .env.example
├── docker/postgres/init-databases.sh
├── gateway/
├── ms-auth/                    # base db_auth
├── ms-catalog/                 # base db_catalog
└── frontend/                   # Vite en desarrollo, nginx en producción
```

En los servicios Python, el `Dockerfile` y `docker/entrypoint.sh` son el mismo archivo. El contexto de build es la carpeta del servicio, no la raíz. No hay un paquete compartido: un servicio no importa código de otro. El frontend no tiene base de datos.

## Red y puertos

Todos los contenedores están en la red `holocron-network` (bridge). El DNS interno es el nombre del servicio.

| Desde dentro de la red | Destino |
|---|---|
| `http://gateway:8000` | gateway |
| `http://ms-auth:8000` | ms-auth |
| `http://ms-catalog:8000` | ms-catalog |
| `postgres:5432` | PostgreSQL |
| `http://frontend:5173` | Vite, solo en desarrollo |

Cada proceso Python escucha en el `8000` de su propio contenedor. Esos puertos no chocan entre sí.

En el host, el compose de desarrollo publica el gateway (`GATEWAY_PORT`, por defecto `8000`) y Vite (`FRONTEND_PORT`, por defecto `5173`). `ms-auth`, `ms-catalog` y Postgres no tienen `ports`. `docker compose ps` puede mostrar `8000/tcp` o `5432/tcp` en esos contenedores: es el puerto interno, no un bind en el host.

El navegador entra por Vite. Vite reenvía todo `/api` a `http://gateway:8000`, así que la página y la API comparten origen y `CORS_ORIGINS` puede quedarse vacío. El gateway publicado en `8000` sigue sirviendo para `curl` y para `/api/docs`.

Las pantallas en `5173` son la maqueta del proyecto anterior. Recorren con datos fijos y no llaman a `ms-auth` ni a `ms-catalog`. El estado de los servicios quedó en `/estado`.

El gateway reescribe el prefijo:

| Petición al gateway | Upstream |
|---|---|
| `/api/v1/health/live` y `/api/v1/health/ready` | el propio gateway. Ready exige que ambos microservicios respondan ready |
| `/api/v1/auth/...` | `http://ms-auth:8000/api/v1/...` |
| `/api/v1/catalog/...` | `http://ms-catalog:8000/api/v1/...` |

Si el upstream no acepta la conexión, el gateway responde `502`.

Identidad, en `ms-auth` y publicada por el gateway:

| Petición | Efecto |
|---|---|
| `POST /api/v1/auth/register` | Crea el usuario. No devuelve token |
| `POST /api/v1/auth/login` | Devuelve `access_token` si el correo y la contraseña coinciden |
| `GET /api/v1/auth/me` | Exige `Authorization: Bearer` |

## Variables

Copia el ejemplo y edítalo. Si no existe `.env`, Compose usa los mismos valores por defecto.

```bash
cp .env.example .env
```

| Variable | Dónde aplica | Default |
|---|---|---|
| `POSTGRES_USER` | Rol de Postgres | `admin` |
| `POSTGRES_PASSWORD` | Rol de Postgres y las URL de los servicios | `secret` |
| `GATEWAY_PORT` | Desarrollo. Puerto publicado del gateway | `8000` |
| `FRONTEND_PORT` | Desarrollo. Puerto publicado de Vite | `5173` |
| `HTTP_PORT` | Producción. Puerto publicado de nginx | `8080` |
| `ENVIRONMENT` | Procesos Python. En producción el default del compose es `production` | `development` |
| `VITE_USE_POLLING` | `true` si Vite en Docker no ve los archivos al guardar | `false` |
| `CORS_ORIGINS` | Gateway. Orígenes separados por comas. Vacío = sin orígenes extra | vacío |
| `JWT_SECRET` | Firma de los tokens que emite `ms-auth` | `holocron-dev-jwt-secret-change-me` |
| `JWT_EXPIRE_MINUTES` | Vida del token | `60` |

Compose arma la URL de cada servicio. No pongas `DATABASE_URL` en el `.env` de la raíz: pisaría el valor de los dos microservicios si algún día corres el proceso en el host.

```
postgresql+psycopg://<POSTGRES_USER>:<POSTGRES_PASSWORD>@postgres:5432/db_auth
postgresql+psycopg://<POSTGRES_USER>:<POSTGRES_PASSWORD>@postgres:5432/db_catalog
```

El esquema `postgresql+psycopg://` elige el driver psycopg 3. Una contraseña con `@`, `:`, `/` o `#` hay que escribirla ya codificada para URL en esa cadena (Compose la interpola tal cual). Un `$` dentro de `.env` se escribe `$$`, porque Compose también interpola.

El rol y la contraseña se aplican solo cuando el volumen está vacío. Cambiarlos en `.env` con un volumen ya creado no modifica el rol existente.

## Arranque

```bash
make up
```

Equivale a `docker compose up --build -d`. Orden:

1. Postgres pasa el healthcheck (`pg_isready`).
2. El script `docker/postgres/init-databases.sh` crea `db_auth` y `db_catalog`. Solo corre si el volumen está vacío.
3. `ms-auth-init` y `ms-catalog-init` ejecutan `alembic upgrade head` y terminan.
4. Arrancan `ms-auth` y `ms-catalog`. Su healthcheck pega a `/api/v1/health/ready` (hace `SELECT 1`).
5. Arranca el gateway cuando los dos están healthy.
6. Arranca Vite cuando el gateway está healthy. El código de `frontend/` está montado en `/app`. `node_modules` vive en el volumen `holocron-frontend-node-modules`, no en ese mount.

La UI queda en <http://127.0.0.1:5173>. El código Python del host está montado en `/app` de cada servicio. Uvicorn corre con `--reload` vigilando `app/`. Las dependencias de Python no están en ese mount: viven en `/opt/venv` dentro de la imagen. Si cambias un `pyproject.toml`, hay que regenerar el lock y reconstruir:

```bash
cd ms-auth   # o gateway, o ms-catalog
uv lock
cd ..
make up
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
curl -fsS http://127.0.0.1:8000/api/v1/auth/health/ready
curl -fsS http://127.0.0.1:8000/api/v1/catalog/health/ready
```

La misma API, vista por el proxy de Vite:

```bash
curl -fsS http://127.0.0.1:5173/api/v1/health/ready
```

Docs del gateway: <http://127.0.0.1:8000/api/docs>.

Las docs de un microservicio no son alcanzables desde el host con el compose base. Para abrirlas, y para conectar un cliente SQL al puerto `5432`:

```bash
make debug-up
```

Eso suma `docker-compose.debug.yml`: Postgres en `5432`, ms-auth en `8001`, ms-catalog en `8002`. Las docs quedan en <http://127.0.0.1:8001/api/docs> y <http://127.0.0.1:8002/api/docs>. Si alguno de esos puertos ya está ocupado, cambia el número de la izquierda en `docker-compose.debug.yml`.

Sin publicar puertos, desde la red interna:

```bash
docker compose exec gateway python -c "import urllib.request; print(urllib.request.urlopen('http://ms-auth:8000/api/docs').status)"
```

## Comandos

`make` o `make help` lista los targets.

| Comando | Efecto |
|---|---|
| `make up` | Construye y levanta en segundo plano |
| `make down` | Elimina contenedores. Conserva el volumen |
| `make start` / `make stop` | Arranca o detiene sin reconstruir ni borrar |
| `make logs` | Sigue logs de frontend, gateway, microservicios y Postgres |
| `make ps` | Estado |
| `make config` | Compose interpolado, para revisar la config |
| `make migrate` | `alembic upgrade head` en los dos microservicios. El stack tiene que estar arriba |
| `make test` | pytest y vitest en el host. No usa Docker |
| `make lint` | ruff, mypy, eslint y `tsc` |
| `make fmt` | ruff format |
| `make shell-gateway` / `shell-auth` / `shell-catalog` / `shell-frontend` | shell del contenedor |
| `make debug-up` | `up` más los puertos de depuración |
| `make prod-up` | Baja el entorno de desarrollo y levanta producción |
| `make prod-down` | Detiene producción |
| `make prod-logs` / `make prod-ps` | Logs y estado de producción |
| `make prod-migrate` | Migraciones contra el compose de producción |
| `make clean` | Borra contenedores y volúmenes, incluidas las dos bases |

Un segundo `make up` no vuelve a migrar: el contenedor init ya salió con código 0 y Compose lo da por cumplido. Después de añadir una revisión, corre `make migrate`.

## Migraciones

Cada microservicio tiene su propio Alembic (`alembic.ini`, `migrations/`). La revisión `0001_baseline` no crea tablas; deja creada `alembic_version` en la base de ese servicio.

Los modelos nuevos se importan en `app/models/__init__.py` para que `Base.metadata` los vea. Generar una revisión dentro del contenedor escribe el archivo en el mount, o sea en el host:

```bash
docker compose exec ms-auth alembic revision --autogenerate -m "mensaje"
make migrate
```

Lo mismo con `ms-catalog`. No compartas `migrations/` ni modelos entre los dos: cada carpeta tiene que poder irse a otro repositorio sin arrastrar al otro.

## Producción

```bash
make prod-up
```

Eso ejecuta `docker compose down` del archivo de desarrollo y luego `docker compose -f docker-compose.prod.yml up --build -d`.

- Los servicios Python usan el `CMD` del `Dockerfile`: Uvicorn sin `--reload` y sin montar el código del host.
- `ms-auth-init` y `ms-catalog-init` migran con el código que quedó dentro de la imagen.
- `restart: unless-stopped` en Postgres, los microservicios, el gateway y nginx.
- El único puerto publicado es nginx (`HTTP_PORT`, por defecto `8080`). El gateway, los microservicios y Postgres se quedan en la red interna.
- nginx sirve `frontend/dist` y reenvía `/api` a `http://gateway:8000`. La UI y la API siguen en el mismo origen.

```bash
curl -fsS http://127.0.0.1:8080/api/v1/health/ready
curl -fsS http://127.0.0.1:8080/api/v1/auth/health/ready
```

La UI queda en <http://127.0.0.1:8080>. Las docs del gateway, a través de nginx: <http://127.0.0.1:8080/api/docs>.

Para volver al hot reload: `make prod-down` y después `make up`. El volumen `holocron-pgdata` es el mismo en los dos compose.

`make prod-migrate` aplica Alembic cuando el stack de producción ya está arriba. Un segundo `make prod-up` no vuelve a migrar si el contenedor init ya salió con código 0.

## Tests

`make test` y `make lint` crean un `.venv` dentro de cada servicio Python (está en `.gitignore`) y usan el `node_modules` de `frontend/`. Los tests de `ms-auth` y `ms-catalog` sustituyen la sesión por SQLite en memoria. Los del gateway sustituyen el cliente HTTP. Los del frontend sustituyen `fetch`. Ninguno abre Postgres ni los puertos publicados.

## Añadir un servicio

1. Copia `ms-catalog` a una carpeta nueva y cambia el nombre del proyecto en su `pyproject.toml`. Corre `uv lock` ahí.
2. Añade `CREATE DATABASE` de su base en `docker/postgres/init-databases.sh`. Con un volumen ya existente el script no se repite: crea la base a mano o haz `make clean` antes de volver a subir (eso borra los datos).
3. En `docker-compose.yml`, clona el bloque del servicio y el de su init. Sin `ports`. Su `DATABASE_URL` apunta a `postgres:5432/<su base>`.
4. En el gateway, añade la variable con la URL interna y una ruta que quite el prefijo, igual que `/api/v1/auth` y `/api/v1/catalog`.
5. `make up`.

## Parar

```bash
make down        # desarrollo: contenedores fuera, datos conservados
make prod-down   # producción
make clean       # además borra holocron-pgdata y el volumen de node_modules
```
