"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { SITE } from "@/data/site";

const NAV_ITEMS = [
  { href: "/", label: "Accueil" },
  { href: "/boutique", label: "Boutique & Ateliers" },
  { href: "/horaires", label: "Horaires & Accès" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 bg-[var(--bg-chalk)]/95 backdrop-blur-sm border-b border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex flex-col leading-none shrink-0"
          aria-label={`${SITE.name} — Retour à l'accueil`}
        >
          <span className="font-editorial text-2xl sm:text-[1.7rem] font-medium tracking-tight text-[var(--ink)]">
            {SITE.name}
          </span>
          <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] mt-1">
            Saint-Hilaire-de-Riez
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm tracking-wide transition-colors py-1 border-b ${
                  active
                    ? "text-[var(--sage-dark)] border-[var(--sage)] font-medium"
                    : "text-[var(--muted)] border-transparent hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={SITE.phoneHref}
          className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-[var(--sage-dark)] border border-[var(--sage)]/40 bg-[var(--sage-soft)]/50 hover:bg-[var(--sage-soft)] px-4 py-2 rounded-full transition-colors whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{SITE.phoneDisplay}</span>
        </a>
      </div>

      {/* Compact secondary tab row on mobile */}
      <nav
        aria-label="Navigation mobile"
        className="md:hidden border-t border-[var(--border)]/70 px-4 flex items-center justify-between gap-1 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`text-xs py-2.5 px-2 whitespace-nowrap border-b-2 transition-colors ${
                active
                  ? "text-[var(--sage-dark)] border-[var(--sage)] font-medium"
                  : "text-[var(--muted)] border-transparent"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
