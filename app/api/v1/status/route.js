import { query } from "../../../../lib/database.js";

// depende do banco e da hora atual: nunca pode ser pré-renderizada no build
export const dynamic = "force-dynamic";

export async function GET() {
  const updatedAt = new Date().toISOString();

  const [versao, maximo, abertas] = await Promise.all([
    query("SHOW server_version;"),
    query("SHOW max_connections;"),
    query(
      "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = current_database();",
    ),
  ]);

  return Response.json(
    {
      updated_at: updatedAt,
      dependencies: {
        database: {
          // "19.0 (Debian 19.0-2.pgdg13+1)" -> "19.0"
          version: versao.rows[0].server_version.split(" ")[0],
          max_connections: Number(maximo.rows[0].max_connections),
          opened_connections: abertas.rows[0].total,
        },
      },
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
