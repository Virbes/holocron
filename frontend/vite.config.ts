import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const root = path.dirname(fileURLToPath(import.meta.url));

// Dentro de Compose: BACKEND_URL=http://backend:8000. En el host, el backend publicado.
const backendUrl = process.env.BACKEND_URL ?? "http://127.0.0.1:8000";
const hmrClientPort = process.env.VITE_HMR_CLIENT_PORT;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: /^@\/\.\.\/css$/, replacement: path.resolve(root, "css/index.ts") },
      { find: /^@\//, replacement: `${path.resolve(root, "src")}/` },
    ],
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    watch: { usePolling: process.env.VITE_USE_POLLING === "true" },
    hmr: hmrClientPort ? { clientPort: Number(hmrClientPort) } : undefined,
    proxy: {
      // El navegador llama a Vite. /api y /storage salen hacia el backend.
      "/api": { target: backendUrl, changeOrigin: true },
      "/storage": { target: backendUrl, changeOrigin: true },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
  },
});
