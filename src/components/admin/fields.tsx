import Link from "next/link";
import type { ReactNode } from "react";
import { adminPath } from "@/lib/auth/paths";

export const inputCls = "mt-1.5 w-full min-h-12 rounded-xl border border-navy/60 bg-white px-4 py-2.5";

function Wrap({ id, label, hint, children }: { id: string; label: string; hint?: string; children: ReactNode }) {
  return (<div><label htmlFor={id} className="font-medium text-navy">{label}</label>{hint && <p className="text-sm text-muted">{hint}</p>}{children}</div>);
}
export function TextField({ label, name, defaultValue, hint, required, type = "text", maxLength }: {
  label: string; name: string; defaultValue?: string | number | null; hint?: string; required?: boolean; type?: string; maxLength?: number }) {
  return <Wrap id={name} label={label} hint={hint}><input id={name} name={name} type={type} required={required} maxLength={maxLength} defaultValue={defaultValue ?? ""} className={inputCls} /></Wrap>;
}
export function AreaField({ label, name, defaultValue, hint, rows = 4, required }: { label: string; name: string; defaultValue?: string | null; hint?: string; rows?: number; required?: boolean }) {
  return <Wrap id={name} label={label} hint={hint}><textarea id={name} name={name} rows={rows} required={required} defaultValue={defaultValue ?? ""} className={inputCls} /></Wrap>;
}
export function SelectField({ label, name, defaultValue, options, hint }: { label: string; name: string; defaultValue?: string | null; options: [string, string][]; hint?: string }) {
  return <Wrap id={name} label={label} hint={hint}><select id={name} name={name} defaultValue={defaultValue ?? ""} className={inputCls}>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></Wrap>;
}
export function CheckField({ label, name, defaultChecked }: { label: string; name: string; defaultChecked?: boolean }) {
  return <label className="flex min-h-11 items-center gap-3 font-medium text-navy"><input type="checkbox" name={name} defaultChecked={defaultChecked} className="size-5 accent-orange" />{label}</label>;
}
export function FileField({ label, name, accept, hint, multiple }: { label: string; name: string; accept: string; hint?: string; multiple?: boolean }) {
  return <Wrap id={name} label={label} hint={hint}><input id={name} name={name} type="file" accept={accept} multiple={multiple} className="mt-1.5 block w-full text-sm file:mr-4 file:min-h-11 file:rounded-full file:border-0 file:bg-navy file:px-5 file:font-semibold file:text-white" /></Wrap>;
}
export const STATUS_OPTIONS: [string, string][] = [["draft", "Draft"], ["published", "Published"]];

export function FormShell({ action, error, back, children }: { action: (fd: FormData) => void | Promise<void>; error?: string; back: string; children: ReactNode }) {
  return (
    <form action={action} className="max-w-3xl space-y-5 rounded-2xl border border-navy/10 bg-white p-6 shadow-card sm:p-8">
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {children}
      <div className="flex gap-3 pt-2">
        <button type="submit" className="min-h-12 rounded-full bg-orange px-6 font-semibold text-navy-900 hover:bg-gold">Save</button>
        <Link href={adminPath(back)} className="inline-flex min-h-12 items-center px-4 font-semibold text-navy">Cancel</Link>
      </div>
    </form>
  );
}

export function PageHeader({ title, newHref, newLabel = "New" }: { title: string; newHref?: string; newLabel?: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <h1 className="text-3xl font-bold text-navy">{title}</h1>
      {newHref && <Link href={adminPath(newHref)} className="inline-flex min-h-11 items-center rounded-full bg-orange px-5 font-semibold text-navy-900 hover:bg-gold">+ {newLabel}</Link>}
    </div>
  );
}
