import "server-only";
import { Pool, type QueryResultRow } from "pg";

let pool: Pool | null = null;

export function hasDatabase() {
  return Boolean(process.env.SUPABASE_DB_URL || process.env.DATABASE_URL);
}

function getPool() {
  if (pool) return pool;
  const connectionString = process.env.SUPABASE_DB_URL || process.env.DATABASE_URL;
  if (!connectionString) throw new Error("SUPABASE_DB_URL is not configured");
  pool = new Pool({ connectionString, max: 10, ssl: connectionString.includes("localhost") ? false : { rejectUnauthorized: false } });
  return pool;
}

export async function query<T extends QueryResultRow>(text: string, values: unknown[] = []) {
  return getPool().query<T>(text, values);
}
