"use server";

import { z } from "zod";
import { saveInteractionResponse } from "@/lib/repository";

const responseSchema = z.object({ interactionId: z.string().min(3).max(100), response: z.string().trim().min(1).max(4000) });

export async function respondToInteraction(input: z.infer<typeof responseSchema>) {
  const parsed = responseSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "Invalid response" };
  try {
    const result = await saveInteractionResponse(parsed.data.interactionId, parsed.data.response);
    return { ok: true, demo: result.demo };
  } catch {
    return { ok: false, error: "Delivery failed" };
  }
}
