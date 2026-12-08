"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";
import { BadgeCheck, FileText, FolderKanban, HelpCircle, LayoutDashboard, LogOut, Mail, Menu, MessageSquareQuote, Newspaper, Settings, Wrench, X } from "lucide-react";
import { signOut } from "@/app/cms/login/actions";

const items = [
  { path: "", label: "Dashboard Overview", icon: LayoutDashboard },
  { path: "/projects", label: "Projects", icon: FolderKanban },
  { path: "/case-studies", label: "Case Studies", icon: FileText },
  { path: "/blogs", label: "Blog Posts", icon: Newspaper },
  { path: "/services", label: "Services", icon: Wrench },
  { path: "/faqs", label: "FAQs", icon: HelpCircle },
  { path: "/certificates", label: "Certificates", icon: BadgeCheck },
  { path: "/testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { path: "/messages", label: "Contact Messages", icon: Mail },
  { path: "/settings", label: "Profile / Site Settings", icon: Settings },
];

export function AdminSidebar({ base, email }: { base: string; email?: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (p: string) => (p === "" ? pathname === base : pathname.startsWith(`${base}${p}`));
  return (
    <>
      <div className="flex items-center justify-between bg-navy px-4 py-3 text-white lg:hidden">
        <span className="font-bold">Dashboard</span>
        <button type="button" aria-expanded={open} aria-controls="admin-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)} className="inline-flex size-11 items-center justify-center">{open ? <X aria-hidden /> : <Menu aria-hidden />}</button>
      </div>
      <aside id="admin-nav" className={clsx("w-full shrink-0 bg-navy text-white lg:block lg:min-h-screen lg:w-64", open ? "block" : "hidden")}>
        <div className="hidden px-6 py-6 text-lg font-bold lg:block">WAQAR <span className="text-orange">ALI</span><p className="text-xs font-normal text-white/60">Content dashboard</p></div>
        <nav aria-label="Dashboard" className="px-3 pb-4">
          <ul className="space-y-1">
            {items.map(({ path, label, icon: Icon }) => (
              <li key={label}><Link href={`${base}${path}`} aria-current={active(path) ? "page" : undefined} onClick={() => setOpen(false)}
                className={clsx("flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm font-medium", active(path) ? "bg-orange text-navy-900" : "text-white/80 hover:bg-white/10")}>
                <Icon aria-hidden className="size-5" />{label}</Link></li>
            ))}
            <li><form action={signOut}><button type="submit" className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium text-white/80 hover:bg-white/10"><LogOut aria-hidden className="size-5" />Logout</button></form></li>
          </ul>
        </nav>
        {email && <p className="px-6 pb-6 text-xs text-white/50">{email}</p>}
      </aside>
    </>
  );
}
