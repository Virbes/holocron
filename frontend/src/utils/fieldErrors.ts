import { ApiError } from "../api/client";

export type ApiProblem = {
  status: number;
  code: string | null;
  message: string | null;
  fields: Record<string, string>;
};

export function apiProblem(error: unknown): ApiProblem {
  if (!(error instanceof ApiError)) {
    return { status: 0, code: null, message: "Sin respuesta del backend.", fields: {} };
  }

  let code: string | null = null;
  let message: string | null = null;
  const fields: Record<string, string> = {};

  try {
    const parsed = JSON.parse(error.body) as { detail?: unknown };
    const detail = parsed.detail;
    if (typeof detail === "string") {
      message = detail;
    } else if (Array.isArray(detail)) {
      for (const item of detail) {
        if (!item || typeof item !== "object" || !("loc" in item) || !("msg" in item)) continue;
        const loc = (item as { loc: unknown }).loc;
        const msg = (item as { msg: unknown }).msg;
        if (!Array.isArray(loc) || typeof msg !== "string") continue;
        const field = [...loc].reverse().find((part) => typeof part === "string" && part !== "body");
        if (typeof field === "string") fields[field] = msg.replace(/^Value error, /, "");
      }
    } else if (detail && typeof detail === "object") {
      const record = detail as Record<string, unknown>;
      if (typeof record.code === "string") code = record.code;
      if (typeof record.message === "string") message = record.message;
      for (const [key, value] of Object.entries(record)) {
        if (key === "code" || key === "message") continue;
        if (typeof value === "string") fields[key] = value;
      }
    }
  } catch {
    message = error.body || null;
  }

  if (!message && error.status === 401) message = "El correo o la contraseña no son correctos.";
  if (!message && code === "email_not_verified") message = "Confirma tu correo para entrar.";
  if (!message && error.status === 403) message = "La cuenta está inactiva.";
  return { status: error.status, code, message, fields };
}

export function fieldErrors(error: unknown): Record<string, string> {
  return apiProblem(error).fields;
}

export function authMessage(error: unknown): string | null {
  const problem = apiProblem(error);
  if (!(error instanceof ApiError)) return problem.message;
  if (problem.code === "email_not_verified") return problem.message;
  if (problem.status === 422) return null;
  return problem.message;
}
