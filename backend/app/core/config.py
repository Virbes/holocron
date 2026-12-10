from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

# .env en la raíz del repo. Dentro del contenedor manda el entorno del compose.
_ROOT_ENV = Path(__file__).resolve().parents[3] / ".env"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=(_ROOT_ENV, ".env"),
        extra="ignore",
    )

    app_name: str = "Holocron"
    environment: str = "development"
    database_url: str = "postgresql+psycopg://admin:secret@localhost:5432/holocron"
    cors_origins: str = ""

    jwt_secret: str = "holocron-dev-jwt-secret-change-me"
    jwt_expire_minutes: int = 60

    # Enlaces que viajan en los correos. En desarrollo apunta a Vite.
    app_public_url: str = "http://localhost:5173"
    verify_email_expire_hours: int = 24
    reset_password_expire_minutes: int = 60

    mail_mailer: str = "smtp"
    mail_scheme: str = "smtps"
    mail_host: str = ""
    mail_port: int = 465
    mail_username: str = ""
    mail_password: str = ""
    mail_encryption: str = "ssl"
    mail_from_address: str = ""
    mail_from_name: str = "Holocron"
    # Vacío = backend/storage. public/ se publica en /storage; private/ no se monta.
    storage_dir: str = ""

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
