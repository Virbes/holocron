import { afterEach, describe, expect, test, vi } from "vitest";

import { ApiError, apiGet, apiRequest } from "./client";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("api client", () => {
  test("prefija /api/v1 y devuelve el JSON", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ status: "ok", environment: "test" }),
      text: async () => "",
    });
    vi.stubGlobal("fetch", fetchMock);

    const body = await apiGet<{ status: string }>("/health/ready");

    expect(body.status).toBe("ok");
    expect(fetchMock).toHaveBeenCalledWith(
      "/api/v1/health/ready",
      expect.objectContaining({ method: "GET" }),
    );
  });

  test("lanza ApiError con el status del backend", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 502,
        text: async () => "upstream unavailable",
      }),
    );

    await expect(apiRequest("/health/ready")).rejects.toMatchObject({
      name: "ApiError",
      status: 502,
    });
    await expect(apiGet("/health/ready")).rejects.toBeInstanceOf(ApiError);
  });
});
