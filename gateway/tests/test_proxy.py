from collections.abc import Iterator

import httpx
import pytest
from fastapi.testclient import TestClient

from app.main import app


@pytest.fixture()
def client() -> Iterator[TestClient]:
    with TestClient(app) as test_client:
        yield test_client


def test_proxy_strips_service_prefix_and_returns_upstream_body(client: TestClient) -> None:
    seen: dict[str, str] = {}

    def handler(request: httpx.Request) -> httpx.Response:
        seen["method"] = request.method
        seen["path"] = request.url.path
        seen["query"] = request.url.query.decode()
        seen["body"] = request.content.decode()
        return httpx.Response(201, json={"ok": True})

    app.state.http = httpx.AsyncClient(transport=httpx.MockTransport(handler))
    response = client.post("/api/v1/auth/health/live?n=1", json={"a": 1})

    assert response.status_code == 201
    assert response.json() == {"ok": True}
    assert seen["method"] == "POST"
    assert seen["path"] == "/api/v1/health/live"
    assert seen["query"] == "n=1"
    assert '"a"' in seen["body"]


def test_proxy_catalog_prefix(client: TestClient) -> None:
    def handler(request: httpx.Request) -> httpx.Response:
        return httpx.Response(200, json={"path": request.url.path})

    app.state.http = httpx.AsyncClient(transport=httpx.MockTransport(handler))
    response = client.get("/api/v1/catalog/health/live")
    assert response.status_code == 200
    assert response.json()["path"] == "/api/v1/health/live"


def test_proxy_returns_502_when_upstream_is_down(client: TestClient) -> None:
    def fail(request: httpx.Request) -> httpx.Response:
        raise httpx.ConnectError("refused", request=request)

    app.state.http = httpx.AsyncClient(transport=httpx.MockTransport(fail))
    response = client.get("/api/v1/auth/health/live")
    assert response.status_code == 502
