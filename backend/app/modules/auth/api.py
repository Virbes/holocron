from typing import Annotated

from fastapi import APIRouter, File, Form, UploadFile, status
from fastapi.responses import FileResponse

from app.core.deps import DBSession
from app.modules.auth.schemas import (
    DetailRead,
    EmailIn,
    LoginIn,
    RegisterIn,
    ResetPasswordIn,
    TokenIn,
    TokenRead,
    UserRead,
)
from app.modules.auth.service import (
    CurrentUser,
    confirm_email,
    login_user,
    open_media,
    register_user,
    request_password_reset,
    resend_verification_email,
    reset_user_password,
    to_user_read,
    update_profile,
)

router = APIRouter(tags=["auth"])


@router.post("/register", response_model=UserRead, status_code=status.HTTP_201_CREATED)
def register(body: RegisterIn, db: DBSession) -> UserRead:
    return register_user(db, body)


@router.post("/login", response_model=TokenRead)
def login(body: LoginIn, db: DBSession) -> TokenRead:
    return login_user(db, body)


@router.get("/me", response_model=UserRead)
def me(current: CurrentUser) -> UserRead:
    return to_user_read(current)


@router.patch("/me", response_model=UserRead)
def update_me(
    current: CurrentUser,
    db: DBSession,
    username: Annotated[str, Form()],
    firstname: Annotated[str, Form()],
    lastname: Annotated[str, Form()],
    gender: Annotated[str, Form()],
    phone: Annotated[str, Form()] = "",
    address: Annotated[str, Form()] = "",
    city: Annotated[str, Form()] = "",
    state: Annotated[str, Form()] = "",
    zip: Annotated[str, Form()] = "",
    country: Annotated[str, Form()] = "",
    remove_photo: Annotated[str, Form()] = "false",
    photo: Annotated[UploadFile | None, File()] = None,
) -> UserRead:
    return update_profile(
        db,
        current,
        username=username,
        firstname=firstname,
        lastname=lastname,
        gender=gender,
        phone=phone,
        address=address,
        city=city,
        state=state,
        zip_code=zip,
        country=country,
        remove_photo=remove_photo,
        photo=photo,
    )


@router.post("/verify-email", response_model=DetailRead)
def verify_email(body: TokenIn, db: DBSession) -> DetailRead:
    return confirm_email(db, body.token)


@router.post("/resend-verification", response_model=DetailRead)
def resend_verification(body: EmailIn, db: DBSession) -> DetailRead:
    return resend_verification_email(db, body.email)


@router.post("/forgot-password", response_model=DetailRead)
def forgot_password(body: EmailIn, db: DBSession) -> DetailRead:
    return request_password_reset(db, body.email)


@router.post("/reset-password", response_model=DetailRead)
def reset_password(body: ResetPasswordIn, db: DBSession) -> DetailRead:
    return reset_user_password(db, body)


@router.get("/media/{path:path}")
def media(path: str) -> FileResponse:
    """La foto de perfil es pública: la etiqueta img no manda el token."""
    file, media_type = open_media(path)
    return FileResponse(file, media_type=media_type)
