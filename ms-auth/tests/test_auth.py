from fastapi.testclient import TestClient


def _register(client: TestClient, email: str = "ada@example.com", username: str = "ada") -> None:
    response = client.post(
        "/api/v1/register",
        json={
            "username": username,
            "firstname": "Ada",
            "lastname": "Lovelace",
            "email": email,
            "gender": "female",
            "password": "secret123",
            "password_confirmation": "secret123",
            "accept_terms": True,
        },
    )
    assert response.status_code == 201


def test_register_and_reject_duplicates(client: TestClient) -> None:
    _register(client)
    again = client.post(
        "/api/v1/register",
        json={
            "username": "ada",
            "firstname": "Ada",
            "lastname": "Lovelace",
            "email": "ada@example.com",
            "gender": "female",
            "password": "secret123",
            "password_confirmation": "secret123",
            "accept_terms": True,
        },
    )
    assert again.status_code == 422
    detail = again.json()["detail"]
    assert detail["email"]
    assert detail["username"]


def test_register_requires_matching_password_and_terms(client: TestClient) -> None:
    response = client.post(
        "/api/v1/register",
        json={
            "username": "ada",
            "firstname": "Ada",
            "lastname": "Lovelace",
            "email": "ada@example.com",
            "gender": "female",
            "password": "secret123",
            "password_confirmation": "otra",
            "accept_terms": False,
        },
    )
    assert response.status_code == 422


def test_login_and_me(client: TestClient) -> None:
    _register(client)
    login = client.post(
        "/api/v1/login",
        json={"email": "ada@example.com", "password": "secret123"},
    )
    assert login.status_code == 200
    body = login.json()
    assert body["token_type"] == "bearer"
    assert body["user"]["email_verified"] is False

    missing = client.get("/api/v1/me")
    assert missing.status_code == 401

    me = client.get("/api/v1/me", headers={"Authorization": f"Bearer {body['access_token']}"})
    assert me.status_code == 200
    assert me.json()["username"] == "ada"


def test_login_rejects_unknown_password(client: TestClient) -> None:
    _register(client)
    response = client.post(
        "/api/v1/login",
        json={"email": "ada@example.com", "password": "incorrecta"},
    )
    assert response.status_code == 401
