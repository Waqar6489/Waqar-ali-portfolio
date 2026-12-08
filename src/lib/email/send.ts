import "server-only";

export type SendResult = { ok: true } | { ok: false; error: string };

/**
 * Sends one email through the Resend REST API. Server-side only: the API key never reaches the browser.
 * The Idempotency-Key makes retries safe: Resend will not deliver the same logical email twice.
 */
export async function sendEmail(opts: { to: string; subject: string; html: string; text: string; replyTo?: string; idempotencyKey: string }): Promise<SendResult> {
  const key = process.env.RESEND_API_KEY; const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !from) return { ok: false, error: "Email is not configured (RESEND_API_KEY / CONTACT_FROM_EMAIL)." };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": opts.idempotencyKey },
      body: JSON.stringify({ from, to: [opts.to], subject: opts.subject, html: opts.html, text: opts.text, ...(opts.replyTo ? { reply_to: opts.replyTo } : {}) }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { ok: false, error: `Resend ${res.status}: ${(await res.text().catch(() => "")).slice(0, 200)}` };
    return { ok: true };
  } catch (e) {
    return { ok: false, error: `Email request failed: ${e instanceof Error ? e.message : "unknown error"}` };
  }
}
