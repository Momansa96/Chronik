import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    /* Meme alias que tsconfig.json, sans dependance supplementaire. */
    alias: { "@": path.resolve(import.meta.dirname) },
  },
});
