"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { dbFail, fail, flag, text } from "@/lib/admin/form";

const schema = z.object({
  full_name: z.string().min(2).max(120), title: z.string().min(2).max(160), bio: z.string().max(1500),
  public_email: z.string().email().or(z.literal("")), github_url: z.string().url().or(z.literal("")), linkedin_url: z.string().url().or(z.literal("")),
});

export async function saveProfile(fd: FormData) {
  const { supabase } = await requireAdmin();
  const parsed = schema.safeParse(Object.fromEntries(["full_name", "title", "bio", "public_email", "github_url", "linkedin_url"].map((k) => [k, text(fd, k)])));
  if (!parsed.success) fail("/settings", parsed.error.issues[0]?.message ?? "Invalid input");
  const v = parsed.data;
  const row = { full_name: v.full_name, title: v.title, bio: v.bio || null, public_email: v.public_email || null, github_url: v.github_url || null, linkedin_url: v.linkedin_url || null, available_for_work: flag(fd, "available_for_work") };
  const id = text(fd, "id");
  const { error } = id ? await supabase.from("profiles").update(row).eq("id", z.string().uuid().parse(id)) : await supabase.from("profiles").insert(row);
  if (error) dbFail("/settings", error);
  revalidatePath("/"); revalidatePath(adminPath("/settings"));
  redirect(adminPath("/settings?saved=1"));
}
