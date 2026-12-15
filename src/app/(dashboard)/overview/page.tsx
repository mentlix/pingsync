import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, MessageSquareText, PhoneCall, Radio, TerminalSquare } from "lucide-react";
import { PriorityBadge, StatusDot } from "@/components/status";
import { listConnections, listInteractions, listSessions } from "@/lib/repository";

export const dynamic = "force-dynamic";

export default async function OverviewPage() {
  const [connections, sessions, interactions] = await Promise.all([listConnections(), listSessions(), listInteractions()]);
  const active = sessions.filter((session) => session.status === "working" || session.status === "waiting");
  const pending = interactions.filter((interaction) => interaction.status === "pending");
  return <div className="page overview-page">
    <header className="studio-head"><div><p className="eyebrow">Tuesday, December 15</p><h1>Good evening, Manish</h1><p>Your agents are connected. Two interactions need your attention.</p></div><Link className="button button-primary" href="/connections"><Radio />Connect an agent</Link></header>

    <section className="metrics-grid">
      <article><span className="metric-icon blue"><TerminalSquare /></span><div><small>Active sessions</small><strong>{active.length}</strong><span className="metric-detail">across {connections.filter((item) => item.status === "connected").length} device</span></div></article>
      <article><span className="metric-icon amber"><MessageSquareText /></span><div><small>Waiting for you</small><strong>{pending.length}</strong><span className="metric-detail urgent">Oldest 6 min</span></div></article>
      <article><span className="metric-icon green"><Clock3 /></span><div><small>Time saved today</small><strong>1h 42m</strong><span className="metric-detail">agent wait avoided</span></div></article>
      <article><span className="metric-icon violet"><PhoneCall /></span><div><small>Response rate</small><strong>94%</strong><span className="metric-detail">last 30 days</span></div></article>
    </section>

    <div className="overview-grid">
      <section className="studio-card attention-card">
        <header className="studio-card-head"><div><h2>Needs your attention</h2><p>Answer these to keep your agents moving.</p></div><Link href="/interactions">View inbox <ArrowRight /></Link></header>
        <div className="attention-list">{pending.map((interaction) => <Link className="attention-row" href={`/interactions?selected=${interaction.id}`} key={interaction.id}>
          <span className={`attention-icon is-${interaction.priority}`}>{interaction.kind === "permission" ? <PhoneCall /> : <MessageSquareText />}</span>
          <div><span className="row-top"><strong>{interaction.projectName}</strong><PriorityBadge priority={interaction.priority} /></span><p>{interaction.question}</p><small>{interaction.sessionTitle} · {interaction.createdAt} · via {interaction.channel}</small></div><ArrowRight className="row-arrow" />
        </Link>)}</div>
      </section>

      <section className="studio-card activity-card">
        <header className="studio-card-head"><div><h2>Active sessions</h2><p>Live from your connected devices.</p></div><Link href="/sessions">All sessions <ArrowRight /></Link></header>
        <div className="session-list">{active.map((session) => <Link className="session-row" href={`/sessions/${session.id}`} key={session.id}>
          <StatusDot status={session.status} /><div><strong>{session.title}</strong><p><code>{session.projectName}</code> · {session.branch}</p></div><span><b>{session.progress}</b><small>{session.updatedAt}</small></span>
        </Link>)}</div>
      </section>
    </div>

    <section className="studio-card health-strip"><div><span className="health-icon"><CheckCircle2 /></span><div><strong>All systems operational</strong><p>Desktop companion, response routing, push notifications, and Vobiz telephony are healthy.</p></div></div><span>Last checked just now</span></section>
  </div>;
}
