from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

import httpx
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response

from app.config import get_settings
from app.health import router as health_router
from app.proxy import forward

settings = get_settings()

_PROXY_METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"]


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncIterator[None]:
    async with httpx.AsyncClient(timeout=settings.proxy_timeout_seconds) as client:
        app.state.http = client
        yield


app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
    lifespan=lifespan,
    openapi_url="/api/openapi.json",
    docs_url="/api/docs",
    redoc_url=None,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router, prefix="/api/v1")


def _upstream(base_url: str, path: str) -> str:
    suffix = f"/{path}" if path else ""
    return f"{base_url.rstrip('/')}/api/v1{suffix}"


@app.api_route("/api/v1/auth", methods=_PROXY_METHODS)
@app.api_route("/api/v1/auth/{path:path}", methods=_PROXY_METHODS)
async def proxy_auth(request: Request, path: str = "") -> Response:
    """/api/v1/auth/... en el gateway es /api/v1/... en ms-auth."""
    return await forward(request, _upstream(settings.auth_service_url, path))


@app.api_route("/api/v1/catalog", methods=_PROXY_METHODS)
@app.api_route("/api/v1/catalog/{path:path}", methods=_PROXY_METHODS)
async def proxy_catalog(request: Request, path: str = "") -> Response:
    """/api/v1/catalog/... en el gateway es /api/v1/... en ms-catalog."""
    return await forward(request, _upstream(settings.catalog_service_url, path))
