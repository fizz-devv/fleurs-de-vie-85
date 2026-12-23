import type { Metadata } from "next";
import { ExternalLink, Phone } from "lucide-react";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Boutique & Ateliers",
  description:
    "Fleurs coupées, plantes, cache-pots, décoration, ateliers floraux, livraisons et accompagnement d'événements chez Fleurs de vie 85 à Saint-Hilaire-de-Riez.",
  alternates: {
    canonical: "/boutique",
  },
};

export default function BoutiquePage() {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 space-y-14">
      {/* Bloc 1 : Prestations en boutique */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[var(--terracotta)]">
              Boutique &amp; Ateliers
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-[var(--ink)] mt-1 leading-[1.08]">
              Ce que vous trouverez en magasin
            </h1>
            <p className="text-sm text-[var(--muted)] mt-3 leading-relaxed">
              Fleurs de vie 85 propose des confections florales variées en favorisant la production locale vendéenne.
            </p>
          </div>

          <ul className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
            {SITE.offerings.map((item) => (
              <li key={item.title} className="py-4">
                <h2 className="font-editorial text-2xl text-[var(--ink)]">{item.title}</h2>
                <p className="text-sm text-[var(--muted)] mt-1 leading-relaxed">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 space-y-5">
          <figure>
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-linen)]">
              <img
                src="/images/atelier-floral.jpg"
                alt="Illustration éditoriale d'une table d'atelier floral avec sécateur, ruban de lin et fleurs de saison"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <figcaption className="text-[11px] text-[var(--muted)] mt-2 text-right">
              Visuel d&apos;illustration éditoriale — ateliers sur renseignement en boutique
            </figcaption>
          </figure>

          <figure>
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-linen)]">
              <img
                src="/images/plantes-interieur.jpg"
                alt="Illustration éditoriale de plantes vertes et fleuries en pots terre cuite et céramique"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </figure>
        </div>
      </section>

      {/* Bloc 2 : Événements accompagnés */}
      <section className="section-rule pt-12">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.16em] text-[var(--sage-dark)]">
            Occasions &amp; cérémonies
          </p>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[var(--ink)] mt-1">
            Événements accompagnés
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SITE.events.map((event) => (
            <article
              key={event.label}
              className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-5"
            >
              <h3 className="font-editorial text-2xl text-[var(--ink)]">{event.label}</h3>
              <p className="text-sm text-[var(--muted)] mt-1.5 leading-relaxed">{event.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Bloc 3 : Commander ou livrer */}
      <section className="bg-[var(--bg-linen)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-editorial text-3xl text-[var(--ink)]">
            Retrait en boutique &amp; livraison locale
          </h2>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            Communes desservies autour de Saint-Hilaire-de-Riez :{" "}
            {SITE.deliveryTowns.join(", ")}. Pour connaître les disponibilités du jour, tarifs et dates d&apos;ateliers, appelez directement la boutique.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center gap-2 bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-[var(--bg-card)] text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>Appeler le {SITE.phoneDisplay}</span>
          </a>
          <a
            href={SITE.interfloraUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--sage)] text-[var(--ink)] text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
          >
            <span>Fiche Interflora ({SITE.interfloraRating}/5 · {SITE.interfloraReviewCount} avis)</span>
            <ExternalLink className="w-3.5 h-3.5 text-[var(--muted)]" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
