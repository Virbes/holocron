"""Consultas de las tablas de auth. Privado del módulo."""

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.modules.auth.models import User


def get_user(db: Session, user_id: int) -> User | None:
    return db.get(User, user_id)


def find_by_email(db: Session, email: str) -> User | None:
    return db.scalar(select(User).where(User.email == email.lower()))


def find_by_username(db: Session, username: str) -> User | None:
    return db.scalar(select(User).where(User.username == username))


def find_by_email_or_username(db: Session, email: str, username: str) -> list[User]:
    rows = db.scalars(select(User).where((User.email == email) | (User.username == username))).all()
    return list(rows)


def username_taken(db: Session, username: str, except_user_id: int) -> User | None:
    return db.scalar(select(User).where(User.username == username, User.id != except_user_id))
