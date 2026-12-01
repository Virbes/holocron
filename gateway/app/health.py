import asyncio
import logging

import httpx
from fastapi import APIRouter, HTTPException, Request, status
from pydantic import BaseModel

from app.config import get_settings
from app.proxy import get_http_client

logger = logging.getLogger(__name__)

router = APIRouter(tags=["health"])


class LiveRead(BaseModel):
    status: str = "ok"


class ReadyRead(BaseModel):
    status: str
    environment: str


@router.get("/health/live", response_model=LiveRead)
def health_live() -> LiveRead:
    """El proceso responde. No llama a los microservicios."""
    return LiveRead()


@router.get("/health/ready", response_model=ReadyRead)
async def health_ready(request: Request) -> ReadyRead:
    """503 si ms-auth o ms-catalog no responden en /api/v1/health/ready."""
    settings = get_settings()
    client = get_http_client(request)

    async def check(base_url: str) -> None:
        response = await client.get(
            f"{base_url.rstrip('/')}/api/v1/health/ready",
            timeout=5.0,
        )
        response.raise_for_status()

    try:
        await asyncio.gather(
            check(settings.auth_service_url),
            check(settings.catalog_service_url),
        )
    except httpx.HTTPError as exc:
        logger.warning("readiness fallo: %s", exc)
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="upstream unavailable",
        ) from exc

    return ReadyRead(status="ok", environment=settings.environment)
