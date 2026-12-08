"use server";

import { requireAdmin } from "@/lib/auth/admin";
import { uploadToBucket } from "@/lib/admin/upload";
import { publicMediaUrl } from "@/lib/utils/media";

/** Image upload for the rich text editor. Admin only; validated by real file type and size. */
export async function uploadEditorImage(fd: FormData): Promise<{ url?: string; error?: string }> {
  const { supabase, user } = await requireAdmin();
  const file = fd.get("file");
  const kind = fd.get("kind") === "case-study" ? "case-study" : "blog";
  if (!(file instanceof File) || file.size === 0) return { error: "No file selected." };
  const bucket = kind === "blog" ? "blog-images" : "case-study-images";
  const up = await uploadToBucket(supabase, user.id, file, { bucket, folder: "content", allow: ["image"], maxBytes: 5 * 1048576 });
  if ("error" in up) return { error: up.error };
  const url = publicMediaUrl(bucket, up.path);
  return url ? { url } : { error: "Storage URL is not configured." };
}
