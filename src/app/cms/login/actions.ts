"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { adminPath } from "@/lib/auth/paths";

const schema = z.object({ email: z.string().trim().email(), password: z.string().min(1).max(200) });

export async function signIn(_prev: { error?: string } | undefined, formData: FormData): Promise<{ error?: string }> {
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Enter a valid email and password." };

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error || !data.user) return { error: "Invalid email or password." }; // deliberately generic

  const { data: admin } = await supabase.from("admin_profiles").select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (!admin) { await supabase.auth.signOut(); return { error: "This account is not authorised for the dashboard." }; }
  redirect(adminPath());
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect(adminPath("/login"));
}
