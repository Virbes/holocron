from typing import Literal

from pydantic import BaseModel, EmailStr, Field, model_validator


class RegisterIn(BaseModel):
    username: str = Field(min_length=1, max_length=255)
    firstname: str = Field(min_length=1, max_length=255)
    lastname: str = Field(min_length=1, max_length=255)
    email: EmailStr
    gender: Literal["male", "female"]
    password: str = Field(min_length=8, max_length=72)
    password_confirmation: str
    accept_terms: bool

    @model_validator(mode="after")
    def check_password_and_terms(self) -> "RegisterIn":
        if self.password != self.password_confirmation:
            raise ValueError("la confirmación no coincide con la contraseña")
        if not self.accept_terms:
            raise ValueError("hay que aceptar los términos")
        return self


class LoginIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=72)


class UserRead(BaseModel):
    id: int
    username: str
    firstname: str
    lastname: str
    email: EmailStr
    gender: Literal["male", "female"]
    email_verified: bool


class TokenRead(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserRead
