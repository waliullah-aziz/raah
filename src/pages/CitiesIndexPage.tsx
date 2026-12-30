import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, MapPin, Mountain } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { navigate } from '@/lib/router';
import { FALLBACK_CITIES, cityDisplayName, provinceDisplayName } from '@/lib/cities';
import { cityFactByName, pickText } from '@/data/cityFacts';
import { routeFactsForCity } from '@/data/routeFacts';
import { PageHero } from '@/components/ContentBits';
import { CityScene } from '@/components/CityScene';

export function CitiesIndexPage() {
  const { t, plural, lang } = useLang();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FALLBACK_CITIES;
    return FALLBACK_CITIES.filter((c) => {
      const hay = [c.name, c.province, c.name_fa ?? '', c.name_ps ?? '', cityDisplayName(c, lang), provinceDisplayName(c.province, 'fa'), provinceDisplayName(c.province, 'ps')].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }, [query, lang]);

  // The gazetteer (bible §13): entries grouped under hand-set
  // province headings, in first-appearance order — never an A–Z
  // rail, which would mean nothing in Dari and Pashto.
  const groups = useMemo(() => {
    const out: { province: string; cities: typeof FALLBACK_CITIES }[] = [];
    for (const c of filtered) {
      const g = out.find((g) => g.province === c.province);
      if (g) g.cities.push(c);
      else out.push({ province: c.province, cities: [c] });
    }
    return out;
  }, [filtered]);

  // Filtering settles the list with a soft 150 ms opacity crossfade
  // on the container only — no remount, no sliding, no bounce.
  const listRef = useRef<HTMLDivElement>(null);
  const firstList = useRef(true);
  useEffect(() => {
    if (firstList.current) {
      firstList.current = false;
      return;
    }
    const el = listRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (document.documentElement.classList.contains('calm')) return;
    el.animate([{ opacity: 0.45 }, { opacity: 1 }], { duration: 150, easing: 'ease-out' });
  }, [filtered]);

  return (
    <div>
      <PageHero title={t('cities.title')} subtitle={t('cities.subtitle')}>
        <div className="relative mt-8 max-w-md">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('cities.searchPlaceholder')}
            className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-3 ps-10 pe-4 text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)]"
          />
        </div>
        <p className="mt-4 text-xs font-medium text-[var(--text-tertiary)]">{plural('cities.cityCount', filtered.length)}</p>
      </PageHero>

      <div ref={listRef} className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* One continuous line of cards (owner's order 2026-11-04): the
            provinces no longer restart the grid — a province opens with
            a slim marker row in the same flow (F12: a marker is a row,
            never a card — a card carrying two lines reads as an unloaded
            box). Masonry columns, so a short row costs only its own
            height: no row is ever stretched into an empty box and no
            slot is ever left blank. */}
        <div className="cv-grid columns-1 gap-4 sm:columns-2 md:columns-3 xl:columns-4">
          {groups.flatMap((group) => [
            <div
              key={`p-${group.province}`}
              className="mb-4 flex break-inside-avoid items-center gap-3 px-1 py-2 animate-fade-in"
              aria-hidden="true"
            >
              <span className="font-display text-sm font-bold uppercase tracking-wide text-[var(--text-primary)]">{provinceDisplayName(group.province, lang)}</span>
              <span className="text-xs font-medium text-[var(--text-tertiary)]">{plural('cities.cityCount', group.cities.length)}</span>
              <span className="h-px flex-1 bg-[var(--border-subtle)]" />
              <span className="block h-px w-10 bg-gradient-to-r from-[var(--accent)] to-[var(--route-glow)] rtl:bg-gradient-to-l" />
            </div>,
            ...group.cities.map((city) => {
              const fact = cityFactByName(city.name);
              return (
              <button
                key={city.id}
                onClick={() => navigate({ name: 'city', cityId: city.id })}
                className="card card-lift spot group mb-4 block w-full break-inside-avoid overflow-hidden text-left animate-fade-in press"
              >
                <span className="relative block">
                  <CityScene seed={city.name} className="block h-24 w-full" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 pt-8" style={{ background: 'linear-gradient(to top, rgba(5,8,16,0.82), transparent)' }}>
                    <span className="font-display text-base font-bold tracking-tight text-white" style={{ textShadow: '0 1px 10px rgba(0,0,0,0.55)' }}>{cityDisplayName(city, lang)}</span>
                  </span>
                </span>
                <span className="block p-5 pt-4">
                  <span className="flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
                    <MapPin className="h-3 w-3" /> {provinceDisplayName(city.province, lang)}
                  </span>
                  {fact && (
                    <span className="mt-2 line-clamp-2 block text-sm leading-relaxed text-[var(--text-secondary)]">{pickText(fact.knownFor, lang)}</span>
                  )}
                  {fact && (fact.elevationM !== null || routeFactsForCity(city.name).length > 0) && (
                    <span className="tabular mt-3 flex items-center gap-2 text-[11px] font-medium tracking-wide text-[var(--text-tertiary)]">
                      {fact.elevationM !== null && <span dir="ltr" className="flex items-center gap-1"><Mountain className="h-3 w-3" /> {fact.elevationM.toLocaleString()} m</span>}
                      {fact.elevationM !== null && routeFactsForCity(city.name).length > 0 && <span aria-hidden="true" className="text-[var(--accent)]">·</span>}
                      {routeFactsForCity(city.name).length > 0 && <span>{plural('home.journeysCount', routeFactsForCity(city.name).length)}</span>}
                    </span>
                  )}
                </span>
              </button>
              );
            }),
          ])}
        </div>
      </div>
    </div>
  );
}
