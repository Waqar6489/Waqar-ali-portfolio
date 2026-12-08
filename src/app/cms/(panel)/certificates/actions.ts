"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { dbFail, fail, fileOf, intOr, text } from "@/lib/admin/form";
import { removeFromBucket, uploadToBucket } from "@/lib/admin/upload";

const schema = z.object({
  title: z.string().min(3).max(200), issuer: z.string().min(2).max(200),
  issue_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).or(z.literal("")),
  credential_id: z.string().max(120), description: z.string().max(1000),
  verification_url: z.string().url().max(500).or(z.literal("")),
  status: z.enum(["draft", "published"]),
});
const refresh = () => { revalidatePath("/"); revalidatePath("/about"); revalidatePath(adminPath("/certificates")); };

export async function saveCertificate(fd: FormData) {
  const { supabase, user } = await requireAdmin();
  const id = text(fd, "id"); const back = id ? `/certificates/${id}` : "/certificates/new";
  const parsed = schema.safeParse({ title: text(fd, "title"), issuer: text(fd, "issuer"), issue_date: text(fd, "issue_date"), credential_id: text(fd, "credential_id"),
    description: text(fd, "description"), verification_url: text(fd, "verification_url"), status: text(fd, "status") });
  if (!parsed.success) fail(back, parsed.error.issues[0]?.message ?? "Invalid input");
  const v = parsed.data;
  const row: Record<string, unknown> = { title: v.title, issuer: v.issuer, issue_date: v.issue_date || null, credential_id: v.credential_id || null,
    description: v.description || null, verification_url: v.verification_url || null, status: v.status, display_order: intOr(fd, "display_order") };

  const file = fileOf(fd, "file");
  if (file) {
    const up = await uploadToBucket(supabase, user.id, file, { bucket: "certificates", folder: "files", allow: ["image", "pdf"], maxBytes: 10 * 1048576 });
    if ("error" in up) fail(back, up.error);
    if (id) { const { data: old } = await supabase.from("certificates").select("file_path").eq("id", id).maybeSingle(); await removeFromBucket(supabase, "certificates", old?.file_path); }
    row.file_path = up.path; row.file_mime = up.mime;
  }
  const { error } = id ? await supabase.from("certificates").update(row).eq("id", id) : await supabase.from("certificates").insert(row);
  if (error) dbFail(back, error);
  refresh(); redirect(adminPath("/certificates"));
}

export async function deleteCertificate(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(text(fd, "id"));
  const { data: old } = await supabase.from("certificates").select("file_path").eq("id", id).maybeSingle();
  const { error } = await supabase.from("certificates").delete().eq("id", id);
  if (error) dbFail("/certificates", error);
  await removeFromBucket(supabase, "certificates", old?.file_path);
  refresh();
}
