"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { dbFail, fail, fileOf, flag, intOr, text } from "@/lib/admin/form";
import { removeFromBucket, uploadToBucket } from "@/lib/admin/upload";

const schema = z.object({
  client_name: z.string().min(2).max(120), position: z.string().max(120), company: z.string().max(160),
  feedback: z.string().min(10, "Feedback is too short").max(1500),
  project_id: z.string().uuid().or(z.literal("")), status: z.enum(["draft", "published"]),
});
const refresh = () => { revalidatePath("/"); revalidatePath(adminPath("/testimonials")); };

export async function saveTestimonial(fd: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = text(fd, "id"); const back = id ? `/testimonials/${id}` : "/testimonials/new";
  const parsed = schema.safeParse({ client_name: text(fd, "client_name"), position: text(fd, "position"), company: text(fd, "company"),
    feedback: text(fd, "feedback"), project_id: text(fd, "project_id"), status: text(fd, "status") });
  if (!parsed.success) fail(back, parsed.error.issues[0]?.message ?? "Invalid input");
  const v = parsed.data;
  // Only the owner's explicit approval makes it public (RLS also requires approved = true).
  const row: Record<string, unknown> = { client_name: v.client_name, position: v.position || null, company: v.company || null, feedback: v.feedback,
    project_id: v.project_id || null, status: v.status, approved: flag(fd, "approved"), display_order: intOr(fd, "display_order") };

  const file = fileOf(fd, "image");
  if (file) {
    const up = await uploadToBucket(supabase, user.id, file, { bucket: "testimonials", folder: "clients", allow: ["image"], maxBytes: 2 * 1048576 });
    if ("error" in up) fail(back, up.error);
    if (id) { const { data: old } = await supabase.from("testimonials").select("client_image_path").eq("id", id).maybeSingle(); await removeFromBucket(supabase, "testimonials", old?.client_image_path); }
    row.client_image_path = up.path;
  }
  const { error } = id ? await supabase.from("testimonials").update(row).eq("id", id) : await supabase.from("testimonials").insert(row);
  if (error) dbFail(back, error);
  refresh(); redirect(adminPath("/testimonials"));
}

export async function deleteTestimonial(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(text(fd, "id"));
  const { data: old } = await supabase.from("testimonials").select("client_image_path").eq("id", id).maybeSingle();
  const { error } = await supabase.from("testimonials").delete().eq("id", id);
  if (error) dbFail("/testimonials", error);
  await removeFromBucket(supabase, "testimonials", old?.client_image_path);
  refresh();
}
