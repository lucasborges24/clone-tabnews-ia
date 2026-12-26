import { Pool } from "pg";

const MAX_CONEXOES_POOL = 5;
const HOSTS_LOCAIS = ["localhost", "127.0.0.1", "::1"];

// DATABASE_URL (ex.: neon no preview da vercel) tem prioridade sobre as
// credenciais separadas (POSTGRES_*), usadas no docker local
function montarConfig(env) {
  const config = { max: MAX_CONEXOES_POOL };

  if (env.DATABASE_URL) {
    config.connectionString = env.DATABASE_URL;
  } else {
    config.host = env.POSTGRES_HOST;
    config.port = Number(env.POSTGRES_PORT);
    config.user = env.POSTGRES_USER;
    config.password = env.POSTGRES_PASSWORD;
    config.database = env.POSTGRES_DB;
  }

  const host = config.connectionString
    ? new URL(config.connectionString).hostname
    : config.host;

  // POSTGRES_SSL=true/false força; sem ela, só host remoto usa ssl.
  // um `?sslmode=` na própria DATABASE_URL tem precedência sobre isto
  const forcarSsl = env.POSTGRES_SSL;
  const usarSsl = forcarSsl
    ? forcarSsl === "true"
    : !HOSTS_LOCAIS.includes(host);

  if (usarSsl) config.ssl = { rejectUnauthorized: true };

  return config;
}

// reaproveita o pool entre requisições (e entre recarregamentos do dev server)
const globalForPool = globalThis;
const pool = (globalForPool.pgPool ??= new Pool(montarConfig(process.env)));

export async function query(text, params) {
  return pool.query(text, params);
}
