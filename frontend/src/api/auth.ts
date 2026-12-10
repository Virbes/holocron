import { apiForm, apiGet, apiPost } from "./client";
import type { components } from "./generated/schema";

type Schemas = components["schemas"];

export type User = Schemas["UserRead"];
export type UserType = Schemas["UserType"];

/** Coincide con el enum `UserType` del backend. Si falta un valor, TypeScript no compila. */
export const userTypes = {
  superadmin: "superadmin",
  organizer: "organizer",
  participant: "participant",
} as const satisfies Record<UserType, UserType>;
export type Token = Schemas["TokenRead"];
export type RegisterInput = Schemas["RegisterIn"];
export type Gender = RegisterInput["gender"];
export type Detail = Schemas["DetailRead"];
export type ResetPasswordInput = Schemas["ResetPasswordIn"];

export function registerAccount(input: RegisterInput): Promise<User> {
  return apiPost<User>("/auth/register", input);
}

export function loginAccount(email: string, password: string): Promise<Token> {
  return apiPost<Token>("/auth/login", { email, password });
}

export function fetchMe(): Promise<User> {
  return apiGet<User>("/auth/me");
}

export function updateProfile(body: FormData): Promise<User> {
  return apiForm<User>("/auth/me", "PATCH", body);
}

const verifyRequests = new Map<string, Promise<Detail>>();

export function verifyEmail(token: string): Promise<Detail> {
  // React monta el efecto dos veces en desarrollo. El enlace es de un solo uso.
  const existing = verifyRequests.get(token);
  if (existing) return existing;
  const request = apiPost<Detail>("/auth/verify-email", { token });
  verifyRequests.set(token, request);
  return request;
}

export function resendVerification(email: string): Promise<Detail> {
  return apiPost<Detail>("/auth/resend-verification", { email });
}

export function forgotPassword(email: string): Promise<Detail> {
  return apiPost<Detail>("/auth/forgot-password", { email });
}

export function resetPassword(input: ResetPasswordInput): Promise<Detail> {
  return apiPost<Detail>("/auth/reset-password", input);
}
