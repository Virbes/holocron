from types import SimpleNamespace

import pytest
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.modules.auth.factories import make_user
from app.modules.auth.models import User, UserType
from app.modules.auth.security import verify_password
from app.modules.auth.seed import SEED_PASSWORD, SeedAccount, UserFactorySeeder, UserSeeder
from app.modules.auth.user_factory import create_user
from app.seed.__main__ import main
from app.seed.runner import resolve
from app.seed.seeder import SeedError


def _account(
    email: str,
    username: str,
    user_type: UserType,
    password: str = "secret123",
) -> SeedAccount:
    return SeedAccount(
        email=email,
        password=password,
        username=username,
        firstname="Ana",
        lastname="Ruiz",
        user_type=user_type,
    )


def test_make_user_persists_a_verified_account(db: Session) -> None:
    user = make_user(
        db,
        email="Ana@Example.com",
        password="secret123",
        user_type=UserType.PARTICIPANT,
    )
    db.commit()

    assert user.id is not None
    assert user.email == "ana@example.com"
    assert user.username == "ana"
    assert user.user_type == UserType.PARTICIPANT
    assert user.email_verified_at is not None
    assert verify_password("secret123", user.password_hash)


def test_make_user_rejects_an_unknown_person_type(db: Session) -> None:
    with pytest.raises(ValueError):
        make_user(db, email="ada@example.com", password="secret123", user_type="admin")


def test_user_seeder_is_idempotent(db: Session) -> None:
    accounts = [
        _account("super@example.com", "superadmin", UserType.SUPERADMIN),
        _account("org@example.com", "organizer", UserType.ORGANIZER, password="otra-clave"),
    ]
    UserSeeder(accounts).run(db)
    db.commit()
    UserSeeder(
        [
            _account("super@example.com", "superadmin", UserType.SUPERADMIN, password="cambiada1"),
            _account("org@example.com", "organizer", UserType.ORGANIZER, password="cambiada2"),
        ]
    ).run(db)
    db.commit()

    assert db.scalar(select(func.count()).select_from(User)) == 2
    superadmin = db.scalar(select(User).where(User.email == "super@example.com"))
    organizer = db.scalar(select(User).where(User.email == "org@example.com"))
    assert superadmin is not None and organizer is not None
    assert superadmin.user_type == UserType.SUPERADMIN
    assert organizer.user_type == UserType.ORGANIZER
    assert verify_password("secret123", superadmin.password_hash)
    assert verify_password("otra-clave", organizer.password_hash)


def test_builtin_accounts_store_a_bcrypt_hash(db: Session) -> None:
    UserSeeder().run(db)
    db.commit()

    stored = list(db.scalars(select(User).order_by(User.username)))
    assert [user.username for user in stored] == ["organizer", "superadmin"]
    for user in stored:
        assert user.password_hash != SEED_PASSWORD
        assert user.password_hash.startswith("$2")
        assert verify_password(SEED_PASSWORD, user.password_hash)


def test_resolve_one_class_or_all() -> None:
    assert [type(item).__name__ for item in resolve(None)] == ["UserSeeder", "UserFactorySeeder"]
    assert type(resolve("UserSeeder")[0]).__name__ == "UserSeeder"
    with pytest.raises(SeedError, match="NoExiste"):
        resolve("NoExiste")


def test_create_user_invents_two_different_people(db: Session) -> None:
    first = create_user(db, password="secret123")
    second = create_user(db, password="secret123")
    db.commit()

    assert first.email != second.email
    assert first.email.endswith("@example.com")
    assert second.username != first.username
    assert first.user_type == UserType.PARTICIPANT
    assert first.gender in {"female", "male"}
    assert first.firstname
    assert first.country == "México"
    assert first.phone is not None and len(first.phone) <= 32
    assert first.address is not None and len(first.address) <= 255
    assert first.zip is not None and len(first.zip) <= 32
    assert verify_password("secret123", first.password_hash)


def test_create_user_keeps_an_explicit_organizer(db: Session) -> None:
    user = create_user(
        db,
        password="secret123",
        email="Orga@Example.com",
        user_type=UserType.ORGANIZER,
    )

    assert user.email == "orga@example.com"
    assert user.username == "orga"
    assert user.user_type == UserType.ORGANIZER


def test_create_user_rejects_an_unknown_person_type(db: Session) -> None:
    with pytest.raises(ValueError):
        create_user(db, password="secret123", user_type="admin")


def test_factory_seeder_is_idempotent(db: Session) -> None:
    UserFactorySeeder(participants=2, organizers=1).run(db)
    db.commit()
    UserFactorySeeder(participants=2, organizers=1).run(db)
    db.commit()

    stored = list(db.scalars(select(User).order_by(User.email)))
    assert [user.email for user in stored] == [
        "organizador-01@example.com",
        "participante-01@example.com",
        "participante-02@example.com",
    ]
    assert stored[0].user_type == UserType.ORGANIZER
    assert stored[1].user_type == UserType.PARTICIPANT
    for user in stored:
        assert user.password_hash != SEED_PASSWORD
        assert user.password_hash.startswith("$2")
        assert verify_password(SEED_PASSWORD, user.password_hash)


def test_main_refuses_production(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(
        "app.seed.__main__.get_settings",
        lambda: SimpleNamespace(environment="production"),
    )
    assert main([]) == 1


def test_main_rejects_an_unknown_class_before_opening_the_database(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(
        "app.seed.__main__.get_settings",
        lambda: SimpleNamespace(environment="development"),
    )

    def fail() -> None:
        raise AssertionError("abrió la base")

    monkeypatch.setattr("app.seed.__main__.SessionLocal", fail)
    assert main(["--class", "NoExiste"]) == 1
