"use client";

import { useActionState } from "react";
import { signIn } from "@/app/cms/login/actions";

const input = "mt-1.5 w-full min-h-12 rounded-xl border border-navy/60 bg-white px-4";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, undefined);
  return (
    <form action={action} className="space-y-5">
      <div><label htmlFor="email" className="font-medium text-navy">Email</label><input id="email" name="email" type="email" autoComplete="username" required className={input} /></div>
      <div><label htmlFor="password" className="font-medium text-navy">Password</label><input id="password" name="password" type="password" autoComplete="current-password" required className={input} /></div>
      {state?.error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{state.error}</p>}
      <button type="submit" disabled={pending} className="min-h-12 w-full rounded-full bg-orange font-semibold text-navy-900 hover:bg-gold disabled:opacity-60">{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}
