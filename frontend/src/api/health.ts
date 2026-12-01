import { apiGet } from "./client";

export type Ready = {
  status: string;
  environment: string;
  database?: string;
};

export function fetchGatewayReady(): Promise<Ready> {
  return apiGet<Ready>("/health/ready");
}

export function fetchAuthReady(): Promise<Ready> {
  return apiGet<Ready>("/auth/health/ready");
}

export function fetchCatalogReady(): Promise<Ready> {
  return apiGet<Ready>("/catalog/health/ready");
}
