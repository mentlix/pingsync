"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Activity, Bell, Cable, ChevronsUpDown, Clock3, Menu, MessageSquareText, PanelLeft, Search, Settings, TerminalSquare, X } from "lucide-react";
import { Brand } from "@/components/brand";
import { ThemeToggle } from "@/components/theme-toggle";
import { signOut } from "@/app/auth-actions";
import type { CurrentUser } from "@/lib/auth";

const navigation = [
  { label: "Workspace", items: [
    { href: "/overview", label: "Overview", icon: Activity },
    { href: "/interactions", label: "Interactions", icon: MessageSquareText, badge: "2" },
    { href: "/sessions", label: "Sessions", icon: TerminalSquare },
  ] },
  { label: "Manage", items: [
    { href: "/connections", label: "Connections", icon: Cable },
    { href: "/calls", label: "Call history", icon: Clock3 },
    { href: "/settings", label: "Settings", icon: Settings },
  ] },
];

const titles: Record<string, string> = { overview: "Overview", interactions: "Interactions", sessions: "Sessions", connections: "Connections", calls: "Call history", settings: "Settings" };

function SidebarNav({ close }: { close?: () => void }) {
  const pathname = usePathname();
  return <div className="sb-content">{navigation.map((group) => <section className="sb-group" key={group.label}>
    <p className="sb-group-label">{group.label}</p>
    <ul className="sb-menu">{group.items.map((item) => { const active = pathname === item.href || pathname.startsWith(`${item.href}/`); const Icon = item.icon; return <li key={item.href}>
      <Link className="sb-button" data-active={active} href={item.href} onClick={close}><Icon /><span>{item.label}</span>{item.badge ? <small className="sb-badge">{item.badge}</small> : null}</Link>
    </li>; })}</ul>
  </section>)}</div>;
}

export function AppShell({ children, user }: { children: ReactNode; user: CurrentUser }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(true);
  const [mobile, setMobile] = useState(false);
  const segment = pathname.split("/")[1] || "overview";

  useEffect(() => {
    const key = (event: KeyboardEvent) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "b") { event.preventDefault(); setOpen((value) => { localStorage.setItem("pingsync-sidebar", value ? "closed" : "open"); return !value; }); } };
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, []);

  const toggle = () => setOpen((value) => { localStorage.setItem("pingsync-sidebar", value ? "closed" : "open"); return !value; });
  return <div className="app-shell" data-sidebar={open ? "expanded" : "collapsed"}>
    <aside className="sb">
      <header className="sb-header"><Link href="/overview" className="sb-brand"><Brand /></Link></header>
      <SidebarNav />
      <footer className="sb-footer"><div className="sb-profile"><span className="avatar">{user.name.split(/\s+/).map((part) => part[0]).join("").slice(0,2).toUpperCase()}</span><span><strong>{user.name}</strong><small>{user.email}</small></span>{user.demo ? <span className="plan">DEMO</span> : <form action={signOut}><button className="logout-button" type="submit">Sign out</button></form>}</div></footer>
      <button className="sb-rail" type="button" onClick={toggle} aria-label="Toggle sidebar" />
    </aside>
    <div className="workspace">
      <header className="topbar">
        <button className="sb-trigger" type="button" onClick={toggle} aria-label="Toggle sidebar"><PanelLeft /></button>
        <button className="mobile-menu" type="button" onClick={() => setMobile(!mobile)} aria-label="Toggle navigation">{mobile ? <X /> : <Menu />}</button>
        <div className="workspace-chip"><span className="workspace-logo">P</span><span>Personal</span><ChevronsUpDown /></div>
        <span className="crumb-separator">/</span><b className="page-crumb">{titles[segment] ?? "Session"}</b>
        <div className="top-actions"><button className="global-search" type="button"><Search /><span>Search</span><kbd>⌘K</kbd></button><button className="icon-button" type="button" aria-label="Notifications"><Bell /></button><ThemeToggle /></div>
      </header>
      {mobile ? <div className="mobile-nav"><SidebarNav close={() => setMobile(false)} /></div> : null}
      <main className="main-content">{children}</main>
    </div>
  </div>;
}
