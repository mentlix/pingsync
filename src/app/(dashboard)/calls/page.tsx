import { Clock3, Download, PhoneCall, PhoneMissed, Search } from "lucide-react";
import { listCalls } from "@/lib/repository";

export const dynamic = "force-dynamic";

function duration(seconds: number) { return seconds ? `${Math.floor(seconds / 60)}m ${seconds % 60}s` : "—"; }

export default async function CallsPage() {
  const calls = await listCalls();
  const completed = calls.filter((call) => call.status === "completed").length;
  return <div className="page"><header className="studio-head"><div><p className="eyebrow">Vobiz telephony</p><h1>Call history</h1><p>Review outbound calls, delivery outcomes, and fallback behavior.</p></div><button className="button"><Download />Export CSV</button></header>
    <section className="metrics-grid compact"><article><span className="metric-icon blue"><PhoneCall /></span><div><small>Total calls</small><strong>{calls.length}</strong><span className="metric-detail">last 30 days</span></div></article><article><span className="metric-icon green"><PhoneCall /></span><div><small>Answered</small><strong>{completed}</strong><span className="metric-detail">{Math.round(completed / calls.length * 100)}% answer rate</span></div></article><article><span className="metric-icon amber"><PhoneMissed /></span><div><small>Fallbacks sent</small><strong>2</strong><span className="metric-detail">push notifications</span></div></article></section>
    <section className="studio-card table-card"><div className="table-toolbar"><label><Search /><input placeholder="Search calls or projects" /></label></div><div className="responsive-table"><table className="studio-table"><thead><tr><th>Call</th><th>Project</th><th>Outcome</th><th>Started</th><th>Duration</th></tr></thead><tbody>{calls.map((call) => <tr key={call.id}><td><span className={`call-status is-${call.status}`}>{call.status === "completed" ? <PhoneCall /> : <PhoneMissed />}</span><span><strong>{call.phone}</strong><small className="cell-sub">{call.status}</small></span></td><td><strong>{call.projectName}</strong><small className="cell-sub"><code>{call.interactionId}</code></small></td><td>{call.outcome}</td><td><Clock3 className="inline-icon" />{call.startedAt}</td><td>{duration(call.durationSeconds)}</td></tr>)}</tbody></table></div></section>
  </div>;
}
