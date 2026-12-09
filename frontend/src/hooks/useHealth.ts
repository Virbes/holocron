import { useQuery } from "@tanstack/react-query";

import { fetchBackendReady, type Ready } from "../api/health";

export function useBackendHealth() {
  return useQuery({
    queryKey: ["health", "backend"],
    queryFn: (): Promise<Ready> => fetchBackendReady(),
    retry: false,
    refetchInterval: 10_000,
  });
}
