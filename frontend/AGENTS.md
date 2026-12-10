# Frontend

React, TypeScript y Vite. Las pantallas heredadas del proyecto Laravel viven en `src/modules`, `src/layouts` y `src/components` y conservan sus estilos. Una feature nueva, conectada al backend, se arma en `src/features/<feature>/`.

## Estructura de una feature

- `api.ts` llama al cliente compartido.
- `hooks/` guarda la lógica y las consultas.
- `components/` pinta. No llama a la API.
- `index.ts` es la única puerta. Otra feature importa desde ahí, no desde un archivo interno.
- `src/shared` es UI y utilidades sin negocio. No importa features.

## Contrato con el backend

- El único `fetch` está en `src/api/client.ts`. El resto usa `apiGet`, `apiPost` o `apiForm`.
- Los tipos de la API salen de `make gen-api` y quedan en `src/api/generated/schema.ts`. No se duplican a mano.
- Los datos del servidor van con TanStack Query.
- El navegador llama a `/api/v1/...`. Vite y nginx reenvían ese prefijo. Los archivos de `storage/public` se piden en `/storage/...`, también por el mismo origen. El código del cliente no nombra el host del contenedor.
- Solo entran al bundle variables `VITE_`. Ningún secreto.
