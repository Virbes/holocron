# Holocron

Plataforma para organizar eventos deportivos. La primera versión persigue carreras: crearlas con su información, inscribir participantes, cobrar y mostrar resultados y posiciones. Tipos de persona, espacios y alcance están en `docs/contexto.md`.

Esa nota orienta. El flujo de cada módulo se define al construirlo. Si el módulo en curso pide otra cosa, manda el módulo.

## Cómo está armado

Monolito modular: un backend, un frontend y fronteras claras. La raíz solo orquesta. Cómo levantarlo está en `README.md`.

| Carpeta | Qué es |
|---|---|
| `backend/` | API FastAPI. Base `holocron`. Infraestructura en `app/core`. Dominios en `app/modules/<dominio>/`. El primero es `auth` |
| `frontend/` | React, TypeScript y Vite. El cliente HTTP vive en `src/api`. Las pantallas heredadas del proyecto Laravel siguen en `src/modules` hasta que su módulo se construya |
| `backend/AGENTS.md` | Capas, fronteras y datos del backend |
| `frontend/AGENTS.md` | Features, cliente HTTP y tipos generados |

El navegador habla con el backend por `/api`: Vite en desarrollo y nginx en producción. No hay gateway. Un dominio nuevo es una carpeta, no un proceso ni otra base.

`vzt/` es material personal y está en `.gitignore`. El contexto compartido vive aquí y en `docs/`.

## Principios

- Cada módulo expone una puerta pública. El resto es interno.
- La API es la fuente de verdad del contrato. El frontend usa los tipos de `make gen-api`.
- Toda ruta pública lleva el prefijo `/api/v1`.
- URLs, hosts, puertos, tokens y credenciales salen de variables de entorno y de `.env.example`. El código de la aplicación no nombra hosts de contenedor.
- No se modifica una migración ya aplicada: se crea otra.
- `make lint` y `make test` tienen que pasar antes de dar el cambio por listo.

## Cómo se trabaja

- Un módulo a la vez. El módulo en curso es el alcance del cambio.
- La maqueta heredada sigue con datos fijos hasta que el módulo que se está construyendo pida conectarla.
- Documentación y textos de interfaz en español.
- `README.md` explica cómo operar el repo. El producto vive en `docs/contexto.md` y en esta guía.
- Reglas persistentes para el agente: `.cursor/rules/`.
