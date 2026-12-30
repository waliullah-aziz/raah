import { MapPin, Mountain, Search, ArrowLeft, Info } from 'lucide-react';
import { useLang, routeArrow } from '@/lib/i18n';
import { navigate } from '@/lib/router';
import { FALLBACK_CITIES, cityDisplayName, provinceDisplayName } from '@/lib/cities';
import { todayLocal } from '@/lib/dates';
import { cityFactByName, pickText } from '@/data/cityFacts';
import { storyByName } from '@/data/cityStories';
import { routeFactsForCity } from '@/data/routeFacts';
import { PageHero, SectionTitle } from '@/components/ContentBits';
import { Reveal } from '@/components/Reveal';
import { RouteLine } from '@/components/RouteLine';
import { CityScene, cityHasScene } from '@/components/CityScene';

const HUBS = ['Kabul', 'Herat', 'Kandahar', 'Mazar-i-Sharif'];

export function CityGuidePage({ cityId }: { cityId: string }) {
  const { t, lang } = useLang();
  const city = FALLBACK_CITIES.find((c) => c.id === cityId) ?? FALLBACK_CITIES[0];
  const fact = cityFactByName(city.name);
  const routes = routeFactsForCity(city.name);
  const today = todayLocal();

  // Keep exploring: same-province neighbours first, then the great hubs.
  const explore = [
    ...FALLBACK_CITIES.filter((c) => c.province === city.province && c.id !== city.id),
    ...FALLBACK_CITIES.filter((c) => HUBS.includes(c.name) && c.id !== city.id),
  ].filter((c, i, arr) => arr.findIndex((x) => x.id === c.id) === i).slice(0, 4);

  const hasScene = cityHasScene(city.name);
  // Search needs both ends: use this city's first researched route as
  // the prefilled pair; without one, the home search form is the honest
  // place to start.
  const searchFromHere = () => {
    const first = routes[0];
    if (first) {
      const otherName = first.fromName === city.name ? first.toName : first.fromName;
      const other = FALLBACK_CITIES.find((c) => c.name === otherName);
      if (other) {
        navigate({ name: 'search', fromCityId: city.id, toCityId: other.id, date: today });
        return;
      }
    }
    navigate({ name: 'home' });
  };
  const metaRow = (
    <div className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-sm text-[var(--text-secondary)]">
      <span className="flex items-center gap-2">
        <MapPin className="h-4 w-4 text-[var(--accent)]" />
        {t('content.province')}: <strong className="text-[var(--text-primary)]">{provinceDisplayName(city.province, lang)}</strong>
      </span>
      {fact && fact.elevationM !== null && (
        <span className="flex items-center gap-2">
          <Mountain className="h-4 w-4 text-[var(--accent)]" />
          {t('content.elevation')}: <strong dir="ltr" className="tabular text-[var(--text-primary)]">{fact.elevationM} m</strong>
        </span>
      )}
    </div>
  );
  const headerButtons = (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
      <button onClick={searchFromHere} className="btn-accent w-full sm:w-auto">
        <Search className="h-4 w-4" />
        {t('city.searchFrom', { city: cityDisplayName(city, lang) })}
      </button>
      <button
        onClick={() => navigate({ name: 'cities' })}
        className="flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-300 hover:scale-[1.03] sm:w-auto"
      >
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
        {t('city.allCities')}
      </button>
    </div>
  );

  return (
    <div>
      {hasScene ? (
        /* F3 — the guide's face: the wide landmark plate. Owner's order
           (2026-11-04): the photo keeps its place and its height, and
           NOTHING is written on it — the name, the description, the
           province/elevation row and the buttons all live BELOW the
           photo, on the page, where there is room to read them. The
           plate's bottom edge melts into the page with a short fade. */
        <>
          <section className="relative overflow-hidden border-b border-[var(--border-subtle)]">
            {/* Two renders of one plate: phones get the full plate (stretch)
                so no must-present detail is cropped off-screen; desktops
                get the taller cover plate, ground anchored. */}
            {/* ANIM-10 #7: the plate settles into its frame, once. */}
            <div className="plate-settle">
              <CityScene seed={city.name} idSuffix="m" className="block h-44 w-full sm:hidden" />
              <CityScene seed={city.name} cover idSuffix="d" className="hidden h-96 w-full sm:block" />
            </div>
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12"
              style={{ background: 'linear-gradient(to top, var(--bg-primary), transparent)' }}
            />
          </section>
          <div className="mx-auto max-w-5xl px-4 pt-7 sm:px-6 lg:px-8">
            <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              {cityDisplayName(city, lang)}
            </h1>
            {fact && (
              <p className="mt-2 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                {pickText(fact.knownFor, lang)}
              </p>
            )}
            {metaRow}
            {headerButtons}
          </div>
        </>
      ) : (
        <PageHero title={cityDisplayName(city, lang)} subtitle={fact ? pickText(fact.knownFor, lang) : undefined}>
          {metaRow}
          {headerButtons}
        </PageHero>
      )}

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {fact?.terminalNote && (
          <div className="card flex gap-3.5 p-5">
            <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--accent)]" />
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">{t('content.terminalNote')}</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">{pickText(fact.terminalNote, lang)}</p>
            </div>
          </div>
        )}

        {storyByName(city.name) && (
          <Reveal>
            <section className="mt-12">
              <SectionTitle>{t('city.letter', { city: cityDisplayName(city, lang) })}</SectionTitle>
              <div className="card mt-6 border-s-2 border-[var(--accent)]/45 p-6">
                <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">{pickText(storyByName(city.name)!, lang)}</p>
              </div>
            </section>
          </Reveal>
        )}

        <Reveal>
        <section className="mt-12">
          <SectionTitle>{t('city.routesFrom', { city: cityDisplayName(city, lang) })}</SectionTitle>
          {routes.length === 0 ? (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">{t('city.noRoutes')}</p>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {routes.map((r) => {
                const otherName = r.fromName === city.name ? r.toName : r.fromName;
                const other = FALLBACK_CITIES.find((c) => c.name === otherName);
                return (
                  <button
                    key={`${r.fromName}-${r.toName}`}
                    onClick={() => navigate({ name: 'routeDetail', fromName: city.name, toName: otherName })}
                    className="card card-lift group p-5 text-left press"
                  >
                    <p className="font-bold text-[var(--text-primary)]">
                      {cityDisplayName(city, lang)} {routeArrow(lang)} {other ? cityDisplayName(other, lang) : otherName}
                    </p>
                    <div className="mt-4">
                      <RouteLine from={cityDisplayName(city, lang)} to={other ? cityDisplayName(other, lang) : otherName} />
                    </div>
                    <p className="tabular mt-4 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-tertiary)]">
                      {t('content.approx')} {r.distanceKm} km · {t('content.approx')} {r.durationHours} {t('content.hours')}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </section>
        </Reveal>

        <Reveal>
        <section className="mt-14">
          <SectionTitle>{t('city.keepExploring')}</SectionTitle>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {explore.map((c) => {
              const f = cityFactByName(c.name);
              return (
                <button
                  key={c.id}
                  onClick={() => navigate({ name: 'city', cityId: c.id })}
                  className="card card-lift group p-5 text-left press"
                >
                  <h3 className="font-bold text-[var(--text-primary)]">{cityDisplayName(c, lang)}</h3>
                  <p className="mt-0.5 text-xs text-[var(--text-tertiary)]">{provinceDisplayName(c.province, lang)}</p>
                  {f && <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">{pickText(f.knownFor, lang)}</p>}
                </button>
              );
            })}
          </div>
        </section>
        </Reveal>
      </div>
    </div>
  );
}
