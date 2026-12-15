import Link from "next/link";
import { ArrowRight, Code2, LockKeyhole, Mail } from "lucide-react";
import { signIn, signInWithGitHub } from "@/app/auth-actions";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; message?: string }> }) {
  const query = await searchParams;
  return <section className="auth-card"><header><p className="eyebrow">Welcome back</p><h1>Sign in to PingSync</h1><p>Get back to your agents from anywhere.</p></header>{query.error ? <p className="auth-alert error">{query.error}</p> : null}{query.message ? <p className="auth-alert success">{query.message}</p> : null}<form action={signInWithGitHub}><button className="oauth-button" type="submit"><Code2 />Continue with GitHub</button></form><div className="auth-divider"><span>or</span></div><form action={signIn}><label><span>Email address</span><div className="auth-input"><Mail /><input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></div></label><label><span>Password</span><Link href="#">Forgot password?</Link><div className="auth-input"><LockKeyhole /><input name="password" type="password" autoComplete="current-password" minLength={8} required placeholder="••••••••" /></div></label><button className="button button-primary full" type="submit">Sign in <ArrowRight /></button></form><p className="auth-switch">New to PingSync? <Link href="/register">Create an account</Link></p></section>;
}
