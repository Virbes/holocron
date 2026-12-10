import os
from pathlib import Path

from starlette.staticfiles import StaticFiles

from app.core.config import get_settings


def storage_root() -> Path:
    """Raíz de archivos. En desarrollo es `backend/storage` del repo."""
    configured = get_settings().storage_dir.strip()
    root = Path(configured) if configured else Path(__file__).resolve().parents[2] / "storage"
    root.mkdir(parents=True, exist_ok=True)
    return root


def public_dir() -> Path:
    """Archivos que el navegador puede pedir. Se monta en `/storage`."""
    path = storage_root() / "public"
    path.mkdir(parents=True, exist_ok=True)
    return path


def private_dir() -> Path:
    """Archivos que solo lee el proceso. No hay montaje ni ruta HTTP."""
    path = storage_root() / "private"
    path.mkdir(parents=True, exist_ok=True)
    return path


def ensure_storage() -> None:
    public_dir()
    private_dir()


def public_storage_url(path: str | None) -> str | None:
    """La columna guarda la ruta dentro del disco público (`users/ada.png`)."""
    if path is None:
        return None
    cleaned = path.strip()
    if not cleaned:
        return None
    if cleaned.startswith(("http://", "https://")):
        return cleaned
    return f"/storage/{cleaned.lstrip('/')}"


class PublicFiles(StaticFiles):
    """Sirve `storage/public`. El directorio se lee en cada petición para los tests."""

    def __init__(self) -> None:
        super().__init__(directory=public_dir(), html=False)

    def lookup_path(self, path: str) -> tuple[str, os.stat_result | None]:
        directory = os.fspath(public_dir())
        self.directory = directory
        self.all_directories = [directory]
        return super().lookup_path(path)
