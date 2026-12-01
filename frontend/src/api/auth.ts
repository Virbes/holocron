import { apiGet, apiPost } from "./client";

export type Gender = "male" | "female";

export type User = {
  id: number;
  username: string;
  firstname: string;
  lastname: string;
  email: string;
  gender: Gender;
  email_verified: boolean;
};

export type Token = {
  access_token: string;
  token_type: string;
  user: User;
};

export type RegisterInput = {
  username: string;
  firstname: string;
  lastname: string;
  email: string;
  gender: Gender;
  password: string;
  password_confirmation: string;
  accept_terms: boolean;
};

export function registerAccount(input: RegisterInput): Promise<User> {
  return apiPost<User>("/auth/register", input);
}

export function loginAccount(email: string, password: string): Promise<Token> {
  return apiPost<Token>("/auth/login", { email, password });
}

export function fetchMe(): Promise<User> {
  return apiGet<User>("/auth/me");
}
