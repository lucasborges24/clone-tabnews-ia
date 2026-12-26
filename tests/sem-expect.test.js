import { describe, test } from "vitest";
import { BASE_URL } from "./config.js";

describe("GET /", () => {
  test("responde, mas não verifica nada", async () => {
    await fetch(BASE_URL);
  });
});
