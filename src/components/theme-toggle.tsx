"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggle() {
    const root = document.documentElement;
    const current = root.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = current === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("pingsync-theme", next);
  }
  return <button className="icon-button theme-toggle" type="button" aria-label="Toggle theme" onClick={toggle}><Moon className="theme-icon-moon" /><Sun className="theme-icon-sun" /></button>;
}
