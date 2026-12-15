import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Circle, Clock3, GitBranch, Laptop, MessageSquareText, TerminalSquare } from "lucide-react";
import { InteractionStatusBadge, PriorityBadge, StatusDot } from "@/components/status";
import { getSession, listInteractions } from "@/lib/repository";

export const dynamic = "force-dynamic";

export default async function SessionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [session, interactions] = await Promise.all([getSession(id), listInteractions()]);
  if (!session) notFound();
  const related = interactions.filter((item) => item.sessionId === id);
  return <div className="page"><Link className="back-link" href="/sessions"><ArrowLeft />Back to sessions</Link>
    <header className="session-hero"><div className="session-hero-title"><span className="provider-icon large"><TerminalSquare /></span><div><p><StatusDot status={session.status} />{session.status}</p><h1>{session.title}</h1><span>{session.summary}</span></div></div><button className="button">End session</button></header>
    <div className="session-detail-grid"><main>
      <section className="studio-card session-info"><header className="studio-card-head"><h2>Session details</h2></header><dl><div><dt>Project</dt><dd>{session.projectName}<small>{session.projectPath}</small></dd></div><div><dt>Branch</dt><dd><GitBranch />{session.branch}</dd></div><div><dt>Device</dt><dd><Laptop />Manish’s MacBook Pro</dd></div><div><dt>Started</dt><dd><Clock3 />{session.startedAt}</dd></div></dl></section>
      <section className="studio-card"><header className="studio-card-head"><div><h2>Interactions</h2><p>Requests raised during this session.</p></div><span className="count-badge">{related.length}</span></header><div className="timeline">{related.length ? related.map((item) => <article key={item.id}><span className={`timeline-icon is-${item.status}`}>{item.status === "answered" ? <CheckCircle2 /> : <MessageSquareText />}</span><div><div className="row-top"><strong>{item.question}</strong><span><PriorityBadge priority={item.priority} /><InteractionStatusBadge status={item.status} /></span></div><p>{item.context}</p><small>{item.createdAt}{item.response ? ` · Response: “${item.response}”` : ""}</small></div></article>) : <p className="empty-state"><Circle />No interactions were raised in this session.</p>}</div></section>
    </main><aside className="studio-card event-log"><header className="studio-card-head"><h2>Recent activity</h2></header><ol><li><i /><div><strong>{session.progress}</strong><small>{session.updatedAt}</small></div></li><li><i /><div><strong>Changed 4 files</strong><small>8 min ago</small></div></li><li><i /><div><strong>Session discovered</strong><small>{session.startedAt}</small></div></li></ol></aside></div>
  </div>;
}
