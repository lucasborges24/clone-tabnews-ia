import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    // build + subida do servidor podem demorar
    testTimeout: 30_000,
    hookTimeout: 180_000,
  },
});
