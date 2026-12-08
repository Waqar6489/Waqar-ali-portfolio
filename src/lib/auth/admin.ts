import "server-only";
import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { adminPath } from "./paths";

/**
 * Call at the top of EVERY admin page, layout, server action and route handler.
 * 1) getUser() verifies the session with Supabase (not just a cookie).  2) The user must be in admin_profiles.
 * A signed-in user who is not allowlisted gets nothing: and RLS would refuse their writes anyway.
 */
export async function requireAdmin() {
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect(adminPath("/login"));
  const { data: row } = await supabase.from("admin_profiles").select("user_id").eq("user_id", user.id).maybeSingle();
  if (!row) redirect(adminPath("/login?denied=1"));
  return { supabase, user };
}
