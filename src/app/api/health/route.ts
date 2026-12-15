import { NextResponse } from "next/server";
import { hasDatabase, query } from "@/lib/db";

export async function GET() {
  if (!hasDatabase()) return NextResponse.json({ ok: true, mode: "demo", database: "not configured" });
  try {
    await query("select 1");
    return NextResponse.json({ ok: true, mode: "connected", database: "reachable" });
  } catch {
    return NextResponse.json({ ok: false, mode: "connected", database: "unreachable" }, { status: 503 });
  }
}
