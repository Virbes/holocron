# Backend

Un proceso FastAPI, una base `holocron`, un Alembic. La infraestructura compartida está en `app/core` (configuración, sesión, errores de dominio, bus de eventos en memoria). `core` no importa `modules`.

## Capas de un módulo

Dentro de `app/modules/<modulo>/`:

- `api.py` solo traduce HTTP: valida entrada, llama al servicio y devuelve un schema. Sin reglas de negocio y sin consultas.
- `service.py` es la lógica y la puerta pública. Otros módulos importan esto y los schemas, nada más.
- `repository.py` y `models.py` son privados. Ahí viven las tablas del módulo.
- `schemas.py` son los DTO que cruzan la frontera.

## Fronteras

- Un módulo no importa `models`, `repository` ni `api` de otro.
- No hay JOIN ni relación ORM hacia tablas de otro módulo. Se referencia por id.
- Entre módulos viajan schemas, no instancias del ORM.
- `import-linter` (`uv run lint-imports`) hace fallar el lint si se rompe esto.

## Comunicación

- Si el llamador no necesita la respuesta (correo, aviso, auditoría), publica un evento en `app/core/events.py` en lugar de llamar al otro módulo.
- El evento se nombra en pasado y lleva identificadores. El bus de hoy es en memoria.
- Un cliente HTTP hacia un tercero declara timeout y trata el fallo. La lógica depende de esa interfaz, no del cliente concreto.
- Los endpoints declaran `response_model`. Un error de dominio es `DomainError`; `app/main.py` lo traduce a HTTP.
- La configuración se lee solo en `app/core/config.py`, con `pydantic-settings`.
- Otro módulo pide a la persona autenticada por el servicio de auth, no leyendo la tabla `users`.

## Datos

- El esquema cambia solo con una migración nueva. No se edita una revisión ya aplicada.
- Cada módulo es dueño de sus tablas.

## Datos de desarrollo

La siembra local y las factories están en `docs/seed.md`. Un módulo nuevo agrega `factories.py` junto a su modelo y, si necesita filas fijas en local, un `seed.py` registrado en `app/seed/registry.py`. El volumen inventado va en otra clase de ese seeder, no en las cuentas fijas. La aplicación no importa `app.seed`.

## Archivos

`backend/storage/public` se monta en `/storage`. `backend/storage/private` no se monta y no tiene ruta. Un archivo nuevo es público. Uno privado solo cuando el módulo lo pida de forma explícita.
