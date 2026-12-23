import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { SITE } from "@/data/site";

export function MobileActionBar() {
  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 md:hidden bg-[var(--bg-card)]/95 backdrop-blur-md border-t border-[var(--border)] px-3 py-2.5"
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <div className="grid grid-cols-3 gap-2">
        <a
          href={SITE.phoneHref}
          className="flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-lg bg-[var(--sage)] text-[var(--bg-card)] text-xs font-medium active:bg-[var(--sage-dark)] transition-colors"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          <span>Appeler</span>
        </a>
        <a
          href={SITE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-lg border border-[var(--border)] bg-[var(--bg-chalk)] text-[var(--ink)] text-xs font-medium transition-colors"
        >
          <MapPin className="w-4 h-4 text-[var(--terracotta)]" aria-hidden="true" />
          <span>Itinéraire</span>
        </a>
        <Link
          href="/horaires"
          className="flex flex-col items-center justify-center gap-1 py-2 px-2 rounded-lg border border-[var(--border)] bg-[var(--bg-chalk)] text-[var(--ink)] text-xs font-medium transition-colors"
        >
          <Clock className="w-4 h-4 text-[var(--sage)]" aria-hidden="true" />
          <span>Horaires</span>
        </Link>
      </div>
    </div>
  );
}
