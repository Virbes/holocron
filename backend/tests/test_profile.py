from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.core import storage
from app.core.storage import PublicFiles, private_dir
from app.modules.auth.mail import Outgoing
from tests.test_auth import _register, _verify

TINY_PNG = (
    b"\x89PNG\r\n\x1a\n\x00\x00\x00\rIHDR\x00\x00\x00\x01\x00\x00\x00\x01"
    b"\x08\x06\x00\x00\x00\x1f\x15\xc4\x89\x00\x00\x00\nIDATx\x9cc\x00\x01"
    b"\x00\x00\x05\x00\x01\r\n-\xb4\x00\x00\x00\x00IEND\xaeB`\x82"
)


def _auth_header(client: TestClient, outbox: list[Outgoing]) -> dict[str, str]:
    _register(client)
    _verify(client, outbox)
    login = client.post(
        "/api/v1/auth/login",
        json={"email": "ada@example.com", "password": "secret123"},
    )
    assert login.status_code == 200, login.text
    return {"Authorization": f"Bearer {login.json()['access_token']}"}


def _form(**extra: str) -> dict[str, str]:
    data = {
        "username": "ada",
        "firstname": "Ada",
        "lastname": "Lovelace",
        "gender": "female",
        "phone": "",
        "address": "",
        "city": "",
        "state": "",
        "zip": "",
        "country": "",
        "remove_photo": "false",
    }
    data.update(extra)
    return data


def test_profile_saves_photo_and_serves_it(
    client: TestClient,
    outbox: list[Outgoing],
    tmp_path: Path,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(storage, "storage_root", lambda: tmp_path)
    headers = _auth_header(client, outbox)

    saved = client.patch(
        "/api/v1/auth/me",
        headers=headers,
        data=_form(lastname="Byron", city="Londres", country="Reino Unido"),
        files={"photo": ("cara.png", TINY_PNG, "image/png")},
    )
    assert saved.status_code == 200, saved.text
    body = saved.json()
    assert body["lastname"] == "Byron"
    assert body["city"] == "Londres"
    assert body["country"] == "Reino Unido"
    assert body["photo"].startswith("users/")
    assert body["photo"].endswith(".png")
    assert body["photo_url"] == f"/storage/{body['photo']}"
    stored = tmp_path / "public" / body["photo"]
    assert stored.read_bytes() == TINY_PNG
    assert not (tmp_path / body["photo"]).exists()

    image = client.get(f"/storage/{body['photo']}")
    assert image.status_code == 200
    assert image.content == TINY_PNG
    assert image.headers["content-type"].startswith("image/png")

    removed = client.patch(
        "/api/v1/auth/me",
        headers=headers,
        data=_form(lastname="Byron", city="Londres", country="Reino Unido", remove_photo="true"),
    )
    assert removed.status_code == 200, removed.text
    assert removed.json()["photo"] is None
    assert removed.json()["city"] == "Londres"
    assert not stored.exists()


def test_profile_rejects_a_file_that_is_not_an_image(
    client: TestClient,
    outbox: list[Outgoing],
    tmp_path: Path,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(storage, "storage_root", lambda: tmp_path)
    headers = _auth_header(client, outbox)
    response = client.patch(
        "/api/v1/auth/me",
        headers=headers,
        data=_form(),
        files={"photo": ("nota.txt", b"hola", "text/plain")},
    )
    assert response.status_code == 422
    assert "imagen" in response.json()["detail"]["photo"]


def test_private_files_are_not_mounted(
    client: TestClient,
    tmp_path: Path,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(storage, "storage_root", lambda: tmp_path)
    secret = private_dir() / "secret.txt"
    secret.write_text("oculto", encoding="utf-8")

    located, stat_result = PublicFiles().lookup_path("../private/secret.txt")
    assert stat_result is None
    assert located == ""

    escaped = client.get("/storage/../private/secret.txt")
    assert escaped.status_code == 404
    assert b"oculto" not in escaped.content
    missing = client.get("/storage/private/secret.txt")
    assert missing.status_code == 404
    assert secret.is_file()
