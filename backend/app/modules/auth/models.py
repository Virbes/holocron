from datetime import datetime
from enum import StrEnum

from sqlalchemy import Boolean, DateTime, ForeignKey, Index, String, func
from sqlalchemy.orm import Mapped, mapped_column

from app.core.db import Base
from app.core.storage import public_storage_url


class UserType(StrEnum):
    """Tipo de persona. La columna es texto; el código solo escribe estos valores."""

    SUPERADMIN = "superadmin"
    ORGANIZER = "organizer"
    PARTICIPANT = "participant"


def checked_user_type(value: str) -> UserType:
    try:
        return UserType(value)
    except ValueError as exc:
        raise ValueError("tipo de persona desconocido") from exc


class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(String(255), unique=True)
    firstname: Mapped[str] = mapped_column(String(255))
    lastname: Mapped[str] = mapped_column(String(255))
    email: Mapped[str] = mapped_column(String(255), unique=True)
    password_hash: Mapped[str] = mapped_column(String(255))
    gender: Mapped[str] = mapped_column(String(16))
    # Tipo de persona. No es un rol ni un permiso.
    user_type: Mapped[str] = mapped_column(
        String(255),
        default=UserType.PARTICIPANT,
        server_default=UserType.PARTICIPANT,
    )
    # Ruta dentro de storage/public, por ejemplo "users/12-abc.jpg".
    photo: Mapped[str | None] = mapped_column(String(255))
    phone: Mapped[str | None] = mapped_column(String(32))
    address: Mapped[str | None] = mapped_column(String(255))
    city: Mapped[str | None] = mapped_column(String(255))
    state: Mapped[str | None] = mapped_column(String(255))
    zip: Mapped[str | None] = mapped_column(String(32))
    country: Mapped[str | None] = mapped_column(String(255))
    accept_terms: Mapped[bool] = mapped_column(Boolean, default=False)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)
    email_verified_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
    )

    @property
    def photo_url(self) -> str | None:
        return public_storage_url(self.photo)


class AuthToken(Base):
    """Enlace de un solo uso: confirmar correo o restablecer contraseña."""

    __tablename__ = "auth_tokens"
    __table_args__ = (Index("ix_auth_tokens_user_purpose", "user_id", "purpose"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"))
    purpose: Mapped[str] = mapped_column(String(32))
    token_hash: Mapped[str] = mapped_column(String(64), unique=True)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
    )
