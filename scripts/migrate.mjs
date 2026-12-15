import fs from "node:fs/promises";
import path from "node:path";
import pg from "pg";

const connectionString = process.env.SUPABASE_DB_URL || process.env.DATABASE_URL;
if (!connectionString) throw new Error("Set SUPABASE_DB_URL or DATABASE_URL before running migrations.");
const client = new pg.Client({ connectionString, ssl: connectionString.includes("localhost") ? false : { rejectUnauthorized: false } });
await client.connect();
try {
  await client.query(`create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())`);
  const directory = path.join(process.cwd(), "db", "migrations");
  for (const name of (await fs.readdir(directory)).filter((file) => file.endsWith(".sql")).sort()) {
    const applied = await client.query("select 1 from schema_migrations where name=$1", [name]);
    if (applied.rowCount) continue;
    const sql = await fs.readFile(path.join(directory, name), "utf8");
    await client.query("begin");
    try { await client.query(sql); await client.query("insert into schema_migrations(name) values($1)", [name]); await client.query("commit"); console.log(`Applied ${name}`); }
    catch (error) { await client.query("rollback"); throw error; }
  }
} finally { await client.end(); }
