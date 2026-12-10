from typing import Literal

from pydantic import BaseModel, EmailStr, Field, ValidationInfo, field_validator, model_validator

from app.core.storage import public_storage_url
from app.modules.auth.models import UserType


class RegisterIn(BaseModel):
    username: str = Field(min_length=1, max_length=255)
    firstname: str = Field(min_length=1, max_length=255)
    lastname: str = Field(min_length=1, max_length=255)
    email: EmailStr
    gender: Literal["male", "female"]
    password: str = Field(min_length=8, max_length=72)
    password_confirmation: str
    accept_terms: bool

    @field_validator("username", "firstname", "lastname", mode="before")
    @classmethod
    def strip_text(cls, value: object) -> object:
        if isinstance(value, str):
            return value.strip()
        return value

    @field_validator("password_confirmation")
    @classmethod
    def passwords_match(cls, value: str, info: ValidationInfo) -> str:
        password = info.data.get("password")
        if isinstance(password, str) and value != password:
            raise ValueError("la confirmación no coincide con la contraseña")
        return value

    @field_validator("accept_terms")
    @classmethod
    def must_accept_terms(cls, value: bool) -> bool:
        if not value:
            raise ValueError("hay que aceptar los términos")
        return value


class LoginIn(BaseModel):
    # El formulario acepta correo o nombre de usuario en este mismo campo.
    email: str = Field(min_length=1, max_length=255)
    password: str = Field(min_length=1, max_length=72)


class UserRead(BaseModel):
    id: int
    username: str
    firstname: str
    lastname: str
    email: EmailStr
    gender: Literal["male", "female"]
    user_type: UserType
    email_verified: bool
    photo: str | None = None
    photo_url: str | None = None
    phone: str | None = None
    address: str | None = None
    city: str | None = None
    state: str | None = None
    zip: str | None = None
    country: str | None = None

    @model_validator(mode="after")
    def append_photo_url(self) -> "UserRead":
        self.photo_url = public_storage_url(self.photo)
        return self


class TokenRead(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserRead


class DetailRead(BaseModel):
    detail: str


class TokenIn(BaseModel):
    token: str = Field(min_length=20, max_length=512)


class EmailIn(BaseModel):
    email: EmailStr


class ResetPasswordIn(BaseModel):
    token: str = Field(min_length=20, max_length=512)
    password: str = Field(min_length=8, max_length=72)
    password_confirmation: str

    @field_validator("password_confirmation")
    @classmethod
    def passwords_match(cls, value: str, info: ValidationInfo) -> str:
        password = info.data.get("password")
        if isinstance(password, str) and value != password:
            raise ValueError("la confirmación no coincide con la contraseña")
        return value
