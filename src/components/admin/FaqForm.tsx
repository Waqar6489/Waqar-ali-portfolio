import Link from "next/link";
import { saveFaq } from "@/app/cms/(panel)/faqs/actions";
import { adminPath } from "@/lib/auth/paths";

type Faq = { id?: string; question?: string; answer?: string; service_id?: string | null; status?: string };
const input = "mt-1.5 w-full rounded-xl border border-navy/60 bg-white px-4 py-3";

export function FaqForm({ faq, services, error }: { faq?: Faq; services: { id: string; title: string }[]; error?: string }) {
  return (
    <form action={saveFaq} className="max-w-2xl space-y-5 rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8">
      {faq?.id && <input type="hidden" name="id" value={faq.id} />}
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <div><label htmlFor="question" className="font-medium text-navy">Question</label><input id="question" name="question" required defaultValue={faq?.question} maxLength={300} className={input} /></div>
      <div><label htmlFor="answer" className="font-medium text-navy">Answer</label><textarea id="answer" name="answer" required rows={6} defaultValue={faq?.answer} maxLength={2000} className={input} /></div>
      <div><label htmlFor="service_id" className="font-medium text-navy">Show on service page <span className="font-normal text-muted">(blank = global FAQ)</span></label>
        <select id="service_id" name="service_id" defaultValue={faq?.service_id ?? ""} className={input}><option value="">Global (homepage)</option>{services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}</select></div>
      <div><label htmlFor="status" className="font-medium text-navy">Status</label>
        <select id="status" name="status" defaultValue={faq?.status ?? "draft"} className={input}><option value="draft">Draft</option><option value="published">Published</option></select></div>
      <div className="flex gap-3">
        <button type="submit" className="min-h-12 rounded-full bg-orange px-6 font-semibold text-navy-900 hover:bg-gold">Save FAQ</button>
        <Link href={adminPath("/faqs")} className="inline-flex min-h-12 items-center px-4 font-semibold text-navy">Cancel</Link>
      </div>
    </form>
  );
}
