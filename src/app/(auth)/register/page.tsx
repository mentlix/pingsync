import Link from "next/link";
import { ArrowRight, Code2, LockKeyhole, Mail, User } from "lucide-react";
import { register, signInWithGitHub } from "@/app/auth-actions";

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const query = await searchParams;
  return <section className="auth-card"><header><p className="eyebrow">Get started</p><h1>Create your account</h1><p>Keep your coding agents moving while you’re away.</p></header>{query.error ? <p className="auth-alert error">{query.error}</p> : null}<form action={signInWithGitHub}><button className="oauth-button" type="submit"><Code2 />Continue with GitHub</button></form><div className="auth-divider"><span>or</span></div><form action={register}><label><span>Name</span><div className="auth-input"><User /><input name="name" autoComplete="name" required minLength={2} placeholder="Your name" /></div></label><label><span>Email address</span><div className="auth-input"><Mail /><input name="email" type="email" autoComplete="email" required placeholder="you@company.com" /></div></label><label><span>Password</span><div className="auth-input"><LockKeyhole /><input name="password" type="password" autoComplete="new-password" minLength={8} required placeholder="At least 8 characters" /></div></label><button className="button button-primary full" type="submit">Create account <ArrowRight /></button></form><p className="auth-switch">Already have an account? <Link href="/login">Sign in</Link></p></section>;
}
