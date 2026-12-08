"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";
import { dbFail, text } from "@/lib/admin/form";
import { sendOwnerNotification } from "@/lib/email/contact";

const STATUSES = ["unread", "read", "in_progress", "responded", "archived"] as const;

export async function setMessageStatus(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(text(fd, "id")); const status = z.enum(STATUSES).parse(text(fd, "status"));
  const { error } = await supabase.from("contact_messages").update({ status }).eq("id", id);
  if (error) dbFail(`/messages/${id}`, error);
  revalidatePath(adminPath("/messages")); revalidatePath(adminPath(`/messages/${id}`)); revalidatePath(adminPath());
}

export async function deleteMessage(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(text(fd, "id"));
  const { error } = await supabase.from("contact_messages").delete().eq("id", id);
  if (error) dbFail("/messages", error);
  revalidatePath(adminPath("/messages")); revalidatePath(adminPath());
  redirect(adminPath("/messages"));
}

/** Manually retry the owner email for a message whose notification failed. */
export async function retryNotification(fd: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(text(fd, "id"));
  const { data: m } = await supabase.from("contact_messages").select("id,reference,full_name,email,company,project_type,budget_range,message,created_at,notify_attempts").eq("id", id).maybeSingle();
  if (!m) return;
  const r = await sendOwnerNotification(m);
  const { error } = await supabase.from("contact_messages").update({ owner_notify: r.ok ? "sent" : "failed", notify_attempts: m.notify_attempts + 1, notify_error: r.ok ? null : r.error }).eq("id", id);
  if (error) dbFail(`/messages/${id}`, error);
  revalidatePath(adminPath(`/messages/${id}`)); revalidatePath(adminPath("/messages"));
}
