import re
from datetime import UTC, datetime, timedelta

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.modules.auth.mail import Outgoing
from app.modules.auth.models import AuthToken, User, UserType, checked_user_type

REGISTER = {
    "username": "ada",
    "firstname": "Ada",
    "lastname": "Lovelace",
    "email": "ada@example.com",
    "gender": "female",
    "password": "secret123",
    "password_confirmation": "secret123",
    "accept_terms": True,
}


def _register(
    client: TestClient,
    email: str = "ada@example.com",
    username: str = "ada",
) -> None:
    body = {**REGISTER, "email": email, "username": username}
    response = client.post("/api/v1/auth/register", json=body)
    assert response.status_code == 201, response.text


def _token(outbox: list[Outgoing]) -> str:
    assert outbox, "no salió ningún correo"
    match = re.search(r"token=([A-Za-z0-9_\-]+)", outbox[-1].text)
    assert match is not None
    return match.group(1)


def _verify(client: TestClient, outbox: list[Outgoing]) -> None:
    response = client.post("/api/v1/auth/verify-email", json={"token": _token(outbox)})
    assert response.status_code == 200, response.text


def test_register_and_reject_duplicates(client: TestClient, outbox: list[Outgoing]) -> None:
    response = client.post("/api/v1/auth/register", json=REGISTER)
    assert response.status_code == 201, response.text
    assert response.json()["user_type"] == UserType.PARTICIPANT
    assert "Confirma tu correo" in outbox[-1].subject
    assert "ada@example.com" == outbox[-1].to

    again = client.post("/api/v1/auth/register", json=REGISTER)
    assert again.status_code == 422
    detail = again.json()["detail"]
    assert detail["email"]
    assert detail["username"]


def test_user_type_rejects_values_outside_the_known_set() -> None:
    assert checked_user_type(UserType.SUPERADMIN) is UserType.SUPERADMIN
    assert checked_user_type(UserType.ORGANIZER) is UserType.ORGANIZER
    assert checked_user_type(UserType.PARTICIPANT) is UserType.PARTICIPANT
    with pytest.raises(ValueError):
        checked_user_type("admin")


def test_register_requires_matching_password_and_terms(client: TestClient) -> None:
    response = client.post(
        "/api/v1/auth/register",
        json={
            **REGISTER,
            "password_confirmation": "otra",
            "accept_terms": False,
        },
    )
    assert response.status_code == 422
    detail = response.json()["detail"]
    assert "contraseña" in detail["password_confirmation"]
    assert "términos" in detail["accept_terms"]


def test_register_rolls_back_when_mail_fails(
    client: TestClient,
    db: Session,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    def boom(_message: Outgoing) -> None:
        raise RuntimeError("smtp")

    monkeypatch.setattr("app.modules.auth.mail.deliver", boom)
    response = client.post("/api/v1/auth/register", json=REGISTER)
    assert response.status_code == 503
    assert db.scalar(select(User)) is None


def test_login_blocks_until_email_is_verified(client: TestClient, outbox: list[Outgoing]) -> None:
    _register(client)
    blocked = client.post(
        "/api/v1/auth/login",
        json={"email": "ada@example.com", "password": "secret123"},
    )
    assert blocked.status_code == 403
    assert blocked.json()["detail"]["code"] == "email_not_verified"
    assert blocked.json()["detail"]["email"] == "ada@example.com"

    _verify(client, outbox)
    login = client.post(
        "/api/v1/auth/login",
        json={"email": "ada", "password": "secret123"},
    )
    assert login.status_code == 200
    body = login.json()
    assert body["token_type"] == "bearer"
    assert body["user"]["email_verified"] is True

    missing = client.get("/api/v1/auth/me")
    assert missing.status_code == 401

    me = client.get("/api/v1/auth/me", headers={"Authorization": f"Bearer {body['access_token']}"})
    assert me.status_code == 200
    assert me.json()["username"] == "ada"


def test_login_rejects_unknown_password(client: TestClient, outbox: list[Outgoing]) -> None:
    _register(client)
    _verify(client, outbox)
    response = client.post(
        "/api/v1/auth/login",
        json={"email": "ada@example.com", "password": "incorrecta"},
    )
    assert response.status_code == 401


def test_resend_replaces_the_verification_link(client: TestClient, outbox: list[Outgoing]) -> None:
    _register(client)
    first = _token(outbox)
    resent = client.post("/api/v1/auth/resend-verification", json={"email": "ada@example.com"})
    assert resent.status_code == 200
    second = _token(outbox)
    assert first != second

    stale = client.post("/api/v1/auth/verify-email", json={"token": first})
    assert stale.status_code == 400
    fresh = client.post("/api/v1/auth/verify-email", json={"token": second})
    assert fresh.status_code == 200


def test_resend_does_not_reveal_unknown_email(client: TestClient, outbox: list[Outgoing]) -> None:
    response = client.post("/api/v1/auth/resend-verification", json={"email": "nadie@example.com"})
    assert response.status_code == 200
    assert outbox == []


def test_expired_verification_link(client: TestClient, db: Session, outbox: list[Outgoing]) -> None:
    _register(client)
    raw = _token(outbox)
    row = db.scalar(select(AuthToken))
    assert row is not None
    row.expires_at = datetime.now(UTC) - timedelta(minutes=1)
    db.commit()

    response = client.post("/api/v1/auth/verify-email", json={"token": raw})
    assert response.status_code == 400


def test_forgot_password_and_reset(client: TestClient, outbox: list[Outgoing]) -> None:
    _register(client)
    _verify(client, outbox)

    unknown = client.post("/api/v1/auth/forgot-password", json={"email": "nadie@example.com"})
    assert unknown.status_code == 200
    assert len(outbox) == 1

    forgot = client.post("/api/v1/auth/forgot-password", json={"email": "ada@example.com"})
    assert forgot.status_code == 200
    assert "contraseña" in outbox[-1].subject
    token = _token(outbox)

    reset = client.post(
        "/api/v1/auth/reset-password",
        json={
            "token": token,
            "password": "nueva-clave",
            "password_confirmation": "nueva-clave",
        },
    )
    assert reset.status_code == 200

    old = client.post(
        "/api/v1/auth/login",
        json={"email": "ada@example.com", "password": "secret123"},
    )
    assert old.status_code == 401
    new = client.post(
        "/api/v1/auth/login",
        json={"email": "ada@example.com", "password": "nueva-clave"},
    )
    assert new.status_code == 200

    reused = client.post(
        "/api/v1/auth/reset-password",
        json={
            "token": token,
            "password": "otra-clave-1",
            "password_confirmation": "otra-clave-1",
        },
    )
    assert reused.status_code == 400


def test_inactive_account_cannot_login(
    client: TestClient,
    db: Session,
    outbox: list[Outgoing],
) -> None:
    _register(client)
    _verify(client, outbox)
    user = db.scalar(select(User))
    assert user is not None
    user.is_active = False
    db.commit()

    response = client.post(
        "/api/v1/auth/login",
        json={"email": "ada@example.com", "password": "secret123"},
    )
    assert response.status_code == 403
    assert response.json()["detail"] == "cuenta inactiva"


def test_photo_url_appends_the_public_path(
    client: TestClient,
    db: Session,
    outbox: list[Outgoing],
) -> None:
    _register(client)
    _verify(client, outbox)
    user = db.scalar(select(User))
    assert user is not None
    user.photo = "users/ada.png"
    db.commit()

    login = client.post(
        "/api/v1/auth/login",
        json={"email": "ada@example.com", "password": "secret123"},
    )
    assert login.status_code == 200
    body = login.json()["user"]
    assert body["photo"] == "users/ada.png"
    assert body["photo_url"] == "/storage/users/ada.png"
