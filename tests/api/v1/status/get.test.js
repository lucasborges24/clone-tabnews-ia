import { describe, expect, test } from "vitest";
import { BASE_URL } from "../../../config.js";

describe("GET /api/v1/status", () => {
  test("retorna 200 com a hora atual e os dados do banco", async () => {
    const antes = Date.now();
    const res = await fetch(`${BASE_URL}/api/v1/status`);
    const corpo = await res.json();

    expect(res.status).toBe(200);

    // hora atual em ISO 8601, gerada na requisição
    const atualizadoEm = new Date(corpo.updated_at);
    expect(atualizadoEm.toISOString()).toBe(corpo.updated_at);
    expect(atualizadoEm.getTime()).toBeGreaterThanOrEqual(antes - 1000);
    expect(atualizadoEm.getTime()).toBeLessThanOrEqual(Date.now() + 1000);

    // dados vindos do postgres de verdade
    const banco = corpo.dependencies.database;
    expect(banco.version).toBe("19.0");
    expect(banco.max_connections).toBeGreaterThan(0);
    expect(banco.opened_connections).toBeGreaterThanOrEqual(1);
    expect(banco.opened_connections).toBeLessThanOrEqual(banco.max_connections);
  });
});
