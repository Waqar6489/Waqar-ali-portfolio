import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { getServiceClient } from "@/lib/supabase/admin";
import { sendOwnerNotification } from "@/lib/email/contact";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function authorised(req: Request) {
  const secret = process.env.CRON_SECRET; if (!secret) return false;
  const given = Buffer.from(req.headers.get("authorization") ?? ""); const want = Buffer.from(`Bearer ${secret}`);
  return given.length === want.length && timingSafeEqual(given, want);
}

/** Retries owner notifications that failed or never completed. Vercel Cron sends CRON_SECRET automatically. */
export async function GET(req: Request) {
  if (!authorised(req)) return new NextResponse("Unauthorized", { status: 401 });
  const svc = getServiceClient(); if (!svc) return NextResponse.json({ error: "not configured" }, { status: 503 });
  const { data: rows } = await svc.from("contact_messages")
    .select("id,reference,full_name,email,company,project_type,budget_range,message,created_at,notify_attempts")
    .in("owner_notify", ["pending", "failed"]).lt("notify_attempts", 5).order("created_at").limit(20);
  let sent = 0, failed = 0;
  for (const m of rows ?? []) {
    const r = await sendOwnerNotification(m);
    await svc.from("contact_messages").update({ owner_notify: r.ok ? "sent" : "failed", notify_attempts: m.notify_attempts + 1, notify_error: r.ok ? null : r.error }).eq("id", m.id);
    r.ok ? sent++ : failed++;
  }
  return NextResponse.json({ checked: rows?.length ?? 0, sent, failed });
}
