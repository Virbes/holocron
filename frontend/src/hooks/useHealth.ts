import { useQuery } from "@tanstack/react-query";

import {
  fetchAuthReady,
  fetchCatalogReady,
  fetchGatewayReady,
  type Ready,
} from "../api/health";

function useReady(name: string, queryFn: () => Promise<Ready>) {
  return useQuery({
    queryKey: ["health", name],
    queryFn,
    retry: false,
    refetchInterval: 10_000,
  });
}

export function useGatewayHealth() {
  return useReady("gateway", fetchGatewayReady);
}

export function useAuthHealth() {
  return useReady("auth", fetchAuthReady);
}

export function useCatalogHealth() {
  return useReady("catalog", fetchCatalogReady);
}
