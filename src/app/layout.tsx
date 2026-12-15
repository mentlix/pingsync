import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "PingSync", template: "%s · PingSync" },
  description: "Your AI agents. Always within reach.",
};

const themeScript = `try{const t=localStorage.getItem('pingsync-theme');if(t)document.documentElement.dataset.theme=t}catch{}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head><body>{children}</body></html>;
}
