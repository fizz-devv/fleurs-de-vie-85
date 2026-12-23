import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { SITE } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[var(--bg-linen)] border-t border-[var(--border)] mt-16">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
          <div>
            <p className="font-editorial text-2xl text-[var(--ink)]">{SITE.name}</p>
            <p className="text-[var(--muted)] mt-2 leading-relaxed">
              Artisan fleuriste indépendant à {SITE.city}, membre du réseau Interflora.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)] mb-3">
              Coordonnées
            </p>
            <ul className="space-y-2 text-[var(--ink)]">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[var(--sage)] mt-0.5 shrink-0" aria-hidden="true" />
                <a
                  href={SITE.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--sage-dark)] underline underline-offset-4 decoration-[var(--border)]"
                >
                  {SITE.fullAddress}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[var(--sage)] shrink-0" aria-hidden="true" />
                <a href={SITE.phoneHref} className="hover:text-[var(--sage-dark)]">
                  {SITE.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)] mb-3">
              Navigation
            </p>
            <ul className="space-y-1.5">
              <li>
                <Link href="/" className="text-[var(--ink)] hover:text-[var(--sage-dark)]">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/boutique" className="text-[var(--ink)] hover:text-[var(--sage-dark)]">
                  Boutique &amp; Ateliers
                </Link>
              </li>
              <li>
                <Link href="/horaires" className="text-[var(--ink)] hover:text-[var(--sage-dark)]">
                  Horaires &amp; Accès
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="section-rule mt-10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[var(--muted)]">
          <p>
            © {SITE.name} · SIREN {SITE.siren} · {SITE.city}
          </p>
          <p>Maquette de présentation · Visuels d&apos;illustration éditoriale</p>
        </div>
      </div>
    </footer>
  );
}
