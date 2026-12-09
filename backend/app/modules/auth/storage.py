import secrets
from pathlib import Path

from app.core.config import get_settings

_IMAGE_TYPES = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/gif": "gif",
    "image/webp": "webp",
}
_MEDIA_TYPES = {f".{extension}": content_type for content_type, extension in _IMAGE_TYPES.items()}
MAX_PHOTO_BYTES = 2 * 1024 * 1024


def storage_root() -> Path:
    """Carpeta de archivos de auth. En desarrollo es `backend/storage` del repo."""
    configured = get_settings().storage_dir.strip()
    root = Path(configured) if configured else Path(__file__).resolve().parents[3] / "storage"
    root.mkdir(parents=True, exist_ok=True)
    return root


def public_storage_url(path: str | None) -> str | None:
    """La columna guarda la ruta (`users/ada.png`). La respuesta arma la URL pública."""
    if path is None:
        return None
    cleaned = path.strip()
    if not cleaned:
        return None
    if cleaned.startswith(("http://", "https://")):
        return cleaned
    return f"/api/v1/auth/media/{cleaned.lstrip('/')}"


def media_type_for(path: Path) -> str:
    return _MEDIA_TYPES.get(path.suffix.lower(), "application/octet-stream")


def extension_for(content_type: str | None) -> str | None:
    if content_type is None:
        return None
    return _IMAGE_TYPES.get(content_type.split(";", 1)[0].strip().lower())


def looks_like_image(content: bytes, extension: str) -> bool:
    if extension == "jpg":
        return content.startswith(b"\xff\xd8\xff")
    if extension == "png":
        return content.startswith(b"\x89PNG\r\n\x1a\n")
    if extension == "gif":
        return content.startswith((b"GIF87a", b"GIF89a"))
    if extension == "webp":
        return len(content) >= 12 and content.startswith(b"RIFF") and content[8:12] == b"WEBP"
    return False


def save_user_photo(user_id: int, content: bytes, extension: str) -> str:
    relative = f"users/{user_id}-{secrets.token_hex(8)}.{extension}"
    destination = storage_root() / relative
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_bytes(content)
    return relative


def resolve_stored(relative: str | None) -> Path | None:
    if relative is None:
        return None
    cleaned = relative.strip()
    if not cleaned or cleaned.startswith(("/", "\\")) or ".." in Path(cleaned).parts:
        return None
    root = storage_root().resolve()
    candidate = (root / cleaned).resolve()
    if not candidate.is_relative_to(root):
        return None
    return candidate


def delete_stored(relative: str | None) -> None:
    path = resolve_stored(relative)
    if path is not None and path.is_file():
        path.unlink()
