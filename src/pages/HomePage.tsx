import { Bus, MapPin, Shield, Calendar, Search, ArrowRight, ArrowLeftRight, Clock, Building2, Users, Repeat, ChevronDown, ChevronLeft, ChevronRight, TrendingUp, Compass, Lightbulb } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { City, Company } from '@/lib/types';
import { fetchCities, fetchCompanies, fetchTrips, formatAFN, formatDuration, uiDateLocale } from '@/lib/api';
import { navigate } from '@/lib/router';
import { useLang } from '@/lib/i18n';
import { DateEcho, EmptyState, CompanyRating } from '@/components/ui';
import { FALLBACK_CITIES, cityDisplayName, provinceDisplayName } from '@/lib/cities';
import { todayLocal } from '@/lib/dates';
import { cityFactByName, pickText } from '@/data/cityFacts';
import { ROUTE_FACTS, routeFactsForCity } from '@/data/routeFacts';
import { CityScene } from '@/components/CityScene';
import { SceneSearch, SceneBus, SceneSeats, SceneTicket } from '@/components/StepScenes';
import { GirihPattern } from '@/components/GirihPattern';
import { WORLD_COUNTS } from '@/lib/world/siteFacts.generated';
import { Reveal } from '@/components/Reveal';
import { markIntroDoor, prefetchMarkAssets } from '@/lib/world/introDoor';

const HERO_ROUTES: [string, string][] = [
  ['Kabul', 'Mazar-i-Sharif'],
  ['Herat', 'Kandahar'],
  ['Kabul', 'Herat'],
  ['Jalalabad', 'Kabul'],
  ['Kunduz', 'Kabul'],
  ['Herat', 'Mazar-i-Sharif'],
  ['Kandahar', 'Kabul'],
  ['Bamyan', 'Kabul'],
];

interface PopularRoute {
  fromCityId: string;
  toCityId: string;
  fromCity: City;
  toCity: City;
  duration: number;
  minFare: number;
  tripCount: number;
}

/* Explore Afghanistan — the rotating stage (owner order 2026-11-04):
   the six city cards no longer stand in one crowded grid to be read
   all at once. One city holds the centre and is read in full; its
   neighbours wait at the sides, turned in perspective and dimmed,
   and the stage slowly rotates on its own. The city plates are
   untouched — only the way a visitor meets them changes.
   Motion law: transform + opacity only, the house expo curve.
   Rotation pauses off-screen, on hover/touch, while the page is
   scrolling, and never runs in the calm tier or reduced motion. */
const EXPLORE_CITIES = ['Kabul', 'Herat', 'Kandahar', 'Mazar-i-Sharif', 'Bamyan', 'Jalalabad'];

function ExploreStage() {
  const { plural, lang, dir } = useLang();
  const rtl = dir === 'rtl';
  const items = EXPLORE_CITIES.flatMap((name) => {
    const city = FALLBACK_CITIES.find((c) => c.name === name);
    const fact = cityFactByName(name);
    return city && fact ? [{ city, fact }] : [];
  });
  const n = items.length;
  const [active, setActive] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const inViewRef = useRef(false);
  const lastTouchRef = useRef(0);
  const dragRef = useRef<{ x: number } | null>(null);
  const suppressRef = useRef(0);

  const goTo = (i: number) => {
    lastTouchRef.current = Date.now();
    setActive(((i % n) + n) % n);
  };
  const go = (d: number) => goTo(active + d);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || n === 0) return;
    const io = new IntersectionObserver((es) => { inViewRef.current = es[0].isIntersecting; }, { threshold: 0.3 });
    io.observe(el);
    const calm = document.documentElement.classList.contains('calm')
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) return () => io.disconnect();
    const id = window.setInterval(() => {
      if (!inViewRef.current || pausedRef.current || document.hidden) return;
      if (document.documentElement.classList.contains('is-scrolling')) return;
      if (Date.now() - lastTouchRef.current < 9000) return;
      setActive((a) => (a + 1) % n);
    }, 4200);
    return () => { io.disconnect(); window.clearInterval(id); };
  }, [n]);

  if (n === 0) return null;
  const sign = rtl ? -1 : 1;

  return (
    <div
      ref={stageRef}
      className="relative overflow-hidden"
      onPointerEnter={() => { pausedRef.current = true; }}
      onPointerLeave={() => { pausedRef.current = false; dragRef.current = null; }}
      onPointerDown={(e) => { pausedRef.current = true; dragRef.current = { x: e.clientX }; }}
      onPointerUp={(e) => {
        pausedRef.current = false;
        const d = dragRef.current;
        dragRef.current = null;
        if (!d) return;
        const dx = e.clientX - d.x;
        if (Math.abs(dx) > 42) {
          suppressRef.current = Date.now();
          go((dx < 0 ? 1 : -1) * sign);
        }
      }}
    >
      <div className="relative mx-auto h-[332px] max-w-3xl sm:h-[372px]" style={{ perspective: '1200px' }}>
        {items.map(({ city, fact }, i) => {
          let o = i - active;
          if (o > n / 2) o -= n;
          if (o < -n / 2) o += n;
          const abs = Math.abs(o);
          const journeys = routeFactsForCity(city.name).length;
          return (
            <button
              key={city.name}
              type="button"
              aria-label={cityDisplayName(city, lang)}
              tabIndex={o === 0 ? 0 : -1}
              aria-hidden={abs > 2}
              onClick={() => {
                if (Date.now() - suppressRef.current < 350) return;
                if (o === 0) navigate({ name: 'city', cityId: city.id });
                else goTo(i);
              }}
              className="card spot group absolute top-0 overflow-hidden text-left"
              style={{
                left: '50%',
                width: 'min(520px, 85%)',
                zIndex: 30 - abs * 10,
                opacity: abs === 0 ? 1 : abs === 1 ? 0.55 : abs === 2 ? 0.22 : 0,
                pointerEvents: abs <= 2 ? 'auto' : 'none',
                transform: `translateX(-50%) translateX(${o * 76 * sign}%) scale(${1 - abs * 0.15}) rotateY(${-o * 15 * sign}deg)`,
                transition: 'transform 700ms var(--ease-expo), opacity 700ms ease',
              }}
            >
              <span className="relative block">
                <CityScene seed={city.name} className="block h-40 w-full sm:h-44" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 pt-9" style={{ background: 'linear-gradient(to top, rgba(5,8,16,0.82), transparent)' }}>
                  <span className="font-display text-lg font-bold tracking-tight text-white" style={{ textShadow: '0 1px 10px rgba(0,0,0,0.55)' }}>{cityDisplayName(city, lang)}</span>
                  {/* F1: the province label adds nothing when it repeats the city name — hide it there, keep it where it differs. */}
                  {city.province !== city.name && (
                    <span className="text-xs font-medium text-white/75">{provinceDisplayName(city.province, lang)}</span>
                  )}
                </span>
              </span>
              <span className="block p-5 pt-4" style={{ opacity: o === 0 ? 1 : 0, transition: 'opacity 350ms ease' }}>
                <span className="line-clamp-2 block text-sm leading-relaxed text-[var(--text-secondary)]">{pickText(fact.knownFor, lang)}</span>
                <span className="tabular mt-3 flex items-center gap-2 text-[11px] font-medium tracking-wide text-[var(--text-tertiary)]">
                  {fact.elevationM !== null && <span dir="ltr">{fact.elevationM.toLocaleString()} m</span>}
                  {fact.elevationM !== null && journeys > 0 && <span aria-hidden="true" className="text-[var(--accent)]">·</span>}
                  {journeys > 0 && <span>{plural('home.journeysCount', journeys)}</span>}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <div className="mt-1 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous city"
          onClick={() => go(-1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
        >
          <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
        </button>
        <div className="flex items-center gap-2">
          {items.map(({ city }, i) => (
            <button
              key={city.name}
              type="button"
              aria-label={cityDisplayName(city, lang)}
              onClick={() => goTo(i)}
              className={i === active
                ? 'h-2 w-6 rounded-full transition-all duration-500'
                : 'h-2 w-2 rounded-full bg-white/25 transition-all duration-500 hover:bg-white/45'}
              style={i === active ? { background: 'var(--route-glow)' } : undefined}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next city"
          onClick={() => go(1)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
        >
          <ChevronRight className="h-5 w-5 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
}

// Recent searches (return-visit pattern): the passenger's own last
// searches, kept on this device only, so coming back to book the same
// road takes one tap instead of refilling the form. Stored by city NAME
// so the entry survives the fallback→live city-id remap; ids are
// resolved again at render time.
type RecentSearch = { fromName: string; toName: string; date: string };
const RECENT_KEY = 'raah-recent-searches';
function loadRecentSearches(): RecentSearch[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((r): r is RecentSearch => !!r && typeof r === 'object'
        && typeof (r as RecentSearch).fromName === 'string'
        && typeof (r as RecentSearch).toName === 'string'
        && typeof (r as RecentSearch).date === 'string')
      .slice(0, 3);
  } catch { return []; }
}
function saveRecentSearch(entry: RecentSearch) {
  try {
    const rest = loadRecentSearches().filter((r) => !(r.fromName === entry.fromName && r.toName === entry.toName));
    localStorage.setItem(RECENT_KEY, JSON.stringify([entry, ...rest].slice(0, 3)));
  } catch { /* storage unavailable (private mode) — recents are a convenience, never a blocker */ }
}

export function HomePage() {
  const { t, plural, lang } = useLang();
  // The world band's counts are computed at build time into the
  // generated module (Gate G4) — never typed here.
  // DETAILS PASS (2026-11-28): the band counts render through the
  // app's Afghan locale (api.ts uiDateLocale — fa-AF, Latin digits,
  // the register every fare and date on the site already uses);
  // the old fa-IR literal printed Iranian-style Eastern digits.
  const loc = uiDateLocale(lang);
  const bandTitle = t('world.homeBandTitle', {
    stories: (WORLD_COUNTS?.stories ?? 0).toLocaleString(loc),
    photos: (WORLD_COUNTS?.photos ?? 0).toLocaleString(loc),
  });
  const [recentSearches] = useState<RecentSearch[]>(loadRecentSearches);
  // First paint never waits on the database: the city list starts from the
  // built-in fallback list and is swapped for the live rows when they land
  // (stale-while-revalidate). Companies and popular routes load in parallel
  // and each section renders when its own data arrives.
  const [cities, setCities] = useState<City[]>(FALLBACK_CITIES);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [popularRoutes, setPopularRoutes] = useState<PopularRoute[]>([]);

  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [date, setDate] = useState(todayLocal());
  const [returnDate, setReturnDate] = useState('');
  const [roundTrip, setRoundTrip] = useState(false);
  const [passengers, setPassengers] = useState(1);
  const [showPassengers, setShowPassengers] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Border beam: the travelling light pauses whenever the search
  // card is off-screen — beauty never taxes a phone that isn't
  // looking at it.
  const searchFormRef = useRef<HTMLFormElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  // THE WORLD'S DOOR WARM-UP (owner's screen recording,
  // 2026-12-01): this page carries the «Explore About
  // Afghanistan» card below. While the visitor reads bus routes,
  // the world intro's liquid assets (shader chunk + processed
  // texture) warm into the HTTP cache at idle, so the tap lands
  // on a ready intro instead of a race the veil always lost.
  // WebGL2-gated and session-aware inside the helper; prefetch
  // only — no behaviour on this side changes.
  useEffect(() => {
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(() => prefetchMarkAssets(), { timeout: 3000 });
      return () => w.cancelIdleCallback?.(id);
    }
    const id = window.setTimeout(prefetchMarkAssets, 1500);
    return () => window.clearTimeout(id);
  }, []);
  useEffect(() => {
    const el = stepsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) el.classList.toggle('anim-offscreen', !e.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const form = searchFormRef.current;
    if (!form || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          form.classList.toggle('beam-offscreen', !e.isIntersecting);
        }
      },
      { threshold: 0.05 },
    );
    io.observe(form);
    return () => io.disconnect();
  }, []);

  // Hero route line rotates through pairs from across the whole country —
  // RAAH is for all of Afghanistan, not one route.
  const [heroIdx, setHeroIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setHeroIdx((i) => (i + 1) % HERO_ROUTES.length), 3500);
    return () => clearInterval(id);
  }, []);

  // Popular routes over the core hub network. Every pair is fetched in
  // PARALLEL — the old version awaited pairs one by one in nested loops,
  // a sequential waterfall that took seconds on Afghan connections.
  const buildPopularRoutes = async (realCities: City[], isAlive: () => boolean) => {
    const HUB_NAMES = ['Kabul', 'Herat', 'Kandahar', 'Mazar-i-Sharif', 'Jalalabad', 'Kunduz', 'Bamyan', 'Ghazni', 'Maimana', 'Pul-e-Khumri'];
    const hubs = realCities.filter((c) => HUB_NAMES.includes(c.name));
    if (hubs.length < 2) return;
    const today = todayLocal();
    const jobs: Promise<PopularRoute | null>[] = [];
    for (let i = 0; i < hubs.length; i++) {
      for (let j = 0; j < hubs.length; j++) {
        if (i === j) continue;
        const from = hubs[i];
        const to = hubs[j];
        jobs.push(
          fetchTrips(from.id, to.id, today)
            .then((trips) =>
              trips.length === 0
                ? null
                : {
                    fromCityId: from.id,
                    toCityId: to.id,
                    fromCity: from,
                    toCity: to,
                    duration: trips[0].route?.duration_minutes ?? 300,
                    minFare: Math.min(...trips.map((tr) => tr.fare)),
                    tripCount: trips.length,
                  }
            )
            .catch(() => null)
        );
      }
    }
    const found = (await Promise.all(jobs)).filter((r): r is PopularRoute => r !== null);
    if (isAlive()) {
      setPopularRoutes(found.sort((a, b) => b.tripCount - a.tripCount).slice(0, 6));
    }
  };

  // Cities — swap the fallback list for the live one when it arrives.
  useEffect(() => {
    let alive = true;
    fetchCities()
      .then((real) => {
        if (!alive || real.length === 0) return;
        setCities(real);
        // A city picked from the fallback list carries a fallback id —
        // remap the pending selection to the real row with the same name.
        const remap = (sel: string) => {
          const fb = FALLBACK_CITIES.find((c) => c.id === sel);
          if (!fb) return sel;
          return real.find((c) => c.name === fb.name)?.id ?? sel;
        };
        setFromCity((prev) => remap(prev));
        setToCity((prev) => remap(prev));
        void buildPopularRoutes(real, () => alive);
      })
      .catch(() => { /* the fallback list stays on screen */ });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Companies — independent fetch; the section fills in when it lands.
  useEffect(() => {
    let alive = true;
    fetchCompanies()
      .then((co) => { if (alive) setCompanies(co); })
      .catch(() => { /* the section keeps its empty state */ });
    return () => { alive = false; };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fromCity || !toCity || fromCity === toCity) return;
    const fromName = (cities.find((c) => c.id === fromCity) ?? FALLBACK_CITIES.find((c) => c.id === fromCity))?.name;
    const toName = (cities.find((c) => c.id === toCity) ?? FALLBACK_CITIES.find((c) => c.id === toCity))?.name;
    if (fromName && toName) saveRecentSearch({ fromName, toName, date });
    navigate({
      name: 'search',
      fromCityId: fromCity,
      toCityId: toCity,
      date,
      returnDate: roundTrip ? returnDate : undefined,
      passengers,
    });
  };

  // ANIM-10 #4: each swap re-keys the icon, replaying its half-turn.
  const [swapSpinKey, setSwapSpinKey] = useState(0);
  const swapCities = () => {
    setFromCity(toCity);
    setToCity(fromCity);
    setSwapSpinKey((k) => k + 1);
  };

  // Hero route line — rotating pair, resolved against the real city list
  // when it has loaded (names match the seeded cities; fallback is the pair).
  // The built-in list is the second lookup so the line never falls back to
  // a raw English name in Dari/Pashto if the live list is ever partial.
  const [heroPairFrom, heroPairTo] = HERO_ROUTES[heroIdx];
  const heroFromCity = cities.find((c) => c.name === heroPairFrom)
    ?? FALLBACK_CITIES.find((c) => c.name === heroPairFrom);
  const heroToCity = cities.find((c) => c.name === heroPairTo)
    ?? FALLBACK_CITIES.find((c) => c.name === heroPairTo);
  const heroFrom = heroFromCity ? cityDisplayName(heroFromCity, lang) : heroPairFrom;
  const heroTo = heroToCity ? cityDisplayName(heroToCity, lang) : heroPairTo;

  const faqs = [
    { q: t('home.faq1Q'), a: t('home.faq1A') },
    { q: t('home.faq2Q'), a: t('home.faq2A') },
    { q: t('home.faq3Q'), a: t('home.faq3A') },
    { q: t('home.faq4Q'), a: t('home.faq4A') },
    { q: t('home.faq5Q'), a: t('home.faq5A') },
    { q: t('home.faq6Q'), a: t('home.faq6A') },
  ];

  /* Quick chips + marquee pairs, resolved against the loaded cities so
     the names localize and the taps land on real searches. */
  const cityByName = (name: string) => cities.find((c) => c.name === name);
  const resolvePairs = (pairs: [string, string][]) =>
    pairs
      .map(([a, b]) => {
        const from = cityByName(a);
        const to = cityByName(b);
        return from && to ? { from, to } : null;
      })
      .filter((p): p is { from: City; to: City } => p !== null);
  const chipPairs = resolvePairs([
    ['Kabul', 'Herat'],
    ['Kabul', 'Mazar-i-Sharif'],
    ['Herat', 'Kandahar'],
  ]);
  const marqueePairs = resolvePairs([
    ['Kabul', 'Herat'],
    ['Kabul', 'Mazar-i-Sharif'],
    ['Kabul', 'Kandahar'],
    ['Herat', 'Kandahar'],
    ['Kabul', 'Jalalabad'],
    ['Mazar-i-Sharif', 'Kabul'],
    ['Herat', 'Mazar-i-Sharif'],
    ['Kandahar', 'Herat'],
  ]);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          {/* The girih floor, oversized so it can lag the scroll
              (sda-drift-pattern) without ever exposing an edge */}
          <div aria-hidden className="sda-drift-pattern absolute -inset-10">
            <GirihPattern className="h-full w-full text-[var(--accent)] opacity-[0.05]" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)]/60 via-[var(--bg-primary)]/80 to-[var(--bg-primary)]" />
          {/* Layered glow (Design v2): pure radial gradients, masked to the band.
              Butter Pass: sda-drift gives the band a 12px scroll-locked parallax
              where CSS scroll-driven animations exist; static elsewhere. */}
          <div className="hero-glow sda-drift absolute inset-0" />
        </div>

        {/* S6-14 fold budget (390×844): the hero stack + search card
            are tightened on the 8pt scale so the Search button lands
            fully above the fold on a phone — the site's one core
            action must not need a scroll. Desktop keeps its air
            (sm:pt-24 / lg:pt-28, sm:p-8, lg:gap-4). 2026-11-30 pass:
            the reserve rule — the stack must end nav-height + ≥8px
            above the bottom nav, sized for the TALLEST language
            (Dari's 3-line Shamsi echo), not the English one. The
            buy-back is spacing only, measured per element (echo
            leading snug, pt/mt/gap/padding trims); no type size or
            tracking was touched for any script. Queued alternative
            (not taken): move the trust line inside the card above
            the CTA — it drops the Search button ~29px in Dari and
            redesigns the card on every breakpoint; a design pass
            may revisit it, with the button position re-gated. */}
        <div className="relative mx-auto max-w-7xl px-4 pt-2 pb-12 sm:px-6 sm:pt-24 lg:px-8 lg:pt-28">
          <div className="hero-copy mx-auto max-w-3xl text-center">
            <div className="mb-0.5 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--glass-bg)] px-4 py-1 text-sm font-medium text-[var(--text-secondary)] backdrop-blur-md animate-fade-in">
              <span className="flex h-2 w-2 rounded-full bg-[var(--success)] animate-pulse" />
              {t('hero.badge')}
            </div>
            {/* B-01: the base size drops a step (5xl → 4xl) — in
                Dari the title wrapped to four lines at 5xl and the
                stack pushed the Search button under the floating
                nav pill; 4xl keeps the fold budget the S6-14 note
                promises. sm/lg sizes are untouched. */}
            <h1 className="font-display text-balance text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-6xl sm:leading-[1.05] lg:text-7xl lg:leading-[1.02] animate-slide-up delay-100">
              {t('hero.title1')}
              <span className="block bg-gradient-to-r from-[var(--accent)] to-[var(--accent-strong)] bg-clip-text text-transparent">
                {t('hero.title2')}
              </span>
            </h1>
            <p className="mx-auto mt-1 max-w-xl text-base text-[var(--text-secondary)] sm:text-lg animate-slide-up delay-200">
              {t('hero.subtitle')}
            </p>
          </div>

          {/* Search Card */}
          <div className="hero-sheet relative mx-auto mt-2 max-w-4xl">
            <form ref={searchFormRef} onSubmit={handleSearch} className="glass-panel relative rounded-[28px] border border-[var(--border-subtle)] p-3.5 sm:p-8 transition-colors duration-base ease-standard focus-within:border-[var(--accent)]/60" style={{ boxShadow: '0 24px 44px -20px rgba(11, 99, 229, 0.35), 0 12px 24px -12px rgba(0, 0, 0, 0.5)' }}>
              {/* Amber's one moment on this screen: a light segment
                  drawn as the search card's own border (SVG rect,
                  same radius — it cannot leave the border line). */}
              <svg className="beam-svg" aria-hidden="true">
                <rect className="beam-rect-glow" x="0.75" y="0.75" rx="27.25" pathLength={100} />
                <rect className="beam-rect" x="0.75" y="0.75" rx="27.25" pathLength={100} />
              </svg>
              {/* Trip Type Toggle — one segmented control, the Apple way:
                  a quiet track, the chosen segment filled. */}
              <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                {/* Segmented thumb (design5): equal segments, one thumb
                    that GLIDES between them (.seg-thumb in index.css) —
                    the labels only trade colours as it passes. */}
                <div className="relative grid w-[264px] max-w-full grid-cols-2 items-center rounded-full bg-[var(--bg-tertiary)] p-1">
                  <span aria-hidden="true" className="seg-thumb" data-active={roundTrip ? '1' : '0'} />
                  <button
                    type="button"
                    onClick={() => setRoundTrip(false)}
                    aria-pressed={!roundTrip}
                    className={`relative z-10 flex items-center justify-center whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-base ease-standard ${
                      !roundTrip ? 'text-[var(--bg-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {t('search.oneWay')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoundTrip(true)}
                    aria-pressed={roundTrip}
                    className={`relative z-10 flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-base ease-standard ${
                      roundTrip ? 'text-[var(--bg-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Repeat className="h-3.5 w-3.5" />
                    {t('search.roundTrip')}
                  </button>
                </div>
                {/* Passengers */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShowPassengers(!showPassengers)}
                    className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-3 py-3 text-sm font-medium text-[var(--text-secondary)] transition-all hover:text-[var(--text-primary)]"
                  >
                    <Users className="h-4 w-4" />
                    <span>{passengers}</span>
                    <span>{plural('search.passengersCount', passengers)}</span>
                    <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                  </button>
                  {showPassengers && (
                    <div className="absolute end-0 top-full mt-2 w-48 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 shadow-xl animate-pop z-50">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-[var(--text-primary)]">{t('search.passengers')}</span>
                        <div className="flex items-center gap-3">
                          <button type="button" onClick={() => setPassengers(Math.max(1, passengers - 1))} className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:scale-110">−</button>
                          {/* ANIM-10 #5: the new count pops in (keyed remount). */}
                          <span key={passengers} className="count-pop w-6 text-center text-sm font-bold text-[var(--text-primary)]">{passengers}</span>
                          <button type="button" onClick={() => setPassengers(Math.min(10, passengers + 1))} className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--bg-tertiary)] text-[var(--text-primary)] hover:scale-110">+</button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className={`grid gap-1.5 lg:gap-4 ${roundTrip ? 'sm:grid-cols-[1fr_auto_1fr] lg:grid-cols-[1fr_auto_1fr_1fr_1fr_auto]' : 'sm:grid-cols-[1fr_auto_1fr] lg:grid-cols-[1fr_auto_1fr_1fr_auto]'}`}>
                {/* From */}
                <div>
                  <label htmlFor="home-from" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{t('search.from')}</label>
                  <div className="relative">
                    <MapPin className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
                    <select id="home-from" value={fromCity} onChange={(e) => setFromCity(e.target.value)} required className="input-field ps-10 appearance-none cursor-pointer">
                      <option value="">{t('home.departureCity')}</option>
                      {cities.map((c) => <option key={c.id} value={c.id}>{cityDisplayName(c, lang)}</option>)}
                    </select>
                  </div>
                </div>

                {/* Swap */}
                <div className="hidden items-end justify-center pb-1 sm:flex lg:col-auto">
                  <button type="button" onClick={swapCities} aria-label={t('search.swap')} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] text-[var(--text-secondary)] transition-all duration-base ease-standard hover:scale-110 hover:text-[var(--text-primary)]" title={t('search.swap')}>
                    <ArrowLeftRight key={swapSpinKey} className="swap-spin h-4 w-4" />
                  </button>
                </div>

                {/* To */}
                <div>
                  <label htmlFor="home-to" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{t('search.to')}</label>
                  <div className="relative">
                    <MapPin className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
                    <select id="home-to" value={toCity} onChange={(e) => setToCity(e.target.value)} required className="input-field ps-10 appearance-none cursor-pointer">
                      <option value="">{t('home.arrivalCity')}</option>
                      {cities.map((c) => <option key={c.id} value={c.id}>{cityDisplayName(c, lang)}</option>)}
                    </select>
                  </div>
                </div>

                {/* Date — one-way only: spans two tracks on the sm band
                    so the second row reads Date (wide) + Search, not a
                    narrow date beside an empty track (F6). */}
                <div className={roundTrip ? '' : 'sm:col-span-2 lg:col-span-1'}>
                  <label htmlFor="home-date" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{roundTrip ? t('search.departure') : t('search.date')}</label>
                  <div className="relative">
                    <Calendar className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
                    <input id="home-date" type="date" value={date} min={todayLocal()} onChange={(e) => setDate(e.target.value)} required className="input-field ps-10" />
                  </div>
                  <DateEcho date={date} />
                </div>

                {/* Return Date */}
                {roundTrip && (
                  <div>
                    <label htmlFor="home-return" className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{t('search.return')}</label>
                    <div className="relative">
                      <Calendar className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
                      <input id="home-return" type="date" value={returnDate} min={date} onChange={(e) => setReturnDate(e.target.value)} required={roundTrip} className="input-field ps-10" />
                    </div>
                    <DateEcho date={returnDate} />
                  </div>
                )}

                {/* Search */}
                <div className="flex items-end">
                  <button type="submit" className="btn-accent h-[46px] w-full lg:w-auto">
                    <Search className="h-4 w-4" />
                    {t('search.search')}
                  </button>
                </div>
              </div>

              {fromCity && toCity && fromCity === toCity && (
                <p className="mt-3 text-sm text-[var(--error)]">{t('home.sameCityError')}</p>
              )}
            </form>
            <p className="mt-2 text-center text-[13px] leading-relaxed text-[var(--text-tertiary)] animate-slide-up delay-500">
              <Shield className="mr-1.5 inline h-3.5 w-3.5 align-[-2px] text-[var(--success)]" />
              {t('hero.cashLine')}
            </p>
            {recentSearches.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 animate-slide-up delay-500">
                <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--text-tertiary)]">
                  <Clock className="h-3.5 w-3.5" />
                  {t('home.recentSearches')}
                </span>
                {recentSearches.map((r) => {
                  const from = cities.find((c) => c.name === r.fromName) ?? FALLBACK_CITIES.find((c) => c.name === r.fromName);
                  const to = cities.find((c) => c.name === r.toName) ?? FALLBACK_CITIES.find((c) => c.name === r.toName);
                  if (!from || !to) return null;
                  const day = r.date >= todayLocal() ? r.date : todayLocal();
                  return (
                    <button
                      key={`${r.fromName}-${r.toName}`}
                      type="button"
                      onClick={() => navigate({ name: 'search', fromCityId: from.id, toCityId: to.id, date: day })}
                      className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-3.5 py-2 text-[13px] font-medium text-[var(--text-secondary)] transition-all duration-hover ease-standard hover:border-[var(--accent)]/50 hover:text-[var(--text-primary)] press"
                    >
                      {cityDisplayName(from, lang)}
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)] rtl:rotate-180" />
                      {cityDisplayName(to, lang)}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quick routes — one tap from the hero to a real search */}
          {chipPairs.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 animate-slide-up delay-500">
              <TrendingUp className="h-4 w-4 text-[var(--text-tertiary)]" />
              {chipPairs.map((p) => (
                <button
                  key={`${p.from.id}-${p.to.id}`}
                  type="button"
                  onClick={() => navigate({ name: 'search', fromCityId: p.from.id, toCityId: p.to.id, date: todayLocal() })}
                  className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--glass-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-secondary)] backdrop-blur-md transition-all duration-hover ease-standard hover:border-[var(--accent)]/50 hover:text-[var(--text-primary)] active:scale-95"
                >
                  {cityDisplayName(p.from, lang)}
                  <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)] rtl:rotate-180" />
                  {cityDisplayName(p.to, lang)}
                </button>
              ))}
            </div>
          )}

          {/* The Night Road, drawn: the rotating journey as a lit
              road across the hero's base, a bus-light travelling
              it, and the platform's reach as one quiet line. */}
          <div className="relative mx-auto mt-12 max-w-5xl animate-slide-up delay-500">
            <div className="flex items-center justify-between text-sm font-semibold text-[var(--text-primary)]">
              <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[var(--accent)]" />{heroFrom}</span>
              <span className="flex items-center gap-2">{heroTo}<span className="flex h-2 w-2 rounded-full bg-[var(--route-glow)]" /></span>
            </div>
            <svg viewBox="0 0 1200 110" preserveAspectRatio="none" aria-hidden="true" className="road-svg mt-1 h-20 w-full sm:h-24">
              <defs>
                <linearGradient id="roadGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2E7CF6" />
                  <stop offset="100%" stopColor="#F5B544" />
                </linearGradient>
              </defs>
              <path d="M0,78 C300,58 620,96 1200,64" stroke="url(#roadGrad)" strokeOpacity="0.16" strokeWidth="7" fill="none" strokeLinecap="round" />
              <path d="M0,78 C300,58 620,96 1200,64" stroke="url(#roadGrad)" strokeWidth="2" fill="none" strokeLinecap="round" />
              <circle cx="300" cy="71" r="3" fill="#0B0E13" stroke="#2E7CF6" strokeWidth="1.5" />
              <circle cx="660" cy="84" r="3" fill="#0B0E13" stroke="#2E7CF6" strokeWidth="1.5" />
              <circle cx="920" cy="76" r="3" fill="#0B0E13" stroke="#F5B544" strokeWidth="1.5" />
              <g className="road-light">
                <circle r="10" fill="#F5B544" opacity="0.22" />
                <circle r="3.5" fill="#FFD98A" />
              </g>
            </svg>
            <p className="mt-2 text-center text-[13px] text-[var(--text-tertiary)]">
              {cities.length} {t('home.statCities')} <span className="mx-1 text-[var(--accent)]">·</span> {ROUTE_FACTS.length} {t('home.statRoutes')} <span className="mx-1 text-[var(--accent)]">·</span> 3 {t('home.statLangs')}
            </p>
          </div>
        </div>
      </section>

      {/* Route marquee — a slow river of journeys (decorative echo of
          the real searches above and below; hidden from screen readers) */}
      {marqueePairs.length > 0 && (
        <section aria-hidden="true" className="marquee marquee-mask overflow-hidden border-b border-[var(--border-subtle)] py-3.5 opacity-90">
          <div className="marquee-track flex w-max items-center gap-8 pe-8">
            {[...marqueePairs, ...marqueePairs].map((p, i) => (
              <span key={i} className="flex items-center gap-3 whitespace-nowrap">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] opacity-70" />
                <span className="font-display text-sm font-medium text-[var(--text-tertiary)]">{cityDisplayName(p.from, lang)}</span>
                <span className="h-px w-6 bg-gradient-to-r from-[var(--accent)] to-[var(--route-glow)] opacity-70 rtl:bg-gradient-to-l" />
                <span className="font-display text-sm font-medium text-[var(--text-tertiary)]">{cityDisplayName(p.to, lang)}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--route-glow)] opacity-70" />
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Popular Routes */}
      {popularRoutes.length > 0 && (
        <section className="cv-section mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">{t('section.popularRoutes')}</h2>
              <p className="mt-1 text-sm text-[var(--text-tertiary)]">{t('home.popularSubtitle')}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] sm:flex">
                <TrendingUp className="h-3.5 w-3.5" />
                {t('home.trendingNow')}
              </span>
              <button
                onClick={() => navigate({ name: 'routes' })}
                className="flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
              >
                {t('home.viewAllRoutes')}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {popularRoutes.map((r, idx) => (
              <Reveal key={`${r.fromCityId}-${r.toCityId}`} delay={Math.min(idx, 6) * 60} className="h-full">
              <button
                onClick={() => navigate({ name: 'search', fromCityId: r.fromCityId, toCityId: r.toCityId, date: todayLocal() })}
                className="card card-lift card-sheen spot group h-full w-full p-5 text-left"
              >
                {/* The journey, drawn: origin, the road, destination */}
                <div className="flex items-center gap-3">
                  <p className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">{cityDisplayName(r.fromCity, lang)}</p>
                  <div aria-hidden="true" className="relative mx-1 h-px flex-1 bg-gradient-to-r from-[var(--accent)] to-[var(--route-glow)]">
                    <span className="absolute -top-[3px] start-0 h-[7px] w-[7px] rounded-full bg-[var(--accent)]" />
                    <span className="absolute -top-[3px] end-0 h-[7px] w-[7px] rounded-full bg-[var(--route-glow)]" />
                    <span className="absolute left-1/2 top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--bg-tertiary)] text-[var(--text-secondary)] ring-1 ring-[var(--border-subtle)]">
                      <Bus className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <p className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">{cityDisplayName(r.toCity, lang)}</p>
                </div>
                <div className="mt-3 flex items-center gap-3 text-xs text-[var(--text-tertiary)]">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{formatDuration(r.duration)}</span>
                  <span>{plural('home.tripsToday', r.tripCount)}</span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                  <span className="text-sm text-[var(--text-tertiary)]">{t('home.fareFrom')}</span>
                  <div className="flex items-center gap-2">
                    <span className="tabular text-lg font-bold text-[var(--text-primary)]">{formatAFN(r.minFare)}</span>
                    <ArrowRight className="h-4 w-4 text-[var(--text-tertiary)] transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                  </div>
                </div>
              </button>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* «About Afghanistan» — the world's door on the booking home:
          a girih plate, three real photographs, one promise line. */}
      <section className="cv-section mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
            <div aria-hidden className="h-14 text-[var(--accent)] opacity-[0.14] sm:h-16">
              <GirihPattern className="h-full w-full" />
            </div>
            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                  {bandTitle}
                </h2>
                <p className="mt-3 leading-relaxed text-[var(--text-secondary)]">{t('world.homeBandBody')}</p>
                <button
                  onClick={() => { markIntroDoor(); navigate({ name: 'world' }); }}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[var(--accent-strong)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-button)] transition-transform duration-base ease-standard hover:-translate-y-0.5"
                >
                  {t('world.homeBandCta')}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { src: '/world/gallery/jam-valley-card.webp', alt: bandTitle },
                  { src: '/world/gallery/carpet-weaving-1-card.webp', alt: bandTitle },
                  { src: '/world/gallery/buzkashi-riders-card.webp', alt: bandTitle },
                ].map((img) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="aspect-[3/4] w-full rounded-2xl object-cover"
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Explore Afghanistan — static local data, no fetch, first paint safe */}
      <section className="cv-section border-y border-[var(--border-subtle)] bg-[var(--bg-tertiary)]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
          <Reveal>
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display flex items-center gap-2.5 text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                <Compass className="h-6 w-6 text-[var(--accent)]" />
                {t('home.exploreTitle')}
              </h2>
              <p className="mt-1 text-sm text-[var(--text-tertiary)]">{t('home.exploreSubtitle')}</p>
            </div>
            <button
              onClick={() => navigate({ name: 'cities' })}
              className="flex flex-shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80 sm:self-auto"
            >
              {t('home.viewAllCities')}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>
          </Reveal>
          <Reveal>
            <ExploreStage />
          </Reveal>
        </div>
      </section>

      {/* Featured Companies */}
      <section className="cv-section mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">{t('section.featuredCompanies')}</h2>
            <p className="mt-1 text-sm text-[var(--text-tertiary)]">{companies.length > 0 ? plural('home.companiesCount', companies.length) : t('home.companiesJoining')}</p>
          </div>
        </div>
        </Reveal>

        {companies.length === 0 ? (
          <EmptyState
            compact
            icon={<Building2 className="h-10 w-10" />}
            title={t('home.noCompaniesTitle')}
            message={t('home.noCompaniesMessage')}
            action={{ label: t('footer.contactUs'), onClick: () => navigate({ name: 'contact' }) }}
          />
        ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((company, idx) => (
            <Reveal key={company.id} delay={Math.min(idx, 6) * 60} className="h-full">
            <div
              className="card card-lift card-sheen spot group h-full cursor-pointer overflow-hidden"
              onClick={() => navigate({ name: 'company', companyId: company.id })}
            >
              <div className="relative h-32 overflow-hidden" style={{ backgroundColor: company.color }}>
                <GirihPattern className="absolute inset-0 h-full w-full text-white opacity-[0.08]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                <span aria-hidden="true" className="absolute -top-2 right-4 select-none text-[64px] font-bold leading-none text-white/20">
                  {company.name.charAt(0)}
                </span>
                <div className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 text-white shadow-lg backdrop-blur-sm">
                      <Bus className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">{company.name}</h3>
                      {company.established_year && <p className="text-[10px] text-white/70">{t('home.established', { year: company.established_year })}</p>}
                    </div>
                  </div>
                  {/* Route motif — origin dot, line, amber destination */}
                  <div aria-hidden="true" className="mb-1 flex flex-shrink-0 items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    <span className="h-px w-10 bg-gradient-to-r from-white/90 to-[var(--route-glow)]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--route-glow)] shadow-[0_0_6px_var(--route-glow)]" />
                  </div>
                </div>
              </div>
              {/* F5: a company with no description/services yet gets no hollow body — each zone renders only when it has content, so the card sizes to what the company actually has. */}
              <div className="p-5">
                {company.description ? (
                  <p dir="auto" className="line-clamp-2 text-sm text-[var(--text-secondary)]">{company.description}</p>
                ) : null}
                {(company.amenities ?? []).length > 0 && (
                  <div className={`flex flex-wrap gap-1.5 ${company.description ? 'mt-4' : ''}`}>
                    {(company.amenities ?? []).slice(0, 3).map((a) => (
                      <span key={a} className="badge bg-[var(--bg-tertiary)] text-[var(--text-secondary)]">{a}</span>
                    ))}
                    {(company.amenities ?? []).length > 3 && (
                      <span className="badge bg-[var(--bg-tertiary)] text-[var(--text-tertiary)]">+{company.amenities!.length - 3}</span>
                    )}
                  </div>
                )}
                <div className={`flex items-center justify-between ${company.description || (company.amenities ?? []).length > 0 ? 'mt-4 border-t border-[var(--border-subtle)] pt-3' : ''}`}>
                  <div className="flex items-center gap-1.5">
                    <CompanyRating reviewCount={company.review_count} avgRating={company.avg_rating} />
                  </div>
                  <span className="flex items-center gap-1 text-xs font-semibold text-[var(--accent)] opacity-0 transition-opacity group-hover:opacity-100">
                    {t('common.viewProfile')} <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                  </span>
                </div>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
        )}
      </section>

      <hr className="divider-glow mx-auto max-w-7xl" aria-hidden="true" />

      {/* How It Works */}
      <Reveal>
      <section className="cv-section mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-24 lg:px-8">
        <h2 className="font-display mb-10 text-center text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">{t('section.howItWorks')}</h2>
        <div ref={stepsRef} className="relative grid gap-4 sm:grid-cols-4 sm:gap-5">
          {[
            { num: '01', scene: <SceneSearch />, title: t('home.step1Title'), desc: t('home.step1Desc') },
            { num: '02', scene: <SceneBus />, title: t('home.step2Title'), desc: t('home.step2Desc') },
            { num: '03', scene: <SceneSeats />, title: t('home.step3Title'), desc: t('home.step3Desc') },
            { num: '04', scene: <SceneTicket />, title: t('home.step4Title'), desc: t('home.step4Desc') },
          ].map((step, i) => (
            <div key={i} className="card tilt-in p-6 text-center animate-fade-in" style={{ animationDelay: `calc(var(--stagger-grid) * ${i})` }}>
              <div className="relative mx-auto mb-4 h-24 w-44">
                {step.scene}
                <span className="font-display absolute -top-1 end-0 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--text-primary)] text-[10px] font-bold text-[var(--bg-primary)] shadow-lg">{step.num}</span>
              </div>
              <h3 className="font-semibold text-[var(--text-primary)]">{step.title}</h3>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>
      </Reveal>

      <hr className="divider-glow mx-auto max-w-7xl" aria-hidden="true" />

      {/* FAQ */}
      <Reveal>
      <section className="cv-section mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-24 lg:px-8">
        <h2 className="font-display mb-8 text-center text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">{t('section.faq')}</h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="card overflow-hidden animate-fade-in" style={{ animationDelay: `calc(var(--stagger-list) * ${Math.min(i, 6)})` }}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-sm font-semibold text-[var(--text-primary)]">{faq.q}</span>
                <ChevronDown className={`h-4 w-4 flex-shrink-0 text-[var(--text-tertiary)] transition-transform duration-base ease-standard ${openFaq === i ? 'rotate-180' : ''}`} />
              </button>
              {openFaq === i && (
                /* The answer opens beside a thread of road: a lapis
                   hairline at the reading-start edge, RTL-correct. */
                <div className="px-5 pb-4 animate-crossfade border-s-2 border-[var(--accent)]">
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
      </Reveal>

      <hr className="divider-glow mx-auto max-w-7xl" aria-hidden="true" />

      {/* Travel tips teaser */}
      <Reveal>
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate({ name: 'tips' })}
          className="card card-lift group flex w-full flex-col items-start gap-4 p-6 text-left sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
            <Lightbulb className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <h2 className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">{t('home.tipsTeaserTitle')}</h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">{t('home.tipsTeaserBody')}</p>
          </div>
          <span className="flex flex-shrink-0 items-center gap-1.5 text-sm font-semibold text-[var(--accent)]">
            {t('home.tipsTeaserCta')}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </span>
        </button>
      </section>
      </Reveal>

      {/* CTA */}
      <Reveal>
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] p-10 text-center sm:p-16">
          <div className="absolute -top-[20%] left-[30%] h-[40vh] w-[40vh] rounded-full bg-[var(--accent)]/10 blur-[100px]" />
          <div className="relative">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">{t('home.ctaTitle')}</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">{t('home.ctaSubtitle')}</p>
            <button onClick={() => { setFromCity(''); setToCity(''); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="btn-accent mt-6">
              {t('common.bookNow')} <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </section>
      </Reveal>
    </div>
  );
}
