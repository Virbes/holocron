import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, test, vi } from "vitest";

import { StatusPage } from "./StatusPage";

afterEach(() => {
  vi.unstubAllGlobals();
});

function renderPage() {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={client}>
      <StatusPage />
    </QueryClientProvider>,
  );
}

describe("StatusPage", () => {
  test("muestra el estado que devuelve el gateway", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockImplementation(async (url: string) => {
        const database = url.includes("/health/ready") && !url.endsWith("/api/v1/health/ready");
        return {
          ok: true,
          status: 200,
          json: async () => ({
            status: "ok",
            environment: "development",
            ...(database ? { database: "up" } : {}),
          }),
          text: async () => "",
        };
      }),
    );

    renderPage();

    expect(await screen.findByRole("heading", { name: "Gateway" })).toBeInTheDocument();
    expect(await screen.findAllByText("ok")).toHaveLength(3);
    expect(screen.getAllByText("development · base up")).toHaveLength(2);
    expect(screen.getByText("development")).toBeInTheDocument();
  });
});
