import { NextResponse } from "next/server";
import { z } from "zod";
import { hasDatabase, query } from "@/lib/db";

const agentEvent = z.object({
  eventId: z.string().min(8).max(160),
  sessionId: z.string().min(3).max(160),
  type: z.enum(["session.started", "session.progress", "interaction.requested", "session.completed"]),
  occurredAt: z.string().datetime(),
  payload: z.record(z.string(), z.unknown()),
});

export async function POST(request: Request) {
  const expected = process.env.PINGSYNC_DEVICE_API_SECRET;
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  if (!expected || token !== expected) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const parsed = agentEvent.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid event", issues: parsed.error.issues }, { status: 400 });
  if (!hasDatabase()) return NextResponse.json({ accepted: true, mode: "demo", eventId: parsed.data.eventId }, { status: 202 });
  await query(`insert into agent_events (provider_event_id, session_external_id, event_type, payload, occurred_at)
    values ($1,$2,$3,$4::jsonb,$5) on conflict (provider_event_id) do nothing`,
    [parsed.data.eventId, parsed.data.sessionId, parsed.data.type, JSON.stringify(parsed.data.payload), parsed.data.occurredAt]);
  return NextResponse.json({ accepted: true, eventId: parsed.data.eventId }, { status: 202 });
}
