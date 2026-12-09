import { apiGet } from "./client";
import type { components } from "./generated/schema";

export type Ready = components["schemas"]["HealthRead"];

export function fetchBackendReady(): Promise<Ready> {
  return apiGet<Ready>("/health/ready");
}
