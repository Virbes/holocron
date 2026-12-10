from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api import api_router
from app.core.config import get_settings
from app.core.errors import DomainError
from app.core.storage import PublicFiles, ensure_storage

settings = get_settings()

app = FastAPI(
    title=settings.app_name,
    version="0.1.0",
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

app.include_router(api_router, prefix="/api/v1")
ensure_storage()
app.mount("/storage", PublicFiles(), name="public-storage")


def _field_errors(exc: RequestValidationError) -> dict[str, str]:
    errors: dict[str, str] = {}
    for err in exc.errors():
        loc = [part for part in err.get("loc", ()) if part != "body"]
        key = str(loc[-1]) if loc else "body"
        message = err.get("msg", "dato inválido")
        if isinstance(message, str) and message.startswith("Value error, "):
            message = message.removeprefix("Value error, ")
        errors[key] = str(message)
    return errors


@app.exception_handler(DomainError)
async def domain_error_handler(_request: Request, exc: DomainError) -> JSONResponse:
    return JSONResponse(status_code=exc.status_code, content={"detail": exc.detail})


@app.exception_handler(RequestValidationError)
async def request_validation_handler(
    _request: Request,
    exc: RequestValidationError,
) -> JSONResponse:
    """El formulario lee un mapa campo → mensaje, sin el cuerpo que envió la persona."""
    return JSONResponse(status_code=422, content={"detail": _field_errors(exc)})
