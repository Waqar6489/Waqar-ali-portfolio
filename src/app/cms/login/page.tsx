import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { adminPath } from "@/lib/auth/paths";
import { signOut } from "./actions";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const { denied } = await searchParams;
  const supabase = await createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    const { data: admin } = await supabase.from("admin_profiles").select("user_id").eq("user_id", user.id).maybeSingle();
    if (admin) redirect(adminPath());
  }
  return (
    <main className="flex min-h-screen items-center justify-center bg-navy px-5">
      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-card">
        <h1 className="text-2xl font-bold text-navy">Dashboard sign in</h1>
        <p className="mt-1 text-sm text-muted">Authorised administrators only.</p>
        {(denied || user) && (
          <div role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-800">
            This account is signed in but is not authorised for the dashboard.
            <form action={signOut} className="mt-2"><button className="font-semibold underline">Sign out</button></form>
          </div>
        )}
        <div className="mt-6"><LoginForm /></div>
      </div>
    </main>
  );
}
