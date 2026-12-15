"use client";

import { useState } from "react";
import { Check, LoaderCircle, Send, ShieldAlert } from "lucide-react";
import { respondToInteraction } from "@/app/actions";

export function InteractionComposer({ interactionId, options = [] }: { interactionId: string; options?: string[] }) {
  const [answer, setAnswer] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function submit() {
    if (!answer.trim()) return;
    setState("sending");
    const result = await respondToInteraction({ interactionId, response: answer });
    setState(result.ok ? "sent" : "error");
  }
  if (state === "sent") return <div className="response-sent"><span><Check /></span><div><strong>Response delivered</strong><p>PingSync routed your answer to the original Claude Code interaction.</p></div></div>;
  return <div className="composer">
    {options.length ? <div className="quick-options">{options.map((option) => <button type="button" key={option} onClick={() => setAnswer(option)} data-selected={answer === option}>{option}</button>)}</div> : null}
    <label><span>Your response</span><textarea value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Type the answer Claude Code should receive…" rows={4} /></label>
    <div className="composer-footer"><span><ShieldAlert />Sensitive approvals require an explicit response.</span><button className="button button-primary" type="button" disabled={!answer.trim() || state === "sending"} onClick={submit}>{state === "sending" ? <LoaderCircle className="spin" /> : <Send />}Send response</button></div>
    {state === "error" ? <p className="form-error">The response could not be delivered. Try again.</p> : null}
  </div>;
}
