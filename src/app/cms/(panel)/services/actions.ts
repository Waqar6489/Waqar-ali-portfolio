"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { csv, dbFail, fail, flag, intOr, lines, slugify, SLUG_RE, text } from "@/lib/admin/form";
import { serviceIconNames } from "@/components/shared/icons";

const schema = z.object({
  title: z.string().min(3, "Title is too short").max(120),
  slug: z.string().regex(SLUG_RE, "Slug may contain lowercase letters, numbers and hyphens only"),
  description: z.string().min(10, "Description is too short").max(600),
  icon: z.enum(serviceIconNames),
  status: z.enum(["draft", "published"]),
});
const refresh = () => { revalidatePath("/"); revalidatePath("/services"); revalidatePath(adminPath("/services")); };

export async function saveService(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = text(fd, "id");
  const back = id ? `/services/${id}` : "/services/new";
  const parsed = schema.safeParse({ title: text(fd, "title"), slug: text(fd, "slug") || slugify(text(fd, "title")), description: text(fd, "description"), icon: text(fd, "icon"), status: text(fd, "status") });
  if (!parsed.success) fail(back, parsed.error.issues[0]?.message ?? "Invalid input");

  const row = { ...parsed.data, display_order: intOr(fd, "display_order"),
    details: { problem: text(fd, "problem"), solution: text(fd, "solution"), technologies: csv(fd, "technologies") } };
  let serviceId = id;
  if (id) { const { error } = await supabase.from("services").update(row).eq("id", id); if (error) dbFail(back, error); }
  else { const { data, error } = await supabase.from("services").insert(row).select("id").single(); if (error || !data) dbFail(back, error ?? { message: "no row" }); serviceId = data.id; }

  await supabase.from("service_features").delete().eq("service_id", serviceId);
  const feats = lines(fd, "features").map((t, i) => ({ service_id: serviceId, text: t, display_order: i + 1 }));
  if (feats.length) { const { error } = await supabase.from("service_features").insert(feats); if (error) dbFail(back, error); }
  refresh(); redirect(adminPath("/services"));
}

export async function deleteService(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(text(fd, "id"));
  const { error } = await supabase.from("services").delete().eq("id", id);
  if (error) dbFail("/services", error);
  refresh();
}
