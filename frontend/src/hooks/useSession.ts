import { useQuery } from "@tanstack/react-query";

import { fetchMe } from "../api/auth";
import { ApiError } from "../api/client";
import { clearToken, getToken } from "../auth/session";

export function useSession() {
  return useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      if (!getToken()) {
        return null;
      }
      try {
        return await fetchMe();
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
          clearToken();
          return null;
        }
        throw error;
      }
    },
    retry: false,
  });
}
