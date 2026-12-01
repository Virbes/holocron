# Holocron

Plataforma para organizar eventos deportivos. La primera versión persigue carreras: crearlas con su información, inscribir participantes, cobrar y mostrar resultados y posiciones. Roles, espacios y alcance están en `docs/contexto.md`.

Esa nota orienta. El flujo de cada módulo se define al construirlo. Si el módulo en curso pide otra cosa, manda el módulo.

## Cómo está armado

Monorepo. Cada carpeta es un proyecto aislado, con su Dockerfile y sus dependencias. La raíz solo orquesta. Cómo levantarlo, los puertos y los comandos están en `README.md`.

| Carpeta | Qué es |
|---|---|
| `gateway/` | Única puerta HTTP pública de la API. Publica `/api/v1/auth/...` hacia ms-auth y `/api/v1/catalog/...` hacia ms-catalog |
| `ms-auth/` | Identidad. Base `db_auth`. Hoy: registro, login y usuario actual |
| `ms-catalog/` | Catálogo. Base `db_catalog`. Aún sin dominio de eventos |
| `frontend/` | React, TypeScript y Vite. Las pantallas heredadas del proyecto Laravel son maqueta con datos fijos |
| `docker/` | Init de Postgres: `db_auth` y `db_catalog` en un solo servidor |

Un servicio no importa código de otro. El navegador habla con el gateway por `/api`: Vite en desarrollo y nginx en producción. Postgres, ms-auth y ms-catalog no se publican en el host. Hay un compose de desarrollo y otro de producción; no se levantan a la vez.

`vzt/` es material personal y está en `.gitignore`. El contexto compartido vive aquí y en `docs/`.

## Cómo se trabaja

- Un módulo a la vez. El módulo en curso es el alcance del cambio.
- La maqueta del frontend sigue con datos fijos hasta que el módulo que se está construyendo pida conectarla.
- Documentación y textos de interfaz en español.
- `README.md` explica cómo operar el repo. El producto vive en `docs/contexto.md` y en esta guía.
- Reglas persistentes para el agente: `.cursor/rules/`.
