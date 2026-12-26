import { spawn, spawnSync } from "node:child_process";
import { afterAll, beforeAll, describe, expect, test } from "vitest";

const PORTA = 3100;
const BASE_URL = `http://localhost:${PORTA}`;
const TEMPO_MAXIMO_SUBIDA_MS = 30_000;

let servidor;

async function esperarServidor() {
  const limite = Date.now() + TEMPO_MAXIMO_SUBIDA_MS;
  while (Date.now() < limite) {
    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((r) => setTimeout(r, 250));
    }
  }
  throw new Error("servidor não subiu a tempo");
}

beforeAll(async () => {
  const build = spawnSync("npm", ["run", "build"], { stdio: "inherit" });
  if (build.status !== 0) throw new Error("build falhou");

  // detached: cria um grupo de processos para derrubar npm + next juntos
  servidor = spawn("npx", ["next", "start", "-p", String(PORTA)], {
    stdio: "inherit",
    detached: true,
  });
  await esperarServidor();
});

afterAll(async () => {
  if (!servidor?.pid) return;
  const encerrou = new Promise((r) => servidor.once("exit", r));
  try {
    process.kill(-servidor.pid, "SIGTERM");
  } catch {}
  await encerrou;
});

describe("site em produção", () => {
  test('home retorna 200 e mostra "em construção"', async () => {
    const res = await fetch(BASE_URL);
    expect(res.status).toBe(200);
    expect(await res.text()).toContain("em construção");
  });

  test("rota inexistente retorna 404", async () => {
    const res = await fetch(`${BASE_URL}/essa-rota-nao-existe`);
    expect(res.status).toBe(404);
  });
});
