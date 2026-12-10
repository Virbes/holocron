import secrets
from pathlib import Path

from app.core.storage import public_dir

_IMAGE_TYPES = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/gif": "gif",
    "image/webp": "webp",
}
MAX_PHOTO_BYTES = 2 * 1024 * 1024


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
    """La foto de perfil es pública. Devuelve la ruta dentro de `storage/public`."""
    relative = f"users/{user_id}-{secrets.token_hex(8)}.{extension}"
    destination = public_dir() / relative
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_bytes(content)
    return relative


def resolve_public(relative: str | None) -> Path | None:
    if relative is None:
        return None
    cleaned = relative.strip()
    if not cleaned or cleaned.startswith(("/", "\\")) or ".." in Path(cleaned).parts:
        return None
    root = public_dir().resolve()
    candidate = (root / cleaned).resolve()
    if not candidate.is_relative_to(root):
        return None
    return candidate


def delete_stored(relative: str | None) -> None:
    path = resolve_public(relative)
    if path is not None and path.is_file():
        path.unlink()
