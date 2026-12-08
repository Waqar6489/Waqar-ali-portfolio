import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { requireAdmin } from "@/lib/auth/admin";
import { adminPath } from "@/lib/auth/paths";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireAdmin(); // server-side authorization for every panel page
  return (
    <div className="min-h-screen bg-surface lg:flex">
      <AdminSidebar base={adminPath()} email={user.email} />
      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">{children}</main>
    </div>
  );
}
