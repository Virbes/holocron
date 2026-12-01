import { ApiError } from "../api/client";

export function fieldErrors(error: unknown): Record<string, string> {
  if (!(error instanceof ApiError)) {
    return {};
  }
  try {
    const parsed = JSON.parse(error.body) as { detail?: unknown };
    if (parsed.detail && typeof parsed.detail === "object" && !Array.isArray(parsed.detail)) {
      return Object.fromEntries(
        Object.entries(parsed.detail).filter((entry): entry is [string, string] => {
          return typeof entry[1] === "string";
        }),
      );
    }
  } catch {
    return {};
  }
  return {};
}

export function authMessage(error: unknown): string | null {
  if (!(error instanceof ApiError)) {
    return "Sin respuesta del gateway.";
  }
  if (error.status === 401) {
    return "El correo o la contraseña no son correctos.";
  }
  if (error.status === 403) {
    return "La cuenta está inactiva.";
  }
  return null;
}
