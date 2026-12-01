import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { App } from "./App";
import { initializeTheme } from "./hooks/use-appearance";
import "../css/app.css";
import "../css/reconfig.css";
import "../css/scss/App.scss";
import "./index.css";

initializeTheme();

const queryClient = new QueryClient();
const root = document.getElementById("root");
if (!root) throw new Error("falta #root");

createRoot(root).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
