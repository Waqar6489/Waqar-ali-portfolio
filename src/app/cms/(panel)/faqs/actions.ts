"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";

const schema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  question: z.string().trim().min(5, "Question is too short").max(300),
  answer: z.string().trim().min(5, "Answer is too short").max(2000),
  service_id: z.string().uuid().optional().or(z.literal("")),
  status: z.enum(["draft", "published"]),
});

const refresh = () => { revalidatePath("/"); revalidatePath("/services"); revalidatePath(adminPath("/faqs")); };

export async function saveFaq(formData: FormData) {
  const { supabase } = await requireAdmin(); // authorization first, on every action
  const parsed = schema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) redirect(adminPath(`/faqs/new?error=${encodeURIComponent(parsed.error.issues[0]?.message ?? "Invalid input")}`));
  const { id, service_id, ...rest } = parsed.data;
  const row = { ...rest, service_id: service_id || null };
  if (id) {
    const { error } = await supabase.from("faqs").update(row).eq("id", id);
    if (error) throw new Error(error.message);
  } else {
    const { data: last } = await supabase.from("faqs").select("display_order").order("display_order", { ascending: false }).limit(1).maybeSingle();
    const { error } = await supabase.from("faqs").insert({ ...row, display_order: (last?.display_order ?? 0) + 1 });
    if (error) throw new Error(error.message);
  }
  refresh(); redirect(adminPath("/faqs"));
}

export async function deleteFaq(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(formData.get("id"));
  const { error } = await supabase.from("faqs").delete().eq("id", id);
  if (error) throw new Error(error.message);
  refresh();
}

export async function togglePublishFaq(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(formData.get("id"));
  const next = z.enum(["draft", "published"]).parse(formData.get("next"));
  const { error } = await supabase.from("faqs").update({ status: next }).eq("id", id);
  if (error) throw new Error(error.message);
  refresh();
}

/** Reorder by swapping display_order with the neighbour. */
export async function moveFaq(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().parse(formData.get("id"));
  const dir = z.enum(["up", "down"]).parse(formData.get("dir"));
  const { data: rows, error } = await supabase.from("faqs").select("id,display_order").order("display_order").order("created_at");
  if (error || !rows) throw new Error(error?.message ?? "Could not load FAQs");
  const i = rows.findIndex((r) => r.id === id); const j = dir === "up" ? i - 1 : i + 1;
  const a = rows[i]; const b = rows[j];
  if (!a || !b) return;
  // normalise to the array position so equal orders never block a swap
  const [r1, r2] = await Promise.all([
    supabase.from("faqs").update({ display_order: j + 1 }).eq("id", a.id),
    supabase.from("faqs").update({ display_order: i + 1 }).eq("id", b.id),
  ]);
  if (r1.error || r2.error) throw new Error((r1.error ?? r2.error)!.message);
  refresh();
}
