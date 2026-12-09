const STORAGE_KEY = "holocron.access_token";
const PENDING_EMAIL_KEY = "holocron.pending_email";

export function getToken(): string | null {
  return localStorage.getItem(STORAGE_KEY);
}

export function setToken(token: string): void {
  localStorage.setItem(STORAGE_KEY, token);
}

export function clearToken(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function rememberPendingEmail(email: string): void {
  sessionStorage.setItem(PENDING_EMAIL_KEY, email.trim());
}

export function pendingEmail(): string {
  return sessionStorage.getItem(PENDING_EMAIL_KEY) ?? "";
}

export function clearPendingEmail(): void {
  sessionStorage.removeItem(PENDING_EMAIL_KEY);
}
