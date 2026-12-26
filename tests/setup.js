import { spawn, spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { BASE_URL, PORTA } from "./config.js";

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

// sobe o servidor de produção uma única vez para todos os testes e2e
export async function setup() {
  // localmente as credenciais vêm do .env.development; no CI, do ambiente
  // (variáveis já definidas no ambiente têm prioridade)
  if (existsSync(".env.development")) process.loadEnvFile(".env.development");

  const build = spawnSync("npm", ["run", "build"], { stdio: "inherit" });
  if (build.status !== 0) throw new Error("build falhou");

  // detached: cria um grupo de processos para derrubar npm + next juntos
  servidor = spawn("npx", ["next", "start", "-p", String(PORTA)], {
    stdio: "inherit",
    detached: true,
  });
  await esperarServidor();
}

export async function teardown() {
  if (!servidor?.pid) return;
  const encerrou = new Promise((r) => servidor.once("exit", r));
  try {
    process.kill(-servidor.pid, "SIGTERM");
  } catch {
    // o grupo de processos já pode ter encerrado
  }
  await encerrou;
}
