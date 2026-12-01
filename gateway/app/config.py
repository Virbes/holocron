from functools import lru_cache
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

# .env en la raíz del repo. Dentro del contenedor no existe: Compose inyecta el entorno.
_ROOT_ENV = Path(__file__).resolve().parents[2] / ".env"


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=(_ROOT_ENV, ".env"),
        extra="ignore",
    )

    app_name: str = "gateway"
    environment: str = "development"
    auth_service_url: str = "http://ms-auth:8000"
    catalog_service_url: str = "http://ms-catalog:8000"
    cors_origins: str = ""
    proxy_timeout_seconds: float = 30.0

    @property
    def cors_origin_list(self) -> list[str]:
        return [origin.strip() for origin in self.cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
