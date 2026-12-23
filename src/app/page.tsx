import Link from "next/link";
import { ArrowRight, MapPin, Phone, Star } from "lucide-react";
import { SITE } from "@/data/site";

export default function HomePage() {
  return (
    <div>
      {/* Bloc 1 : Hero éditorial */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[var(--sage-dark)] bg-[var(--sage-soft)] px-3 py-1.5 rounded-full">
              <Star className="w-3.5 h-3.5 fill-[var(--terracotta)] text-[var(--terracotta)]" aria-hidden="true" />
              <span>
                {SITE.googleRating}/5 · {SITE.googleReviewCount} avis Google
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-editorial text-4xl sm:text-5xl leading-[1.08] font-medium text-[var(--ink)]">
                Artisan fleuriste indépendant à Saint-Hilaire-de-Riez
              </h1>
              <p className="text-base text-[var(--muted)] leading-relaxed">
                {SITE.editorialQuote}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2 bg-[var(--sage)] hover:bg-[var(--sage-dark)] text-[var(--bg-card)] text-sm font-medium px-5 py-3 rounded-full transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{SITE.phoneDisplay}</span>
              </a>
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--sage)] text-[var(--ink)] text-sm font-medium px-5 py-3 rounded-full transition-colors"
              >
                <MapPin className="w-4 h-4 text-[var(--terracotta)]" aria-hidden="true" />
                <span>Itinéraire</span>
              </a>
            </div>

            <p className="text-xs text-[var(--muted)] pt-1">
              {SITE.streetAddress}, {SITE.postalCode} {SITE.city}
              <br />
              {SITE.scheduleSummary}
            </p>
          </div>

          <div className="lg:col-span-7">
            <figure>
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-linen)]">
                <img
                  src="/images/hero-bouquet-saison.jpg"
                  alt="Illustration éditoriale d'un bouquet de saison dans des tons crème, vert sauge et terracotta"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
              <figcaption className="text-[11px] text-[var(--muted)] mt-2 text-right">
                Visuel d&apos;illustration éditoriale — non contractuel
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Bloc 2 : La boutique en 3 repères */}
      <section className="section-rule bg-[var(--bg-linen)]/60">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--terracotta)]">
                Savoir-faire local
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-[var(--ink)] mt-1">
                Production vendéenne &amp; créations de saison
              </h2>
            </div>
            <Link
              href="/boutique"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--sage-dark)] hover:text-[var(--ink)] shrink-0"
            >
              <span>Voir la boutique</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6 space-y-2">
              <h3 className="font-editorial text-2xl text-[var(--ink)]">Fleurs &amp; bouquets</h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                Fleurs coupées et confections florales variées, en favorisant la production locale vendéenne.
              </p>
            </article>
            <article className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6 space-y-2">
              <h3 className="font-editorial text-2xl text-[var(--ink)]">Plantes &amp; décoration</h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                Plantes d&apos;intérieur, cache-pots et objets déco pour composer un cadeau ou habiller la maison.
              </p>
            </article>
            <article className="bg-[var(--bg-card)] border border-[var(--border)] rounded-xl p-6 space-y-2">
              <h3 className="font-editorial text-2xl text-[var(--ink)]">Ateliers &amp; livraisons</h3>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                Ateliers floraux, retrait en magasin, livraison locale et transmission via le réseau Interflora.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Bloc 3 : Bandeau pratique sobre */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 pt-12 sm:pt-16">
        <div className="border border-[var(--border)] bg-[var(--bg-card)] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--muted)]">
              Passer en boutique
            </p>
            <p className="font-editorial text-2xl sm:text-3xl text-[var(--ink)]">
              {SITE.streetAddress}, {SITE.city}
            </p>
            <p className="text-sm text-[var(--muted)]">
              Parking PMR · Entrée accessible PMR · Ouvert 7j/7
            </p>
          </div>
          <Link
            href="/horaires"
            className="inline-flex items-center justify-center gap-2 border border-[var(--sage)] text-[var(--sage-dark)] hover:bg-[var(--sage-soft)] text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
          >
            <span>Horaires &amp; accès</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
