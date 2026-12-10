"""Arma filas de auth para tests y para la siembra local.

No inventa datos. Quien llama pasa el correo y la contraseña, y el resto tiene
un valor fijo que se puede reemplazar. Otro módulo no importa este archivo si
solo necesita el id: pide la persona por el servicio de auth.
"""

from datetime import UTC, datetime

from sqlalchemy.orm import Session

from app.modules.auth.models import User, UserType, checked_user_type
from app.modules.auth.security import hash_password

_GENDERS = {"male", "female"}


def make_user(
    db: Session,
    *,
    email: str,
    password: str,
    username: str | None = None,
    firstname: str = "Prueba",
    lastname: str = "Local",
    gender: str = "female",
    user_type: UserType = UserType.PARTICIPANT,
    accept_terms: bool = True,
    is_active: bool = True,
    verified: bool = True,
    phone: str | None = None,
    address: str | None = None,
    city: str | None = None,
    state: str | None = None,
    zip_code: str | None = None,
    country: str | None = None,
) -> User:
    cleaned_email = email.strip().lower()
    if not cleaned_email or "@" not in cleaned_email:
        raise ValueError("el correo no es válido")
    if gender not in _GENDERS:
        raise ValueError("elige masculino o femenino")
    chosen_username = (username if username is not None else cleaned_email.split("@", 1)[0]).strip()
    if not chosen_username:
        raise ValueError("falta el nombre de usuario")

    user = User(
        username=chosen_username,
        firstname=firstname.strip(),
        lastname=lastname.strip(),
        email=cleaned_email,
        password_hash=hash_password(password),
        gender=gender,
        user_type=checked_user_type(user_type),
        accept_terms=accept_terms,
        is_active=is_active,
        email_verified_at=datetime.now(UTC) if verified else None,
        phone=phone,
        address=address,
        city=city,
        state=state,
        zip=zip_code,
        country=country,
    )
    db.add(user)
    db.flush()
    return user
