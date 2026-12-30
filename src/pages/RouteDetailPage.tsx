import { Search, Clock, Milestone, Route as RouteIcon, MapPin, Mountain } from 'lucide-react';
import { useLang, routeArrow } from '@/lib/i18n';
import { navigate } from '@/lib/router';
import { FALLBACK_CITIES, cityDisplayName, provinceDisplayName, stopDisplayName } from '@/lib/cities';
import { todayLocal } from '@/lib/dates';
import { cityFactByName, pickText } from '@/data/cityFacts';
import { routeFactFor } from '@/data/routeFacts';
import { PageHero, SectionTitle, FaqList } from '@/components/ContentBits';
import { RouteLine } from '@/components/RouteLine';
import { CityScene } from '@/components/CityScene';

function cityByName(name: string) {
  return FALLBACK_CITIES.find((c) => c.name === name);
}

export function RouteDetailPage({ fromName, toName }: { fromName: string; toName: string }) {
  const { t, lang } = useLang();
  const fromCity = cityByName(fromName);
  const toCity = cityByName(toName);
  const found = routeFactFor(fromName, toName);
  const fact = found?.fact;
  const stops = fact ? (found.reversed ? [...fact.stops].reverse() : fact.stops) : [];
  const destFact = cityFactByName(toName);
  const today = todayLocal();

  const goSearch = () => {
    if (fromCity && toCity) {
      navigate({ name: 'search', fromCityId: fromCity.id, toCityId: toCity.id, date: today });
    } else {
      navigate({ name: 'home' });
    }
  };

  const faqs = [1, 2, 3, 4].map((n) => ({
    q: t(`routeDetail.faq${n}q`),
    a: t(`routeDetail.faq${n}a`),
  }));

  return (
    <div>
      {/* The reading road (bible §11): a thin line at the page's edge
          that fills as you read, amber light at its head. Scroll-driven
          transform only, desktop only, hidden without SDA and in calm. */}
      <div aria-hidden="true" className="reading-road">
        <span className="reading-road-track" />
        <span className="reading-road-fill" />
        <span className="reading-road-light" />
      </div>
      <PageHero
        title={`${fromCity ? cityDisplayName(fromCity, lang) : fromName} ${routeArrow(lang)} ${toCity ? cityDisplayName(toCity, lang) : toName}`}
      >
        <div className="mt-8 max-w-lg">
          <RouteLine from={fromCity ? cityDisplayName(fromCity, lang) : fromName} to={toCity ? cityDisplayName(toCity, lang) : toName} animated />
        </div>
        <button onClick={goSearch} className="btn-accent mt-8">
          <Search className="h-4 w-4" />
          {t('routeDetail.searchBuses')}
        </button>
      </PageHero>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {fact ? (
          <>
            {/* Fact band */}
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="card p-5">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-[var(--text-tertiary)]">
                  <Milestone className="h-4 w-4" /> {t('routeDetail.distance')}
                </div>
                <p className="tabular mt-2 text-2xl font-bold text-[var(--text-primary)]">{t('content.approx')} {fact.distanceKm} km</p>
              </div>
              <div className="card p-5">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-[var(--text-tertiary)]">
                  <Clock className="h-4 w-4" /> {t('routeDetail.duration')}
                </div>
                <p className="tabular mt-2 text-2xl font-bold text-[var(--text-primary)]">{t('content.approx')} {fact.durationHours} {t('content.hours')}</p>
              </div>
              <div className="card p-5">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-[var(--text-tertiary)]">
                  <RouteIcon className="h-4 w-4" /> {t('routeDetail.highway')}
                </div>
                <p className="mt-2 text-base font-bold leading-snug text-[var(--text-primary)]">{pickText(fact.highway, lang)}</p>
              </div>
            </div>

            {/* About this journey */}
            <section className="mt-12">
              <SectionTitle>{t('routeDetail.aboutJourney')}</SectionTitle>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[var(--text-secondary)]">{pickText(fact.note, lang)}</p>
            </section>

            {/* Stops timeline */}
            <section className="mt-12">
              <SectionTitle>{t('routeDetail.stopsTitle')}</SectionTitle>
              {stops.length === 0 ? (
                <p className="mt-3 text-sm text-[var(--text-secondary)]">{t('routeDetail.noStops')}</p>
              ) : (
                <ol className="mt-6 space-y-0">
                  {[fromName, ...stops, toName].map((stopName, i, arr) => {
                    const c = cityByName(stopName);
                    const isEnd = i === 0 || i === arr.length - 1;
                    return (
                      <li key={`${stopName}-${i}`} className="relative flex gap-4 pb-6 last:pb-0">
                        {i < arr.length - 1 && <span className="absolute left-[7px] top-5 h-[calc(100%-14px)] w-px bg-gradient-to-b from-[var(--accent)]/50 to-[var(--route-glow)]/50" />}
                        <span className={`relative z-10 mt-1.5 h-[15px] w-[15px] flex-shrink-0 rounded-full border-2 ${isEnd ? 'border-[var(--route-glow)] bg-[var(--route-glow)]/30' : 'border-[var(--accent)] bg-[var(--bg-primary)]'}`} />
                        <div>
                          <p className={`text-sm ${isEnd ? 'font-bold text-[var(--text-primary)]' : 'font-medium text-[var(--text-secondary)]'}`}>
                            {stopDisplayName(stopName, lang)}
                          </p>
                          {c && <p className="text-xs text-[var(--text-tertiary)]">{provinceDisplayName(c.province, lang)}</p>}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}
              {/* The chapter's final sum: the real total stands ruled
                  under the last stop. Per-stop splits are not in the
                  researched facts, so none are invented here. */}
              {stops.length > 0 && (
                <p className="tabular mt-4 border-t border-[var(--border-subtle)] pt-3 text-xs font-medium tracking-wide text-[var(--text-tertiary)]">
                  {t('routeDetail.distance')}: {t('content.approx')} {fact.distanceKm} km
                </p>
              )}
            </section>

            {/* Along the way (return-visits Idea 4): the road's real
                intermediate towns as a strip of small cards, each opening
                that town's guide — discovery attached to a journey the
                visitor already cares about. Towns are the researched
                stops only; a stop with no guide entry renders as plain
                text, never as an invented link. Static, no loop, no blur. */}
            {stops.length > 0 && (
              <section className="mt-12">
                <SectionTitle>{t('routeDetail.alongWayTitle')}</SectionTitle>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">{t('routeDetail.alongWayHint')}</p>
                <div aria-hidden="true" className="mt-5 h-px bg-gradient-to-r from-[var(--accent)] to-[var(--route-glow)] rtl:bg-gradient-to-l" />
                <div className="w-reel-wrap">
                  <div className="w-reel mt-4 flex gap-3 overflow-x-auto pb-2">
                    {stops.map((stopName) => {
                    const c = cityByName(stopName);
                    const label = stopDisplayName(stopName, lang);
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
                    return c ? (
                      <button
                        key={stopName}
                        onClick={() => navigate({ name: 'city', cityId: c.id })}
                        className="card flex min-h-[44px] shrink-0 items-center gap-2.5 px-4 py-3 text-start transition-opacity hover:opacity-80"
                      >
                        {inner}
                      </button>
                    ) : (
                      <span key={stopName} className="card flex min-h-[44px] shrink-0 items-center gap-2.5 px-4 py-3">
                        {inner}
                      </span>
                    );
                  })}
                  </div>
                  <span aria-hidden="true" className="w-reel-cue rtl:-scale-x-100">→</span>
                </div>
              </section>
            )}
          </>
        ) : (
          <p className="max-w-3xl text-[15px] leading-relaxed text-[var(--text-secondary)]">{t('routeDetail.guideOnly')}</p>
        )}

        {/* Destination mini-guide */}
        {destFact && toCity && (
          <section className="mt-12">
            <SectionTitle>{t('routeDetail.destTitle', { city: cityDisplayName(toCity, lang) })}</SectionTitle>
            {/* The caravanserai gate: the destination's plate opens
                full-width above the facts, the heaviest weight on the
                page — arrival as doors opening, not a row ending. */}
            <div className="card mt-5 overflow-hidden">
              <span className="relative block">
                {/* Natural aspect, never cropped: a cover slice on this
                    wide band cut the minaret tops and the dome off the
                    Herat plate. The gate shows the whole plate. */}
                <CityScene seed={toName} className="block w-full" />
                <span className="absolute inset-x-0 bottom-0 flex items-end p-5 pt-10" style={{ background: 'linear-gradient(to top, rgba(5,8,16,0.82), transparent)' }}>
                  <span className="font-display text-lg font-bold tracking-tight text-white" style={{ textShadow: '0 1px 10px rgba(0,0,0,0.55)' }}>{cityDisplayName(toCity, lang)}</span>
                </span>
              </span>
              <div className="p-6">
              <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
                <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <MapPin className="h-4 w-4 text-[var(--accent)]" />
                  {t('content.province')}: <strong className="text-[var(--text-primary)]">{toCity.province}</strong>
                </span>
                {destFact.elevationM !== null && (
                  <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                    <Mountain className="h-4 w-4 text-[var(--accent)]" />
                    {t('content.elevation')}: <strong dir="ltr" className="tabular text-[var(--text-primary)]">{destFact.elevationM} m</strong>
                  </span>
                )}
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-primary)]">{t('content.knownFor')}: </span>
                {pickText(destFact.knownFor, lang)}
              </p>
              <button
                onClick={() => navigate({ name: 'city', cityId: toCity.id })}
                className="mt-4 text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
              >
                {t('routeDetail.destTitle', { city: cityDisplayName(toCity, lang) })} {routeArrow(lang)}
              </button>
              </div>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="mt-12">
          <SectionTitle>{t('routeDetail.faqTitle')}</SectionTitle>
          <div className="mt-5">
            <FaqList items={faqs} />
          </div>
        </section>

        <div className="mt-12 text-center">
          <button onClick={goSearch} className="btn-accent">
            <Search className="h-4 w-4" />
            {t('routeDetail.searchBuses')}
          </button>
        </div>
      </div>
    </div>
  );
}
