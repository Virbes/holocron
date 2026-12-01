.DEFAULT_GOAL := help
COMPOSE := docker compose
PROD := docker compose -f docker-compose.prod.yml
SERVICES := gateway ms-auth ms-catalog

.PHONY: help up down start stop logs ps config migrate test lint fmt clean \
	shell-gateway shell-auth shell-catalog shell-frontend debug-up \
	prod-up prod-down prod-logs prod-ps prod-migrate

help: ## Muestra esta ayuda
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "};{printf "  %-16s %s\n", $$1, $$2}'

up: ## Construye y levanta el entorno en segundo plano
	$(COMPOSE) up --build -d

down: ## Detiene y elimina los contenedores (conserva el volumen de Postgres)
	$(COMPOSE) down --remove-orphans

start: ## Arranca contenedores ya creados, sin reconstruir
	$(COMPOSE) start

stop: ## Detiene los contenedores sin eliminarlos
	$(COMPOSE) stop

logs: ## Sigue los logs de frontend, gateway, microservicios y Postgres
	$(COMPOSE) logs -f frontend gateway ms-auth ms-catalog postgres

ps: ## Estado de los contenedores
	$(COMPOSE) ps

config: ## Valida el compose e imprime la configuración interpolada
	$(COMPOSE) config

migrate: ## Aplica migraciones. El stack tiene que estar arriba (`make up`)
	$(COMPOSE) run --rm --no-deps ms-auth-init
	$(COMPOSE) run --rm --no-deps ms-catalog-init

test: ## Tests en el host (uv y npm); no levantan Docker
	@for svc in $(SERVICES); do \
		echo "== $$svc =="; \
		(cd $$svc && uv run pytest -q) || exit 1; \
	done
	@echo "== frontend =="
	cd frontend && npm test

lint: ## Ruff, mypy y eslint
	@for svc in $(SERVICES); do \
		echo "== $$svc =="; \
		(cd $$svc && uv run ruff check . && uv run mypy app) || exit 1; \
	done
	@echo "== frontend =="
	cd frontend && npm run lint && npm run typecheck

fmt: ## Formatea Python con Ruff
	@for svc in $(SERVICES); do \
		(cd $$svc && uv run ruff format . && uv run ruff check --fix .); \
	done

shell-gateway: ## Shell en el contenedor del gateway
	$(COMPOSE) exec gateway sh

shell-auth: ## Shell en el contenedor de ms-auth
	$(COMPOSE) exec ms-auth sh

shell-catalog: ## Shell en el contenedor de ms-catalog
	$(COMPOSE) exec ms-catalog sh

shell-frontend: ## Shell en el contenedor del frontend de desarrollo
	$(COMPOSE) exec frontend sh

debug-up: ## Igual que up, y publica Postgres (5432), ms-auth (8001) y ms-catalog (8002)
	$(COMPOSE) -f docker-compose.yml -f docker-compose.debug.yml up --build -d

prod-up: ## Baja el entorno de desarrollo y levanta producción (solo publica el frontend)
	$(COMPOSE) down --remove-orphans
	$(PROD) up --build -d

prod-down: ## Detiene el entorno de producción
	$(PROD) down --remove-orphans

prod-logs: ## Sigue los logs de producción
	$(PROD) logs -f frontend gateway ms-auth ms-catalog postgres

prod-ps: ## Estado del entorno de producción
	$(PROD) ps

prod-migrate: ## Migraciones con el compose de producción. El stack de producción tiene que estar arriba
	$(PROD) run --rm --no-deps ms-auth-init
	$(PROD) run --rm --no-deps ms-catalog-init

clean: ## Borra contenedores, la red y los volúmenes (Postgres y node_modules de Vite)
	-$(PROD) down -v --remove-orphans
	$(COMPOSE) down -v --remove-orphans
