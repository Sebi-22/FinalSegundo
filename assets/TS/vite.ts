import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        galeria: resolve(import.meta.dirname, "index.html"),
        laboratorio: resolve(import.meta.dirname, "laboratorio.html"),
        admin: resolve(import.meta.dirname, "admin.html"),
      },
    },
  },
});