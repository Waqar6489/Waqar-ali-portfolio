"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Border/background transition on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Close mobile menu if resized to desktop (lg: 1024px)
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Escape closes, body scroll locks while open, focus returns to toggle
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : Boolean(pathname?.startsWith(href));

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || open
          ? "border-navy/10 bg-white/95 backdrop-blur"
          : "border-transparent bg-white/70"
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-content items-center justify-between gap-6 px-5 sm:px-8 lg:h-[72px]"
      >
        {/* Clickable Logo with required width & height */}
         <div data-nav-item className="shrink-0">
          <Link
            href="/"
            aria-label="Waqar Ali Software Engineer — Home"
            className="inline-flex items-center rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            <Image
              src="/assets/logo/Waqar-Ali-Software-Engineer-Logo.png"
              alt="Waqar Ali Software Engineer Logo"
              width={250}
              height={80}
              priority
              className="h-11 w-auto object-contain sm:h-12 lg:h-14"
            />
          </Link>
        </div>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href} data-nav-item>
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={clsx(
                  "relative rounded-md px-3 py-2 text-[15px] font-medium transition-colors",
                  isActive(l.href) ? "text-navy" : "text-muted hover:text-navy",
                  "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-orange after:transition-transform",
                  isActive(l.href)
                    ? "after:scale-x-100"
                    : "after:scale-x-0 hover:after:scale-x-100"
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div data-nav-item className="hidden lg:block">
          <ButtonLink href="/contact" className="min-h-11 px-5">
            Let&apos;s Talk
          </ButtonLink>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full text-navy hover:bg-surface lg:hidden"
        >
          {open ? (
            <X aria-hidden="true" className="size-6" />
          ) : (
            <Menu aria-hidden="true" className="size-6" />
          )}
        </button>
      </nav>

      {/* Mobile Full-Height Drawer */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] overflow-y-auto border-t border-navy/10 bg-white px-5 pb-10 pt-6 lg:hidden"
        >
          <ul className="flex flex-col">
            {navLinks.map((l) => (
              <li key={l.href} className="border-b border-navy/10">
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  className={clsx(
                    "flex min-h-14 items-center text-lg font-semibold",
                    isActive(l.href) ? "text-orange-600" : "text-navy"
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
            <div className="mt-8" onClick={() => setOpen(false)}>
            <ButtonLink href="/contact" className="w-full">
              Let&apos;s Talk
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
