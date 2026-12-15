"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { hasDatabase, query } from "@/lib/db";
import { createSupabaseServerClient, hasSupabaseAuth } from "@/lib/supabase";

const credentials = z.object({ email: z.email(), password: z.string().min(8).max(128) });
const registration = credentials.extend({ name: z.string().trim().min(2).max(80) });

function message(path: string, key: "error" | "message", value: string): never { redirect(`${path}?${key}=${encodeURIComponent(value)}`); }

export async function signIn(formData: FormData) {
  if (!hasSupabaseAuth()) redirect("/overview");
  const parsed = credentials.safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) message("/login", "error", "Enter a valid email and a password of at least 8 characters.");
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) message("/login", "error", error.message);
  redirect("/overview");
}

export async function register(formData: FormData) {
  if (!hasSupabaseAuth()) redirect("/overview");
  const parsed = registration.safeParse({ name: formData.get("name"), email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) message("/register", "error", "Use a valid name, email, and password of at least 8 characters.");
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signUp({ email: parsed.data.email, password: parsed.data.password, options: { data: { name: parsed.data.name } } });
  if (error) message("/register", "error", error.message);
  if (data.user && hasDatabase()) await query(`insert into users (id,email,name) values ($1,$2,$3) on conflict (id) do update set email=excluded.email,name=excluded.name`, [data.user.id, parsed.data.email, parsed.data.name]);
  if (data.session) redirect("/overview");
  message("/login", "message", "Check your email to confirm your PingSync account.");
}

export async function signInWithGitHub() {
  if (!hasSupabaseAuth()) redirect("/overview");
  const origin = process.env.NEXT_PUBLIC_SITE_URL || (await headers()).get("origin") || "http://localhost:3000";
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithOAuth({ provider: "github", options: { redirectTo: `${origin}/auth/callback` } });
  if (error || !data.url) message("/login", "error", error?.message || "GitHub sign-in is unavailable.");
  redirect(data.url);
}

export async function signOut() {
  if (hasSupabaseAuth()) { const supabase = await createSupabaseServerClient(); await supabase.auth.signOut(); }
  redirect("/login");
}
