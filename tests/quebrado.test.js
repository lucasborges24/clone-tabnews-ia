import { expect, test, vi } from "vitest";

const naoUsada = 1;

test("expect que nunca é executado, com mock", () => {
  const mock = vi.fn();
  mock();

  const executa = process.env.VARIAVEL_QUE_NAO_EXISTE === "1";
  if (executa) {
    expect(true).toBe(true);
  }
});
