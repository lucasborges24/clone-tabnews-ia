import { describe, expect, test } from "vitest";
import { BASE_URL } from "./config.js";

describe("GET /", () => {
  test('retorna 200 e mostra "em construção"', async () => {
    const res = await fetch(BASE_URL);
    expect(res.status).toBe(200);
    expect(await res.text()).toContain("em construção");
  });

  test("rota inexistente retorna 404", async () => {
    const res = await fetch(`${BASE_URL}/essa-rota-nao-existe`);
    expect(res.status).toBe(404);
  });
});
