from collections.abc import Iterator

import httpx
import pytest
from fastapi.testclient import TestClient

from app.main import app


def _upstream(request: httpx.Request) -> httpx.Response:
    if request.url.path == "/api/v1/health/ready":
        return httpx.Response(200, json={"status": "ok", "environment": "test", "database": "up"})
    return httpx.Response(404, json={"detail": "not found"})


@pytest.fixture()
def client() -> Iterator[TestClient]:
    with TestClient(app) as test_client:
        yield test_client


def test_health_live(client: TestClient) -> None:
    response = client.get("/api/v1/health/live")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_health_ready(client: TestClient) -> None:
    app.state.http = httpx.AsyncClient(transport=httpx.MockTransport(_upstream))
    response = client.get("/api/v1/health/ready")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["environment"]


def test_health_ready_when_upstream_fails(client: TestClient) -> None:
    def fail(request: httpx.Request) -> httpx.Response:
        raise httpx.ConnectError("refused", request=request)

    app.state.http = httpx.AsyncClient(transport=httpx.MockTransport(fail))
    response = client.get("/api/v1/health/ready")
    assert response.status_code == 503
