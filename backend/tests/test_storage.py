from app.modules.auth.storage import public_storage_url


def test_public_storage_url_builds_the_appended_path() -> None:
    assert public_storage_url(None) is None
    assert public_storage_url("   ") is None
    assert public_storage_url("users/ada.png") == "/api/v1/auth/media/users/ada.png"
    assert public_storage_url("https://cdn.example/ada.png") == "https://cdn.example/ada.png"
