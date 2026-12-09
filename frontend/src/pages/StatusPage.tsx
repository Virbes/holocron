import { useQueryClient } from "@tanstack/react-query";

import type { Ready } from "../api/health";
import { useBackendHealth } from "../hooks/useHealth";
import { errorMessage } from "../utils/errorMessage";

type HealthQuery = ReturnType<typeof useBackendHealth>;

export function StatusPage() {
  const queryClient = useQueryClient();
  const backend = useBackendHealth();
  const services: { title: string; path: string; query: HealthQuery }[] = [
    { title: "Backend", path: "/api/v1/health/ready", query: backend },
  ];

  return (
    <>
      <header className="top">
        <div>
          <p className="eyebrow">red interna</p>
          <h1>Estado</h1>
        </div>
        <button
          type="button"
          onClick={() => void queryClient.invalidateQueries({ queryKey: ["health"] })}
        >
          Volver a comprobar
        </button>
      </header>
      <ul className="cards">
        {services.map((service) => (
          <ServiceCard
            key={service.path}
            title={service.title}
            path={service.path}
            query={service.query}
          />
        ))}
      </ul>
    </>
  );
}

function ServiceCard({ title, path, query }: { title: string; path: string; query: HealthQuery }) {
  return (
    <li className="card" data-state={cardState(query)}>
      <div className="card-head">
        <h2>{title}</h2>
        <span>{labelFor(query)}</span>
      </div>
      <p className="path">{path}</p>
      <p className="detail">{detailFor(query)}</p>
    </li>
  );
}

function cardState(query: HealthQuery): "loading" | "ok" | "down" {
  if (query.isPending) {
    return "loading";
  }
  if (query.isError) {
    return "down";
  }
  return query.data.status === "ok" ? "ok" : "down";
}

function labelFor(query: HealthQuery): string {
  const state = cardState(query);
  if (state === "loading") {
    return "comprobando";
  }
  if (state === "down") {
    return "caído";
  }
  return "ok";
}

function detailFor(query: HealthQuery): string {
  if (query.isPending) {
    return "Esperando al backend.";
  }
  if (query.isError) {
    return errorMessage(query.error);
  }
  return describe(query.data);
}

function describe(ready: Ready): string {
  const database = ready.database ? ` · base ${ready.database}` : "";
  return `${ready.environment}${database}`;
}
