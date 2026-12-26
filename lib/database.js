import { Pool } from "pg";

// reaproveita o pool entre requisições (e entre recarregamentos do dev server)
const globalForPool = globalThis;
const pool = (globalForPool.pgPool ??= new Pool({
  connectionString: process.env.DATABASE_URL,
  max: 5,
}));

export async function query(text, params) {
  return pool.query(text, params);
}
