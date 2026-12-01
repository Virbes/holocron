import logging
from collections.abc import Iterable

import httpx
from fastapi import HTTPException, Request, status
from fastapi.responses import Response

logger = logging.getLogger(__name__)

# Cabeceras que no deben cruzar el proxy: hop-by-hop, o las recalcula httpx.
_DROP_HEADERS = {
    "connection",
    "keep-alive",
    "proxy-authenticate",
    "proxy-authorization",
    "te",
    "trailers",
    "transfer-encoding",
    "upgrade",
    "host",
    "content-length",
    "content-encoding",
}


def _filtered_headers(headers: Iterable[tuple[str, str]]) -> dict[str, str]:
    return {key: value for key, value in headers if key.lower() not in _DROP_HEADERS}


def get_http_client(request: Request) -> httpx.AsyncClient:
    client = getattr(request.app.state, "http", None)
    if not isinstance(client, httpx.AsyncClient):
        raise RuntimeError("cliente HTTP no inicializado")
    return client


async def forward(request: Request, url: str) -> Response:
    """Reenvía la petición tal cual y devuelve el status y el cuerpo del upstream."""
    client = get_http_client(request)
    try:
        upstream = await client.request(
            request.method,
            url,
            params=request.query_params,
            content=await request.body(),
            headers=_filtered_headers(request.headers.items()),
        )
    except httpx.RequestError as exc:
        logger.warning("upstream no disponible: %s", url)
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="upstream unavailable",
        ) from exc

    return Response(
        content=upstream.content,
        status_code=upstream.status_code,
        headers=_filtered_headers(upstream.headers.items()),
    )
