from typing import Annotated, Literal

from fastapi import APIRouter, Depends, Header, HTTPException, status
from sqlalchemy import select

from app.api.deps import DBSession
from app.models.user import User
from app.schemas.auth import LoginIn, RegisterIn, TokenRead, UserRead
from app.security import create_access_token, hash_password, read_user_id, verify_password

router = APIRouter(tags=["auth"])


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
    )


def get_current_user(
    db: DBSession,
    authorization: Annotated[str | None, Header()] = None,
) -> User:
    if authorization is None or not authorization.lower().startswith("bearer "):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="falta el token")
    user_id = read_user_id(authorization.split(" ", 1)[1].strip())
    user = db.get(User, user_id) if user_id is not None else None
    if user is None or not user.is_active:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="token inválido")
    return user


CurrentUser = Annotated[User, Depends(get_current_user)]


@router.post("/register", response_model=UserRead, status_code=status.HTTP_201_CREATED)
def register(body: RegisterIn, db: DBSession) -> UserRead:
    email = body.email.lower()
    taken = db.scalars(
        select(User).where((User.email == email) | (User.username == body.username))
    ).all()
    errors: dict[str, str] = {}
    if any(user.email == email for user in taken):
        errors["email"] = "ese correo ya está registrado"
    if any(user.username == body.username for user in taken):
        errors["username"] = "ese usuario ya está registrado"
    if errors:
        raise HTTPException(status_code=422, detail=errors)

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
    db.commit()
    db.refresh(user)
    return to_user_read(user)


@router.post("/login", response_model=TokenRead)
def login(body: LoginIn, db: DBSession) -> TokenRead:
    user = db.scalar(select(User).where(User.email == body.email.lower()))
    if user is None or not verify_password(body.password, user.password_hash):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="credenciales incorrectas",
        )
    if not user.is_active:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="cuenta inactiva")
    return TokenRead(access_token=create_access_token(user.id), user=to_user_read(user))


@router.get("/me", response_model=UserRead)
def me(current: CurrentUser) -> UserRead:
    return to_user_read(current)
