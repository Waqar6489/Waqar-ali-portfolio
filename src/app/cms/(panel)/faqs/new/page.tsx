import { requireAdmin } from "@/lib/auth/admin";
import { FaqForm } from "@/components/admin/FaqForm";

export default async function NewFaqPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { supabase } = await requireAdmin();
  const { error } = await searchParams;
  const { data: services } = await supabase.from("services").select("id,title").order("display_order");
  return (<div className="space-y-6"><h1 className="text-3xl font-bold text-navy">New FAQ</h1><FaqForm services={services ?? []} error={error} /></div>);
}
