import { requireAdmin } from "@/lib/auth/admin";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { PageHeader } from "@/components/admin/fields";
import { addCategory, deleteTaxonomy } from "../actions";

function Row({ table, id, name }: { table: string; id: string; name: string }) {
  return (
    <li className="flex items-center justify-between gap-3 p-3"><span className="font-medium text-navy">{name}</span>
      <form action={deleteTaxonomy}><input type="hidden" name="table" value={table} /><input type="hidden" name="id" value={id} />
        <ConfirmButton message={`Delete "${name}"? Posts keep existing but lose this label.`} className="min-h-11 rounded-full border border-red-300 px-4 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</ConfirmButton></form></li>
  );
}

export default async function Taxonomy({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { supabase } = await requireAdmin();
  const { error } = await searchParams;
  const [{ data: cats }, { data: tags }] = await Promise.all([supabase.from("blog_categories").select("id,name").order("name"), supabase.from("blog_tags").select("id,name").order("name")]);
  return (
    <div className="max-w-2xl space-y-8">
      <PageHeader title="Categories and tags" />
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <section aria-labelledby="cats" className="space-y-3"><h2 id="cats" className="text-xl font-bold text-navy">Categories</h2>
        <form action={addCategory} className="flex gap-2"><label htmlFor="name" className="sr-only">New category name</label>
          <input id="name" name="name" required minLength={2} maxLength={60} placeholder="New category" className="min-h-12 flex-1 rounded-xl border border-navy/25 px-4" />
          <button className="min-h-12 rounded-full bg-orange px-5 font-semibold text-navy-900 hover:bg-gold">Add</button></form>
        <ul className="divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white">{cats?.map((c) => <Row key={c.id} table="blog_categories" id={c.id} name={c.name} />)}{!cats?.length && <li className="p-4 text-muted">No categories.</li>}</ul></section>
      <section aria-labelledby="tags" className="space-y-3"><h2 id="tags" className="text-xl font-bold text-navy">Tags</h2>
        <p className="text-sm text-muted">Tags are created automatically when you add them to an article.</p>
        <ul className="divide-y divide-navy/10 rounded-2xl border border-navy/10 bg-white">{tags?.map((t) => <Row key={t.id} table="blog_tags" id={t.id} name={t.name} />)}{!tags?.length && <li className="p-4 text-muted">No tags.</li>}</ul></section>
    </div>
  );
}
