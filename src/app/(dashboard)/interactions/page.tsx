import { Clock3, MessageSquareText, PhoneCall, ShieldAlert } from "lucide-react";
import { InteractionComposer } from "@/components/interaction-composer";
import { InteractionStatusBadge, PriorityBadge } from "@/components/status";
import { listInteractions } from "@/lib/repository";

export const dynamic = "force-dynamic";

export default async function InteractionsPage({ searchParams }: { searchParams: Promise<{ selected?: string | string[] }> }) {
  const [interactions, query] = await Promise.all([listInteractions(), searchParams]);
  const requested = Array.isArray(query.selected) ? query.selected[0] : query.selected;
  const selected = interactions.find((item) => item.id === requested) ?? interactions.find((item) => item.status === "pending") ?? interactions[0];
  return <div className="page interactions-page"><header className="studio-head"><div><p className="eyebrow">Human in the loop</p><h1>Interactions</h1><p>Review questions, approvals, and decisions from every coding agent.</p></div></header>
    <div className="interaction-shell"><aside className="interaction-list"><header><div className="segmented"><a className="active">Pending <span>{interactions.filter((item) => item.status === "pending").length}</span></a><a>History</a></div></header><div>{interactions.map((item) => <a href={`/interactions?selected=${item.id}`} className="interaction-item" data-selected={item.id === selected?.id} key={item.id}>
      <div className="row-top"><strong>{item.projectName}</strong><small>{item.createdAt}</small></div><p>{item.question}</p><span><PriorityBadge priority={item.priority} /><InteractionStatusBadge status={item.status} /></span>
    </a>)}</div></aside>
    {selected ? <main className="interaction-detail"><header><div><span className={`interaction-kind is-${selected.priority}`}>{selected.kind === "permission" ? <ShieldAlert /> : <MessageSquareText />}</span><div><p><strong>{selected.projectName}</strong> · {selected.sessionTitle}</p><span><PriorityBadge priority={selected.priority} /><InteractionStatusBadge status={selected.status} /></span></div></div><small><Clock3 />{selected.createdAt}{selected.expiresAt ? ` · Expires ${selected.expiresAt}` : ""}</small></header>
      <section className="question-block"><p className="eyebrow">Agent is asking</p><h2>{selected.question}</h2><div className="context-box"><strong>Why Claude needs this</strong><p>{selected.context}</p></div></section>
      {selected.status === "pending" ? <InteractionComposer interactionId={selected.id} options={selected.options} /> : <div className="answered-block"><p className="eyebrow">Your response</p><blockquote>{selected.response}</blockquote><small>Delivered {selected.respondedAt} via {selected.channel}</small></div>}
      <footer><span>{selected.channel === "phone" ? <PhoneCall /> : <MessageSquareText />}Notification channel: {selected.channel}</span><span>Interaction ID <code>{selected.id}</code></span></footer>
    </main> : <main className="interaction-detail empty-state">No interactions yet.</main>}</div>
  </div>;
}
