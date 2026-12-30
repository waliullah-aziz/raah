import { useMemo, useState } from 'react';
import { Search, Clock, Milestone, ArrowRight } from 'lucide-react';
import { useLang, routeArrow } from '@/lib/i18n';
import { navigate } from '@/lib/router';
import { FALLBACK_CITIES, cityDisplayName } from '@/lib/cities';
import { ROUTE_FACTS } from '@/data/routeFacts';
import { PageHero } from '@/components/ContentBits';
import { RouteLine } from '@/components/RouteLine';
import { EmptyState } from '@/components/ui';

function cityByName(name: string) {
  return FALLBACK_CITIES.find((c) => c.name === name);
}

export function RoutesIndexPage() {
  const { t, lang } = useLang();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ROUTE_FACTS;
    return ROUTE_FACTS.filter((r) => {
      const from = cityByName(r.fromName);
      const to = cityByName(r.toName);
      const hay = [
        r.fromName, r.toName,
        from ? cityDisplayName(from, lang) : '', to ? cityDisplayName(to, lang) : '',
        from?.name_fa ?? '', to?.name_fa ?? '', from?.name_ps ?? '', to?.name_ps ?? '',
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }, [query, lang]);

  return (
    <div>
      <PageHero title={t('routes.title')} subtitle={t('routes.subtitle')}>
        <div className="relative mt-8 max-w-md">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('routes.searchPlaceholder')}
            className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-3 ps-10 pe-4 text-sm text-[var(--text-primary)] outline-none transition-colors placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent)]"
          />
        </div>
      </PageHero>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {filtered.length === 0 ? (
          <EmptyState icon={<Milestone className="h-10 w-10" />} title={t('routes.emptyTitle')} message={t('routes.emptyBody')} />
        ) : (
          <div className="cv-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((r, idx) => {
              const from = cityByName(r.fromName);
              const to = cityByName(r.toName);
              return (
                <button
                  key={`${r.fromName}-${r.toName}`}
                  onClick={() => navigate({ name: 'routeDetail', fromName: r.fromName, toName: r.toName })}
                  className="card card-lift spot group p-5 text-left animate-fade-in press"
                  style={{ animationDelay: `calc(var(--stagger-grid) * ${Math.min(idx, 6)})` }}
                >
                  <p className="font-bold text-[var(--text-primary)]">
                    {from ? cityDisplayName(from, lang) : r.fromName} {routeArrow(lang)} {to ? cityDisplayName(to, lang) : r.toName}
                  </p>
                  <div className="mt-4">
                    <RouteLine from={from ? cityDisplayName(from, lang) : r.fromName} to={to ? cityDisplayName(to, lang) : r.toName} />
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-tertiary)]">
                    <span className="flex items-center gap-1.5">
                      <Milestone className="h-3.5 w-3.5" />
                      {t('content.approx')} {r.distanceKm} km
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {t('content.approx')} {r.durationHours} {t('content.hours')}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[var(--text-tertiary)] transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </div>
                </button>
              );
            })}
          </div>
        )}
        <p className="mx-auto mt-12 max-w-xl text-center text-sm leading-relaxed text-[var(--text-tertiary)]">{t('routes.note')}</p>
      </div>
    </div>
  );
}
