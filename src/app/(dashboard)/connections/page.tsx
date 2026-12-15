import { Check, CircleHelp, Copy, Download, Laptop, MoreHorizontal, Plus, ShieldCheck, TerminalSquare } from "lucide-react";
import { listConnections } from "@/lib/repository";

export const dynamic = "force-dynamic";

export default async function ConnectionsPage() {
  const connections = await listConnections();
  return <div className="page">
    <header className="studio-head"><div><p className="eyebrow">Agent bridge</p><h1>Connections</h1><p>Pair local devices and connect the coding agents PingSync should watch.</p></div><button className="button button-primary"><Plus />New connection</button></header>
    <div className="connection-layout">
      <section className="studio-card">
        <header className="studio-card-head"><div><h2>Connected agents</h2><p>{connections.length} Claude Code connections across your devices.</p></div></header>
        <div className="connection-list">{connections.map((connection) => <article className="connection-row" key={connection.id}>
          <span className="provider-icon"><TerminalSquare /></span><div><span className="row-top"><strong>{connection.name}</strong><span className={`connection-state is-${connection.status}`}><i />{connection.status.replace("_", " ")}</span></span><p><Laptop />{connection.deviceName}</p><small>{connection.version} · Last seen {connection.lastSeenAt}</small></div><button className="icon-button" aria-label="Connection options"><MoreHorizontal /></button>
        </article>)}</div>
      </section>
      <aside className="setup-stack">
        <section className="studio-card setup-card"><header><span><Download /></span><div><p className="eyebrow">Desktop companion</p><h2>Connect this Mac</h2></div></header><p>The companion stays on your computer and securely relays only supported agent interactions.</p><button className="button button-primary full"><Download />Download for macOS</button><small>macOS 13+ · Apple silicon & Intel</small></section>
        <section className="studio-card command-card"><div><strong>Or install from Terminal</strong><button aria-label="Copy command"><Copy /></button></div><code>npx pingsync@latest connect</code></section>
        <section className="security-note"><ShieldCheck /><div><strong>Your code stays local</strong><p>PingSync never receives terminal or filesystem access. Only the question, relevant context, and your response are relayed.</p></div></section>
        <a className="help-link" href="#"><CircleHelp />Read the setup guide</a>
      </aside>
    </div>
    <section className="studio-card flow-card"><header className="studio-card-head"><div><h2>How the connection works</h2><p>A secure outbound bridge from your computer to PingSync.</p></div></header><div className="flow-steps">{[
      ["1", "Install", "Add the lightweight companion to your Mac."], ["2", "Discover", "It detects supported Claude Code sessions."], ["3", "Relay", "Questions are sent over an encrypted outbound connection."], ["4", "Resume", "Your response returns to the exact pending interaction."],
    ].map(([n,t,d], index) => <div key={n}><span>{n}</span><strong>{t}</strong><p>{d}</p>{index < 3 ? <i>→</i> : <Check />}</div>)}</div></section>
  </div>;
}
