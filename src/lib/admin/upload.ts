import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

const EXT: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "application/pdf": "pdf" };

/** Identify the REAL type from the first bytes: the browser-supplied MIME type and file name are never trusted. */
export function sniffMime(b: Uint8Array): string | null {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return "image/webp";
  if (b[0] === 0x25 && b[1] === 0x50 && b[2] === 0x44 && b[3] === 0x46) return "application/pdf";
  return null;
}

export type UploadResult = { path: string; mime: string } | { error: string };

export async function uploadToBucket(supabase: SupabaseClient, userId: string, file: File, opts: {
  bucket: string; folder: string; allow: ("image" | "pdf")[]; maxBytes: number; alt?: string;
}): Promise<UploadResult> {
  if (file.size > opts.maxBytes) return { error: `File is too large (max ${Math.round(opts.maxBytes / 1048576)} MB).` };
  const buf = new Uint8Array(await file.arrayBuffer());
  const mime = sniffMime(buf);
  const ok = mime && ((mime.startsWith("image/") && opts.allow.includes("image")) || (mime === "application/pdf" && opts.allow.includes("pdf")));
  if (!mime || !ok) return { error: `Unsupported file type. Allowed: ${opts.allow.map((a) => (a === "image" ? "JPG, PNG, WebP" : "PDF")).join(", ")}.` };

  const path = `${opts.folder}/${crypto.randomUUID()}.${EXT[mime]}`; // random name: no user-controlled path
  const { error } = await supabase.storage.from(opts.bucket).upload(path, buf, { contentType: mime, upsert: false });
  if (error) { console.error("[upload]", error.message); return { error: "Upload failed. Please try again." }; }
  await supabase.from("media_assets").insert({ bucket: opts.bucket, path, alt_text: opts.alt ?? null, mime_type: mime, size_bytes: file.size, uploaded_by: userId });
  return { path, mime };
}

export async function removeFromBucket(supabase: SupabaseClient, bucket: string, path: string | null | undefined) {
  if (!path || path.startsWith("/")) return; // never touch local /public assets
  await supabase.storage.from(bucket).remove([path]);
  await supabase.from("media_assets").delete().eq("bucket", bucket).eq("path", path);
}
