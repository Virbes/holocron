from typing import Literal

from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel
from sqlalchemy import text

from app.core.config import get_settings
from app.core.deps import DBSession

router = APIRouter(tags=["health"])


class LiveRead(BaseModel):
    status: str = "ok"


class HealthRead(BaseModel):
    status: Literal["ok"]
    environment: str
    database: Literal["up"]


@router.get("/health/live", response_model=LiveRead)
def health_live() -> LiveRead:
    """Liveness: el proceso responde. No comprueba la base de datos."""
    return LiveRead()


@router.get("/health/ready", response_model=HealthRead)
def health_ready(db: DBSession) -> HealthRead:
    """Readiness: 503 si la base del backend no responde."""
    try:
        db.execute(text("SELECT 1"))
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="database unavailable",
        ) from exc

    return HealthRead(
        status="ok",
        environment=get_settings().environment,
        database="up",
    )
