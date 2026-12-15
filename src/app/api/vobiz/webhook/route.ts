import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { hasDatabase, query } from "@/lib/db";

const vobizEvent = z.object({
  id: z.string().min(3), type: z.string().min(3), call_id: z.string().min(3),
  status: z.string().optional(), interaction_id: z.string().optional(), transcript: z.string().optional(),
}).passthrough();

function validSignature(body: string, signature: string | null) {
  const secret = process.env.VOBIZ_WEBHOOK_SECRET;
  if (!secret || !signature) return false;
  const expected = createHmac("sha256", secret).update(body).digest("hex");
  const received = signature.replace(/^sha256=/, "");
  return received.length === expected.length && timingSafeEqual(Buffer.from(received), Buffer.from(expected));
}

export async function POST(request: Request) {
  const body = await request.text();
  if (!validSignature(body, request.headers.get("x-vobiz-signature"))) return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  const parsed = vobizEvent.safeParse(JSON.parse(body));
  if (!parsed.success) return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  if (hasDatabase()) await query(`insert into webhook_events (provider, provider_event_id, event_type, payload)
    values ('vobiz',$1,$2,$3::jsonb) on conflict (provider,provider_event_id) do nothing`,
    [parsed.data.id, parsed.data.type, body]);
  return NextResponse.json({ received: true });
}
