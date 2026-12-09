import logging
from collections.abc import Callable
from datetime import UTC, datetime, timedelta
from pathlib import Path
from typing import Annotated, Literal

from fastapi import Depends, Header, UploadFile, status
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.config import get_settings
from app.core.deps import DBSession
from app.core.errors import DomainError
from app.modules.auth.mail import send_password_reset, send_verification
from app.modules.auth.models import User
from app.modules.auth.repository import (
    find_by_email as find_user_by_email,
)
from app.modules.auth.repository import (
    find_by_email_or_username,
    get_user,
    username_taken,
)
from app.modules.auth.repository import (
    find_by_username as find_user_by_username,
)
from app.modules.auth.schemas import (
    DetailRead,
    LoginIn,
    RegisterIn,
    ResetPasswordIn,
    TokenRead,
    UserRead,
)
from app.modules.auth.security import (
    create_access_token,
    hash_password,
    read_user_id,
    verify_password,
)
from app.modules.auth.storage import (
    MAX_PHOTO_BYTES,
    delete_stored,
    extension_for,
    looks_like_image,
    media_type_for,
    resolve_stored,
    save_user_photo,
)
from app.modules.auth.tokens import (
    PURPOSE_RESET_PASSWORD,
    PURPOSE_VERIFY_EMAIL,
    issue_token,
    take_token,
)

logger = logging.getLogger(__name__)

MAIL_FAILED = "no pudimos enviar el correo, intenta de nuevo"
LINK_INVALID = "el enlace no es válido o ya venció"
SENT_IF_PENDING = "si el correo está pendiente de confirmar, enviamos un nuevo enlace"
SENT_IF_EXISTS = "si la cuenta existe, enviamos instrucciones para restablecer la contraseña"


def to_user_read(user: User) -> UserRead:
    gender: Literal["male", "female"] = "female" if user.gender == "female" else "male"
    return UserRead(
        id=user.id,
        username=user.username,
        firstname=user.firstname,
        lastname=user.lastname,
        email=user.email,
        gender=gender,
        email_verified=user.email_verified_at is not None,
        photo=user.photo,
        phone=user.phone,
        address=user.address,
        city=user.city,
        state=user.state,
        zip=user.zip,
        country=user.country,
    )


def get_current_user(
    db: DBSession,
    authorization: Annotated[str | None, Header()] = None,
) -> User:
    if authorization is None or not authorization.lower().startswith("bearer "):
        raise DomainError(status_code=status.HTTP_401_UNAUTHORIZED, detail="falta el token")
    user_id = read_user_id(authorization.split(" ", 1)[1].strip())
    user = get_user(db, user_id) if user_id is not None else None
    if user is None or not user.is_active:
        raise DomainError(status_code=status.HTTP_401_UNAUTHORIZED, detail="token inválido")
    return user


CurrentUser = Annotated[User, Depends(get_current_user)]


def find_by_email(db: Session, email: str) -> User | None:
    return find_user_by_email(db, email)


def find_for_login(db: Session, identifier: str) -> User | None:
    key = identifier.strip()
    by_email = find_user_by_email(db, key)
    if by_email is not None:
        return by_email
    return find_user_by_username(db, key)


def send_or_rollback(db: Session, send: Callable[[], None]) -> None:
    try:
        send()
    except Exception as exc:
        db.rollback()
        logger.exception("falló el envío de correo")
        raise DomainError(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=MAIL_FAILED,
        ) from exc


def register_user(db: Session, body: RegisterIn) -> UserRead:
    email = body.email.lower()
    taken = find_by_email_or_username(db, email, body.username)
    errors: dict[str, str] = {}
    if any(user.email == email for user in taken):
        errors["email"] = "ese correo ya está registrado"
    if any(user.username == body.username for user in taken):
        errors["username"] = "ese usuario ya está registrado"
    if errors:
        raise DomainError(status_code=422, detail=errors)

    user = User(
        username=body.username,
        firstname=body.firstname,
        lastname=body.lastname,
        email=email,
        password_hash=hash_password(body.password),
        gender=body.gender,
        accept_terms=True,
        is_active=True,
    )
    db.add(user)
    db.flush()
    settings = get_settings()
    raw = issue_token(
        db,
        user,
        PURPOSE_VERIFY_EMAIL,
        timedelta(hours=settings.verify_email_expire_hours),
    )
    send_or_rollback(db, lambda: send_verification(user, raw))
    db.commit()
    db.refresh(user)
    return to_user_read(user)


def login_user(db: Session, body: LoginIn) -> TokenRead:
    user = find_for_login(db, body.email)
    if user is None or not verify_password(body.password, user.password_hash):
        raise DomainError(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="credenciales incorrectas",
        )
    if not user.is_active:
        raise DomainError(status_code=status.HTTP_403_FORBIDDEN, detail="cuenta inactiva")
    if user.email_verified_at is None:
        raise DomainError(
            status_code=status.HTTP_403_FORBIDDEN,
            detail={
                "code": "email_not_verified",
                "message": "confirma tu correo para entrar",
                "email": user.email,
            },
        )
    return TokenRead(access_token=create_access_token(user.id), user=to_user_read(user))


def confirm_email(db: Session, token: str) -> DetailRead:
    user = take_token(db, token, PURPOSE_VERIFY_EMAIL)
    if user is None:
        raise DomainError(status_code=status.HTTP_400_BAD_REQUEST, detail=LINK_INVALID)
    if user.email_verified_at is None:
        user.email_verified_at = datetime.now(UTC)
    db.commit()
    return DetailRead(detail="correo confirmado")


def resend_verification_email(db: Session, email: str) -> DetailRead:
    user = find_by_email(db, email)
    if user is not None and user.is_active and user.email_verified_at is None:
        settings = get_settings()
        raw = issue_token(
            db,
            user,
            PURPOSE_VERIFY_EMAIL,
            timedelta(hours=settings.verify_email_expire_hours),
        )
        send_or_rollback(db, lambda: send_verification(user, raw))
        db.commit()
    return DetailRead(detail=SENT_IF_PENDING)


def request_password_reset(db: Session, email: str) -> DetailRead:
    user = find_by_email(db, email)
    if user is not None and user.is_active:
        settings = get_settings()
        raw = issue_token(
            db,
            user,
            PURPOSE_RESET_PASSWORD,
            timedelta(minutes=settings.reset_password_expire_minutes),
        )
        send_or_rollback(db, lambda: send_password_reset(user, raw))
        db.commit()
    return DetailRead(detail=SENT_IF_EXISTS)


def reset_user_password(db: Session, body: ResetPasswordIn) -> DetailRead:
    user = take_token(db, body.token, PURPOSE_RESET_PASSWORD)
    if user is None:
        raise DomainError(status_code=status.HTTP_400_BAD_REQUEST, detail=LINK_INVALID)
    user.password_hash = hash_password(body.password)
    db.commit()
    return DetailRead(detail="la contraseña quedó actualizada")


def _blank(value: str) -> str | None:
    cleaned = value.strip()
    return cleaned or None


def _checked_text(
    errors: dict[str, str],
    field: str,
    value: str,
    *,
    required: bool,
    limit: int,
) -> str | None:
    cleaned = value.strip()
    if required and not cleaned:
        errors[field] = "este campo es obligatorio"
        return None
    if len(cleaned) > limit:
        errors[field] = "es demasiado largo"
        return None
    return cleaned or None


def _read_photo(upload: UploadFile) -> tuple[bytes, str]:
    extension = extension_for(upload.content_type)
    if extension is None:
        raise DomainError(
            status_code=422,
            detail={"photo": "usa una imagen JPG, PNG, GIF o WEBP"},
        )
    raw = upload.file.read(MAX_PHOTO_BYTES + 1)
    content = raw if isinstance(raw, bytes) else bytes(raw)
    if len(content) > MAX_PHOTO_BYTES:
        raise DomainError(status_code=422, detail={"photo": "la imagen debe pesar menos de 2 MB"})
    if not content or not looks_like_image(content, extension):
        raise DomainError(status_code=422, detail={"photo": "el archivo no es una imagen válida"})
    return content, extension


def update_profile(
    db: Session,
    current: User,
    *,
    username: str,
    firstname: str,
    lastname: str,
    gender: str,
    phone: str,
    address: str,
    city: str,
    state: str,
    zip_code: str,
    country: str,
    remove_photo: str,
    photo: UploadFile | None,
) -> UserRead:
    errors: dict[str, str] = {}
    next_username = _checked_text(errors, "username", username, required=True, limit=255)
    next_firstname = _checked_text(errors, "firstname", firstname, required=True, limit=255)
    next_lastname = _checked_text(errors, "lastname", lastname, required=True, limit=255)
    next_gender = gender.strip()
    if next_gender not in {"male", "female"}:
        errors["gender"] = "elige masculino o femenino"
    _checked_text(errors, "phone", phone, required=False, limit=32)
    _checked_text(errors, "address", address, required=False, limit=255)
    _checked_text(errors, "city", city, required=False, limit=255)
    _checked_text(errors, "state", state, required=False, limit=255)
    _checked_text(errors, "zip", zip_code, required=False, limit=32)
    _checked_text(errors, "country", country, required=False, limit=255)
    if errors or next_username is None or next_firstname is None or next_lastname is None:
        raise DomainError(status_code=422, detail=errors)

    gender_value: Literal["male", "female"] = "female" if next_gender == "female" else "male"

    taken = username_taken(db, next_username, current.id)
    if taken is not None:
        raise DomainError(status_code=422, detail={"username": "ese usuario ya está registrado"})

    content: bytes | None = None
    extension = ""
    if photo is not None and photo.filename:
        content, extension = _read_photo(photo)

    previous = current.photo
    current.username = next_username
    current.firstname = next_firstname
    current.lastname = next_lastname
    current.gender = gender_value
    current.phone = _blank(phone)
    current.address = _blank(address)
    current.city = _blank(city)
    current.state = _blank(state)
    current.zip = _blank(zip_code)
    current.country = _blank(country)

    stored: str | None = None
    if content is not None:
        stored = save_user_photo(current.id, content, extension)
        current.photo = stored
    elif remove_photo.strip().lower() in {"1", "true", "on", "yes"}:
        current.photo = None

    try:
        db.commit()
    except IntegrityError as exc:
        db.rollback()
        delete_stored(stored)
        raise DomainError(
            status_code=422,
            detail={"username": "ese usuario ya está registrado"},
        ) from exc
    except Exception:
        db.rollback()
        delete_stored(stored)
        raise

    if previous and previous != current.photo:
        delete_stored(previous)
    db.refresh(current)
    return to_user_read(current)


def open_media(path: str) -> tuple[Path, str]:
    file = resolve_stored(path)
    if file is None or not file.is_file():
        raise DomainError(status_code=status.HTTP_404_NOT_FOUND, detail="archivo no encontrado")
    return file, media_type_for(file)
