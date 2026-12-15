import Link from "next/link";
import { ChevronRight, Filter, Search, TerminalSquare } from "lucide-react";
import { StatusDot } from "@/components/status";
import { listSessions } from "@/lib/repository";

export const dynamic = "force-dynamic";

export default async function SessionsPage() {
  const sessions = await listSessions();
  return <div className="page"><header className="studio-head"><div><p className="eyebrow">Live agent work</p><h1>Sessions</h1><p>Track active and historical coding agent sessions across every connected device.</p></div></header>
    <section className="studio-card table-card"><div className="table-toolbar"><label><Search /><input placeholder="Search sessions or projects" /></label><button className="button"><Filter />Filter</button></div>
      <div className="responsive-table"><table className="studio-table"><thead><tr><th>Session</th><th>Project</th><th>Status</th><th>Activity</th><th>Started</th><th /></tr></thead><tbody>{sessions.map((session) => <tr key={session.id}>
        <td><Link className="session-title" href={`/sessions/${session.id}`}><span className="provider-mini"><TerminalSquare /></span><span><strong>{session.title}</strong><small>Claude Code</small></span></Link></td><td><strong>{session.projectName}</strong><small className="cell-sub"><code>{session.branch}</code></small></td><td><span className="status-label"><StatusDot status={session.status} />{session.status}</span></td><td><strong>{session.progress}</strong><small className="cell-sub">{session.updatedAt}</small></td><td>{session.startedAt}</td><td><Link className="row-link" href={`/sessions/${session.id}`} aria-label="Open session"><ChevronRight /></Link></td>
      </tr>)}</tbody></table></div>
    </section>
  </div>;
}
