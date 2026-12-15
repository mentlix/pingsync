import "server-only";
import { redirect } from "next/navigation";
import { createSupabaseServerClient, hasSupabaseAuth } from "@/lib/supabase";

export type CurrentUser = { id: string; name: string; email: string; demo: boolean };

export async function getCurrentUser(): Promise<CurrentUser | null> {
  if (!hasSupabaseAuth()) return { id: "00000000-0000-0000-0000-000000000001", name: "Manish Kumar", email: "manish@pingsync.dev", demo: true };
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  return { id: data.user.id, name: String(data.user.user_metadata?.name || data.user.email?.split("@")[0] || "Developer"), email: data.user.email || "", demo: false };
}

export async function requireCurrentUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
