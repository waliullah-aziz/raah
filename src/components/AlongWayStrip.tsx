import { useLang } from '@/lib/i18n';
import { navigate } from '@/lib/router';
import { FALLBACK_CITIES, cityDisplayName, provinceDisplayName, stopDisplayName } from '@/lib/cities';
import type { City } from '@/lib/types';
import { cityFactByName, pickText } from '@/data/cityFacts';
import { routeFactFor } from '@/data/routeFacts';

/**
 * Along the way (return-visits Idea 4, second half): the search-results
 * twin of the route guide's strip. The route's real intermediate towns,
 * in travel order, as small cards that open that town's guide — plus the
 * destination's known-for line, so the strip ends in arrival, not in a
 * list. Static, no loop, no blur; the same card grammar as the guide
 * strip. A stop with no guide entry renders as plain text, never as an
 * invented link. Imported lazily by SearchPage so the route/city fact
 * data never rides the first-load index chunk.
 */
export function AlongWayStrip({ fromName, toName, cities }: { fromName: string; toName: string; cities: City[] }) {
  const { t, lang } = useLang();
  const found = routeFactFor(fromName, toName);
  if (!found) return null;
  const stops = found.reversed ? [...found.fact.stops].reverse() : found.fact.stops;
  if (stops.length === 0) return null;

  // The live city list can be partial (a failed or filtered fetch); the
  // built-in list is the fallback, so a town never loses its guide link
  // just because the live list has not landed yet.
  const cityByName = (name: string) =>
    cities.find((c) => c.name === name) ?? FALLBACK_CITIES.find((c) => c.name === name);
  const dest = cityByName(toName);
  const destFact = cityFactByName(toName);

  return (
    <section className="mt-8">
      <h2 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">{t('routeDetail.alongWayTitle')}</h2>
      <p className="mt-3 text-sm text-[var(--text-secondary)]">{t('routeDetail.alongWayHint')}</p>
      <div aria-hidden="true" className="mt-5 h-px bg-gradient-to-r from-[var(--accent)] to-[var(--route-glow)] rtl:bg-gradient-to-l" />
      {/* Reel (motion-0014 L6/L14, run 52): stops snap to whole cards,
          with a one-shot beckon chevron at the inline-end edge. */}
      <div className="w-reel-wrap">
        <div className="w-reel mt-4 flex gap-3 overflow-x-auto pb-2">
        {stops.map((stopName, idx) => {
          const c = cityByName(stopName);
          // The gazetteer in cities.ts: a city stop shows its city name,
          // a town stop its Dari/Pashto name, anything else stands in
          // English — never a Latin name inside a Dari/Pashto UI.
          const label = stopDisplayName(stopName, lang, cities);
          const inner = (
            <>
              <span className="h-2 w-2 flex-shrink-0 rounded-full bg-[var(--accent)]" />
              <span>
                <span className="block text-sm font-semibold text-[var(--text-primary)]">{label}</span>
                {c && <span className="block text-xs text-[var(--text-tertiary)]">{provinceDisplayName(c.province, lang)}</span>}
              </span>
              {c && <span aria-hidden="true" className="inline-block text-sm text-[var(--accent)] rtl:-scale-x-100">→</span>}
            </>
          );
          /* ANIM-10 #10: each stop glides in along the road in travel
             order (stagger capped at the house max), then rests. */
          const glideStyle = { animationDelay: `calc(var(--stagger-list) * ${Math.min(idx, 6)})` };
          return c ? (
            <button
              key={stopName}
              onClick={() => navigate({ name: 'city', cityId: c.id })}
              className="strip-glide card flex min-h-[44px] shrink-0 items-center gap-2.5 px-4 py-3 text-start transition-opacity hover:opacity-80"
              style={glideStyle}
            >
              {inner}
            </button>
          ) : (
            <span key={stopName} className="strip-glide card flex min-h-[44px] shrink-0 items-center gap-2.5 px-4 py-3" style={glideStyle}>
              {inner}
            </span>
          );
        })}
        </div>
        <span aria-hidden="true" className="w-reel-cue rtl:-scale-x-100">→</span>
      </div>
      {destFact && (
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">
            {dest ? cityDisplayName(dest, lang) : toName} — {t('content.knownFor')}:{' '}
          </span>
          {pickText(destFact.knownFor, lang)}
        </p>
      )}
    </section>
  );
}
