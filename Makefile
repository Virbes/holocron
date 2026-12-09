.DEFAULT_GOAL := help
COMPOSE := docker compose
PROD := docker compose -f docker-compose.prod.yml

# Desarrollo (`make up`). Puertos por defecto; se cambian en .env:
#   frontend  http://localhost:5173   (FRONTEND_PORT)
#   backend   http://localhost:8000   (BACKEND_PORT)
#   Postgres queda en la red interna
#
# Depuración (`make debug-up`), además de lo anterior:
#   postgres  localhost:5432
#
# Producción local (`make prod-up`):
#   frontend (nginx)  http://localhost:8080   (HTTP_PORT)
#   backend y Postgres quedan en la red interna

.PHONY: help up down start stop logs ps config migrate test lint fmt clean \
	shell-backend shell-frontend debug-up gen-api \
	prod-up prod-down prod-logs prod-ps prod-migrate

help: ## Muestra esta ayuda
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "};{printf "  %-16s %s\n", $$1, $$2}'

up: ## Construye y levanta desarrollo: frontend http://localhost:5173, backend http://localhost:8000
	$(COMPOSE) up --build -d

down: ## Detiene y elimina los contenedores (conserva el volumen de Postgres)
	$(COMPOSE) down --remove-orphans

start: ## Arranca contenedores ya creados, sin reconstruir
	$(COMPOSE) start

stop: ## Detiene los contenedores sin eliminarlos
	$(COMPOSE) stop

logs: ## Sigue los logs de frontend, backend y Postgres
	$(COMPOSE) logs -f frontend backend postgres

ps: ## Estado de los contenedores
	$(COMPOSE) ps

config: ## Valida el compose e imprime la configuración interpolada
	$(COMPOSE) config

migrate: ## Aplica migraciones. El stack tiene que estar arriba (`make up`)
	$(COMPOSE) run --rm --no-deps backend-init

test: ## Tests en el host (uv y npm); no levantan Docker
	@echo "== backend =="
	cd backend && uv run pytest -q
	@echo "== frontend =="
	cd frontend && npm test

lint: ## Ruff, mypy, import-linter y eslint
	@echo "== backend =="
	cd backend && uv run ruff check . && uv run mypy app && uv run lint-imports
	@echo "== frontend =="
	cd frontend && npm run lint && npm run typecheck

gen-api: ## Regenera los tipos del frontend desde el OpenAPI del backend
	cd backend && uv run python scripts/export_openapi.py /tmp/holocron-openapi.json
	cd frontend && npm exec openapi-typescript -- /tmp/holocron-openapi.json -o src/api/generated/schema.ts

fmt: ## Formatea Python con Ruff
	cd backend && uv run ruff format . && uv run ruff check --fix .

shell-backend: ## Shell en el contenedor del backend
	$(COMPOSE) exec backend sh

shell-frontend: ## Shell en el contenedor del frontend de desarrollo
	$(COMPOSE) exec frontend sh

debug-up: ## Igual que up, y publica Postgres en localhost:5432
	$(COMPOSE) -f docker-compose.yml -f docker-compose.debug.yml up --build -d

prod-up: ## Baja desarrollo y levanta producción: frontend http://localhost:8080
	$(COMPOSE) down --remove-orphans
	$(PROD) up --build -d

prod-down: ## Detiene el entorno de producción
	$(PROD) down --remove-orphans

prod-logs: ## Sigue los logs de producción
	$(PROD) logs -f frontend backend postgres

prod-ps: ## Estado del entorno de producción
	$(PROD) ps

prod-migrate: ## Migraciones con el compose de producción. El stack de producción tiene que estar arriba
	$(PROD) run --rm --no-deps backend-init

clean: ## Borra contenedores, la red y los volúmenes (Postgres, storage y node_modules de Vite)
	-$(PROD) down -v --remove-orphans
	$(COMPOSE) down -v --remove-orphans
