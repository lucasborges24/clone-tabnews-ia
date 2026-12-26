import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["tests/setup.js"],
    // todo teste precisa executar ao menos uma asserção
    expect: { requireAssertions: true },
    // build + subida do servidor podem demorar
    testTimeout: 30_000,
    hookTimeout: 180_000,
  },
});
