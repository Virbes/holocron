# syntax=docker/dockerfile:1.7
# El contexto de build es backend/, no la raíz del repo.

FROM python:3.12-slim-bookworm AS base

COPY --from=ghcr.io/astral-sh/uv:0.13.1 /uv /uvx /bin/

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1 \
    UV_LINK_MODE=copy \
    UV_PROJECT_ENVIRONMENT=/opt/venv \
    PATH="/opt/venv/bin:${PATH}"

WORKDIR /app

RUN useradd --system --uid 1000 --create-home --shell /usr/sbin/nologin app \
    && mkdir -p /app \
    && chown app:app /app

COPY --chmod=755 docker/entrypoint.sh /usr/local/bin/entrypoint.sh
COPY pyproject.toml uv.lock ./
RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync --frozen --no-dev --no-install-project

COPY --chown=app:app . /app

FROM base AS dev
# factory_boy y el resto del grupo dev solo entran en esta imagen. Producción se queda en base.
USER root
RUN --mount=type=cache,target=/root/.cache/uv \
    uv sync --frozen --no-install-project
USER app
EXPOSE 8000
ENTRYPOINT ["entrypoint.sh"]
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]

FROM base AS prod
USER app
EXPOSE 8000
ENTRYPOINT ["entrypoint.sh"]
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
