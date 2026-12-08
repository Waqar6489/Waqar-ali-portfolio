import "server-only";
import { redirect } from "next/navigation";
import { adminPath } from "@/lib/auth/paths";

export const text = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
export const lines = (fd: FormData, k: string) => text(fd, k).split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
export const csv = (fd: FormData, k: string) => text(fd, k).split(",").map((s) => s.trim()).filter(Boolean);
export const flag = (fd: FormData, k: string) => fd.get(k) === "on";
export const intOr = (fd: FormData, k: string, d = 0) => { const n = parseInt(text(fd, k), 10); return Number.isFinite(n) ? n : d; };
export const fileOf = (fd: FormData, k: string): File | null => { const f = fd.get(k); return f instanceof File && f.size > 0 ? f : null; };
export const filesOf = (fd: FormData, k: string): File[] => fd.getAll(k).filter((f): f is File => f instanceof File && f.size > 0);

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Redirect back to a form with a friendly message. */
export function fail(path: string, message: string): never {
  redirect(adminPath(`${path}${path.includes("?") ? "&" : "?"}error=${encodeURIComponent(message)}`));
}

/** Map database errors to safe messages; the raw error is only logged on the server. */
export function dbFail(path: string, error: { code?: string; message: string }): never {
  console.error("[admin db]", error.code, error.message);
  if (error.code === "23505") fail(path, "That slug (or unique value) is already in use.");
  if (error.code === "23503") fail(path, "A related record is missing or still in use.");
  if (error.code === "42501") fail(path, "You do not have permission to do that.");
  fail(path, "Could not save. Please try again.");
}
