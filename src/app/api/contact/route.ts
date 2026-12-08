import { NextResponse } from "next/server";
import { createHash, randomBytes } from "node:crypto";
import { contactSchema } from "@/schemas/contact";
import { getServiceClient } from "@/lib/supabase/admin";
import { sendOwnerNotification, sendVisitorConfirmation, type ContactRow } from "@/lib/email/contact";

export const runtime = "nodejs";
const MAX_BYTES = 20_000;
const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no look-alike characters
const json = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

function makeReference() {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const r = Array.from(randomBytes(5), (b: number) => ALPHABET[b % ALPHABET.length]).join("");
  return `WA-${d}-${r}`;
}

export async function POST(req: Request) {
  // 1. Same-origin only (blocks cross-site form posts) and bounded body size
  const origin = req.headers.get("origin");
  if (origin) { try { if (new URL(origin).host !== req.headers.get("host")) return json({ error: "Request not allowed." }, 403); } catch { return json({ error: "Request not allowed." }, 403); } }
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES) return json({ error: "Message is too large." }, 413);

  let body: unknown;
  try { body = await req.json(); } catch { return json({ error: "Invalid request." }, 400); }

  // 2. Honeypot: bots fill the hidden field. Pretend success, store nothing.
  const trap = (body as { website?: unknown } | null)?.website;
  if (typeof trap === "string" && trap.length > 0) return json({ reference: makeReference() });

  // 3. Server-side validation (never trust the browser)
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return json({ error: parsed.error.issues[0]?.message ?? "Please check the form and try again." }, 400);
  const v = parsed.data;

  const svc = getServiceClient();
  if (!svc) { console.error("[contact] Supabase service client is not configured"); return json({ error: "The contact service is temporarily unavailable." }, 503); }

  // 4. Rate limiting: per hashed IP and per email address (database-backed, so it works on serverless)
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const ipHash = createHash("sha256").update(`${process.env.IP_HASH_SALT ?? ""}|${ip}`).digest("hex");
  const hourAgo = new Date(Date.now() - 3_600_000).toISOString(); const tenMinAgo = new Date(Date.now() - 600_000).toISOString();
  const [byIp, byEmail] = await Promise.all([
    svc.from("contact_messages").select("*", { count: "exact", head: true }).eq("ip_hash", ipHash).gte("created_at", hourAgo),
    svc.from("contact_messages").select("*", { count: "exact", head: true }).eq("email", v.email.toLowerCase()).gte("created_at", tenMinAgo),
  ]);
  if ((byIp.count ?? 0) >= 5 || (byEmail.count ?? 0) >= 2) return json({ error: "Too many messages in a short time. Please try again later." }, 429);

  // 5. Save FIRST: the enquiry is never lost, even if email fails afterwards
  let saved: (ContactRow & { id: string }) | null = null;
  for (let attempt = 0; attempt < 3 && !saved; attempt++) {
    const { data, error } = await svc.from("contact_messages").insert({
      reference: makeReference(), full_name: v.fullName, email: v.email.toLowerCase(), company: v.company || null, project_type: v.projectType,
      budget_range: v.budgetRange || null, message: v.message, privacy_consent: true, ip_hash: ipHash,
    }).select("id,reference,full_name,email,company,project_type,budget_range,message,created_at").single();
    if (!error && data) saved = data;
    else if (error?.code !== "23505") { console.error("[contact] insert failed", error?.code, error?.message); return json({ error: "Could not save your message. Please try again." }, 500); }
  }
  if (!saved) return json({ error: "Could not save your message. Please try again." }, 500);

  // 6. Notifications. Failures are recorded for retry; the visitor still sees success because the message IS saved.
  const owner = await sendOwnerNotification(saved);
  const update: Record<string, unknown> = { owner_notify: owner.ok ? "sent" : "failed", notify_attempts: 1, notify_error: owner.ok ? null : owner.error };
  if (!owner.ok) console.error("[contact] owner email failed", saved.reference, owner.error);
  if (process.env.SEND_VISITOR_CONFIRMATION === "true") {
    const visitor = await sendVisitorConfirmation(saved);
    update.visitor_notify = visitor.ok ? "sent" : "failed";
    if (!visitor.ok) console.error("[contact] visitor email failed", saved.reference, visitor.error);
  }
  await svc.from("contact_messages").update(update).eq("id", saved.id);

  return json({ reference: saved.reference });
}
