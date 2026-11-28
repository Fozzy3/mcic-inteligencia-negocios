import { defineConfig } from "vite";
import { resolve } from "node:path";

// Relative base: the build works at any path (GitHub Pages serves it under /<repo>/).
// Pages: the 5-minute presentation and its script, plus the full 34-frame version and its script.
export default defineConfig({
  base: "./",
  build: {
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        guion: resolve(import.meta.dirname, "guion.html"),
        completa: resolve(import.meta.dirname, "completa.html"),
        guionCompleto: resolve(import.meta.dirname, "guion-completo.html"),
      },
    },
  },
});
