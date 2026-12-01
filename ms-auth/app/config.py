from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

# .env en la raíz del repo. Dentro del contenedor manda DATABASE_URL del compose.
_ROOT_ENV = Path(__file__).resolve().parents[2] / ".env"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=(_ROOT_ENV, ".env"),
        extra="ignore",
    )

    app_name: str = "ms-auth"
    environment: str = "development"
    database_url: str = "postgresql+psycopg://admin:secret@localhost:5432/db_auth"
    jwt_secret: str = "holocron-dev-jwt-secret-change-me"
    jwt_expire_minutes: int = 60


@lru_cache
def get_settings() -> Settings:
    return Settings()
