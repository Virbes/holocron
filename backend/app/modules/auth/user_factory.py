# mypy: ignore-errors
"""Inventa una persona. Quien la guarda es `make_user`, con el hash y las validaciones.

factory_boy no publica tipos que mypy estricto acepte, por eso este módulo no se revisa.
La aplicación no lo importa: solo lo usan el seeder de volumen y los tests.
"""

from dataclasses import dataclass
from typing import cast

import factory
from faker import Faker
from sqlalchemy.orm import Session

from app.modules.auth.factories import make_user
from app.modules.auth.models import User, UserType, checked_user_type

_faker = Faker("es_MX")


def _cut(value: str, limit: int) -> str:
    return value.strip()[:limit]


def _firstname() -> str:
    return _cut(_faker.first_name(), 255)


def _lastname() -> str:
    return _cut(_faker.last_name(), 255)


def _phone() -> str:
    return _faker.numerify("55########")


def _address() -> str:
    return _cut(_faker.street_address(), 255)


def _city() -> str:
    return _cut(_faker.city(), 255)


def _state() -> str:
    return _cut(_faker.state(), 255)


def _zip_code() -> str:
    return _faker.numerify("#####")


@dataclass(frozen=True)
class UserDraft:
    email: str
    password: str
    username: str
    firstname: str
    lastname: str
    gender: str
    user_type: str
    phone: str
    address: str
    city: str
    state: str
    zip_code: str
    country: str


class UserFactory(factory.Factory):
    class Meta:
        model = UserDraft

    password = ""
    email = factory.Sequence(lambda n: f"persona-{n + 1:02d}@example.com")
    username = factory.LazyAttribute(lambda obj: str(obj.email).split("@", 1)[0].strip().lower())
    firstname = factory.LazyFunction(_firstname)
    lastname = factory.LazyFunction(_lastname)
    gender = factory.Iterator(["female", "male"])
    user_type = UserType.PARTICIPANT
    phone = factory.LazyFunction(_phone)
    address = factory.LazyFunction(_address)
    city = factory.LazyFunction(_city)
    state = factory.LazyFunction(_state)
    zip_code = factory.LazyFunction(_zip_code)
    country = "México"


def create_user(
    db: Session,
    *,
    password: str,
    email: str | None = None,
    username: str | None = None,
    firstname: str | None = None,
    lastname: str | None = None,
    gender: str | None = None,
    user_type: UserType | str | None = None,
    verified: bool = True,
) -> User:
    overrides: dict[str, object] = {"password": password}
    if email is not None:
        overrides["email"] = email
    if username is not None:
        overrides["username"] = username
    if firstname is not None:
        overrides["firstname"] = firstname
    if lastname is not None:
        overrides["lastname"] = lastname
    if gender is not None:
        overrides["gender"] = gender
    if user_type is not None:
        overrides["user_type"] = user_type

    draft = cast(UserDraft, UserFactory.build(**overrides))
    return make_user(
        db,
        email=draft.email,
        password=draft.password,
        username=draft.username,
        firstname=draft.firstname,
        lastname=draft.lastname,
        gender=draft.gender,
        user_type=checked_user_type(str(draft.user_type)),
        phone=draft.phone,
        address=draft.address,
        city=draft.city,
        state=draft.state,
        zip_code=draft.zip_code,
        country=draft.country,
        verified=verified,
    )
