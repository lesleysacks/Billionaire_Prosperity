import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Client bundle only; HTML pages are written by scripts/prerender.mjs.
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    outDir: "dist",
    assetsDir: "static",
    manifest: true,
    rollupOptions: { input: "src/client.jsx" },
  },
});
