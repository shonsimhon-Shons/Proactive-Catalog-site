"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { OrderBadge } from "./OrderBadge";

type SiteHeaderProps = {
  /** `home` — overlays hero; `default` — sticky bar on inner pages */
  variant?: "home" | "default";
};

type NavLink = {
  href: string;
  label: string;
  isActive: (pathname: string) => boolean;
};

const NAV_LINKS: NavLink[] = [
  { href: "/", label: "עמוד הבית", isActive: (p) => p === "/" },
  { href: "/about", label: "אודות", isActive: (p) => p === "/about" },
  {
    href: "/products",
    label: "מוצרים",
    isActive: (p) => p.startsWith("/products"),
  },
  { href: "/#contact", label: "צור קשר", isActive: () => false },
];

function navLinkClass(active: boolean) {
  return `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors sm:px-0 sm:py-0 ${
    active
      ? "text-brand-accent"
      : "text-zinc-300 hover:text-brand-accent active:bg-white/5 sm:active:bg-transparent"
  }`;
}

export function SiteHeader({ variant = "default" }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = variant === "home";

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const headerClass = isHome
    ? "absolute inset-x-0 top-0 z-20 border-b border-white/[0.06] bg-brand-ink/75 pt-[env(safe-area-inset-top,0px)] backdrop-blur-sm supports-[backdrop-filter]:bg-brand-ink/55"
    : "sticky top-0 z-50 border-b border-white/[0.06] bg-brand-ink/95 pt-[env(safe-area-inset-top,0px)] backdrop-blur-sm supports-[backdrop-filter]:bg-brand-ink/80";

  return (
    <header className={headerClass}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:gap-6 sm:px-8 sm:py-4">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-md outline-offset-4 transition-[opacity,transform] duration-200 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-accent/40 active:scale-[0.98] active:opacity-80"
          aria-label="פרואקטיב — ProActive Alpha"
        >
          <BrandLogo variant="header" priority={isHome} />
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-6 text-sm font-medium md:flex lg:gap-8"
          aria-label="ניווט ראשי"
        >
          {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={navLinkClass(link.isActive(pathname))}
              >
                {link.label}
              </Link>
            ))}
          <Link
            href="/order"
            className={`relative inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors ${
              pathname === "/order"
                ? "border-brand-accent/50 bg-brand-accent/10 text-brand-accent-soft"
                : "border-white/12 bg-white/[0.04] text-zinc-200 hover:border-brand-accent/35 hover:text-brand-accent-soft"
            }`}
          >
            <svg
              className="size-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
              aria-hidden
            >
              <path d="M9 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4" />
              <path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2" />
              <path d="M9 12h6M9 16h6" />
            </svg>
            ההזמנה שלי
            <OrderBadge />
          </Link>
        </nav>

        {/* Mobile: order + menu */}
        <div className="flex items-center gap-1 md:hidden">
          <Link
            href="/order"
            className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:text-brand-accent active:bg-white/5"
            aria-label="ההזמנה שלי"
          >
            <svg
              className="size-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
              aria-hidden
            >
              <path d="M9 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4" />
              <path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2" />
            </svg>
            <OrderBadge />
          </Link>
          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:text-brand-accent active:bg-white/5"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "סגור תפריט" : "פתח תפריט"}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? (
              <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M6 6l12 12M18 6 6 18" strokeLinecap="square" />
              </svg>
            ) : (
              <svg className="size-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="square" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-brand-ink/70 backdrop-blur-[2px] md:hidden"
            aria-label="סגור תפריט"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id="mobile-nav"
            className="fixed inset-x-0 top-[calc(3.5rem+env(safe-area-inset-top,0px))] z-50 border-b border-white/[0.08] bg-brand-ink px-4 py-4 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.8)] md:hidden"
            aria-label="ניווט נייד"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex min-h-12 items-center rounded-xl px-4 text-base font-medium text-zinc-200 transition-colors hover:bg-white/[0.05] hover:text-brand-accent active:bg-white/[0.08]"
                    onClick={() => setMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="mt-2 border-t border-white/[0.06] pt-2">
                <Link
                  href="/order"
                  className="relative flex min-h-12 items-center gap-2 rounded-xl bg-brand-accent/10 px-4 text-base font-semibold text-brand-accent-soft transition-colors hover:bg-brand-accent/15 active:bg-brand-accent/20"
                  onClick={() => setMenuOpen(false)}
                >
                  ההזמנה שלי
                  <OrderBadge />
                </Link>
              </li>
            </ul>
          </nav>
        </>
      )}
    </header>
  );
}
