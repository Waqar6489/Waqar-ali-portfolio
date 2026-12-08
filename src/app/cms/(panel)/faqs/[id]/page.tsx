import { notFound } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { FaqForm } from "@/components/admin/FaqForm";

export default async function EditFaqPage({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await requireAdmin();
  const id = z.string().uuid().safeParse((await params).id);
  if (!id.success) notFound();
  const [{ data: faq }, { data: services }] = await Promise.all([
    supabase.from("faqs").select("id,question,answer,service_id,status").eq("id", id.data).maybeSingle(),
    supabase.from("services").select("id,title").order("display_order"),
  ]);
  if (!faq) notFound();
  return (<div className="space-y-6"><h1 className="text-3xl font-bold text-navy">Edit FAQ</h1><FaqForm faq={faq} services={services ?? []} /></div>);
}
