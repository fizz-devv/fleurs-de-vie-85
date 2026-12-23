import type { Metadata } from "next";
import { Accessibility, ExternalLink, MapPin, Phone } from "lucide-react";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Horaires & Accès",
  description:
    "Horaires d'ouverture, adresse 34 Rue Georges Clemenceau à Saint-Hilaire-de-Riez, téléphone et accès PMR de Fleurs de vie 85.",
  alternates: {
    canonical: "/horaires",
  },
};

export default function HorairesPage() {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-12">
      {/* En-tête */}
      <section className="space-y-2 max-w-2xl">
        <p className="text-xs uppercase tracking-[0.16em] text-[var(--terracotta)]">
          Infos pratiques
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[var(--ink)] leading-[1.08]">
          Horaires &amp; Accès
        </h1>
        <p className="text-sm text-[var(--muted)] leading-relaxed">
          Retrouvez la boutique au cœur de Saint-Hilaire-de-Riez, au 34 Rue Georges Clemenceau.
        </p>
      </section>

      {/* Bloc 1 & 2 : Horaires + Adresse & Google Maps */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 space-y-5">
          <h2 className="font-editorial text-3xl text-[var(--ink)]">Horaires d&apos;ouverture</h2>
          <dl className="divide-y divide-[var(--border)] text-sm">
            {SITE.schedule.map((row) => (
              <div key={row.day} className="py-2.5 flex items-center justify-between gap-4">
                <dt className="text-[var(--ink)] font-medium">{row.day}</dt>
                <dd className="text-[var(--muted)] tabular-nums">{row.hours}</dd>
              </div>
            ))}
          </dl>
          <p className="text-xs text-[var(--muted)] leading-relaxed bg-[var(--bg-linen)] rounded-lg p-3">
            {SITE.scheduleNote}
          </p>
        </div>

        <div className="bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <h2 className="font-editorial text-3xl text-[var(--ink)]">Adresse &amp; Contact</h2>

            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[var(--terracotta)] mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[var(--ink)]">{SITE.name}</p>
                  <p className="text-[var(--muted)]">{SITE.streetAddress}</p>
                  <p className="text-[var(--muted)]">
                    {SITE.postalCode} {SITE.city}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[var(--sage)] shrink-0" aria-hidden="true" />
                <a
                  href={SITE.phoneHref}
                  className="font-medium text-[var(--ink)] hover:text-[var(--sage-dark)]"
                >
                  {SITE.phoneDisplay}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Accessibility className="w-4 h-4 text-[var(--sage)] mt-0.5 shrink-0" aria-hidden="true" />
                <p className="text-[var(--muted)]">{SITE.accessibility.join(" · ")}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={SITE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-[var(--bg-card)] text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
            >
              <span>Ouvrir dans Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-chalk)] hover:border-[var(--sage)] text-[var(--ink)] text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Appeler</span>
            </a>
          </div>
        </div>
      </section>

      {/* Bloc 3 : Mentions légales synthétiques */}
      <section className="section-rule pt-8 text-xs text-[var(--muted)] grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <p className="uppercase tracking-[0.12em] text-[var(--ink)]/70 mb-1">Établissement</p>
          <p>{SITE.name} — {SITE.legalForm}</p>
        </div>
        <div>
          <p className="uppercase tracking-[0.12em] text-[var(--ink)]/70 mb-1">Identification</p>
          <p>SIREN {SITE.siren} · SIRET {SITE.siret}</p>
        </div>
        <div>
          <p className="uppercase tracking-[0.12em] text-[var(--ink)]/70 mb-1">Réseaux &amp; E-mail</p>
          <p>Réseaux sociaux &amp; e-mail à renseigner après confirmation.</p>
        </div>
      </section>
    </div>
  );
}
