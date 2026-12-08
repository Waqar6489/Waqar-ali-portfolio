import "server-only";
import { sendEmail, type SendResult } from "./send";

export type ContactRow = {
  reference: string;
  full_name: string;
  email: string;
  company: string | null;
  project_type: string;
  budget_range: string | null;
  message: string;
  created_at: string;
};

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 120); // header-injection safe

/** Notification to the portfolio owner. Every visitor-supplied value is HTML-escaped. */
export function sendOwnerNotification(m: ContactRow): Promise<SendResult> {
  const to = process.env.CONTACT_OWNER_EMAIL;
  if (!to) return Promise.resolve({ ok: false, error: "CONTACT_OWNER_EMAIL is not set." });

  const rows: [string, string][] = [
    ["Reference", m.reference],
    ["Name", m.full_name],
    ["Email", m.email],
    ["Company", m.company ?? "-"],
    ["Project type", m.project_type],
    ["Budget", m.budget_range || "-"],
    ["Received", m.created_at],
  ];

  const html = `<div style="font-family:Arial,sans-serif;color:#102B3C;line-height:1.6">
  <h2 style="color:#063A5D">New website enquiry</h2>
  <table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="font-weight:bold;padding-right:16px">${k}</td><td>${esc(v)}</td></tr>`)
    .join("")}</table>
  <h3 style="color:#063A5D;margin-top:20px">Message</h3>
  <p style="white-space:pre-wrap;background:#f8fafc;padding:12px;border-radius:6px">${esc(m.message)}</p>
  <p style="color:#657582;font-size:12px;margin-top:16px">Reply to this email to answer the sender directly.</p>
</div>`;

  const text = `New website enquiry\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${m.message}`;

  return sendEmail({
    to,
    subject: `New enquiry ${m.reference}: ${oneLine(m.project_type)}`,
    html,
    text,
    replyTo: m.email,
    idempotencyKey: `${m.reference}-owner`,
  });
}

/** Confirmation email sent to the visitor upon form submission. */
export function sendVisitorConfirmation(m: ContactRow): Promise<SendResult> {
  const firstName = m.full_name.trim().split(/\s+/)[0] || m.full_name;
  const replyTo = process.env.CONTACT_OWNER_EMAIL;

  const html = `<div style="font-family:Arial,sans-serif;color:#102B3C;line-height:1.6;max-width:560px">
  <h2 style="color:#063A5D;margin-bottom:12px">Thanks for getting in touch, ${esc(firstName)}</h2>
  <p>Thank you for reaching out about your <strong>${esc(m.project_type)}</strong> project. I’ve received your details and logged your enquiry under reference <strong>${esc(m.reference)}</strong>.</p>
  <h3 style="color:#063A5D;font-size:15px;margin:20px 0 8px">What happens next:</h3>
  <ol style="padding-left:20px;margin:0 0 16px">
    <li style="margin-bottom:6px"><strong>Review:</strong> I’m reviewing your project requirements and goals.</li>
    <li><strong>Response:</strong> You’ll hear back from me personally within <strong>24 hours</strong> with initial thoughts and next steps.</li>
  </ol>
  <p>Need to add anything in the meantime such as links, mockups, or extra context? Simply reply to this email and it will go straight to my inbox.</p>
  <p style="margin-top:24px">Warm regards,<br><strong>Waqar Ali</strong><br><span style="color:#657582;font-size:13px">Software Engineer &amp; Full-Stack Web Developer</span></p>
</div>`;

  const text = [
    `Hi ${firstName},`,
    ``,
    `Thank you for reaching out about your ${m.project_type} project. I’ve received your details and logged your enquiry under reference ${m.reference}.`,
    ``,
    `What happens next:`,
    `1. Review: I’m reviewing your project requirements and goals.`,
    `2. Response: You’ll hear back from me personally within 24 hours with initial thoughts and next steps.`,
    ``,
    `Need to add anything in the meantime such as links, mockups, or extra context? Simply reply to this email and it will go straight to my inbox.`,
    ``,
    `Warm regards,`,
    `Waqar Ali`,
    `Software Engineer & Full-Stack Web Developer`,
  ].join("\n");

  return sendEmail({
    to: m.email,
    subject: `Thanks for getting in touch — Your enquiry (${m.reference})`,
    html,
    text,
    ...(replyTo ? { replyTo } : {}),
    idempotencyKey: `${m.reference}-visitor`,
  });
}
