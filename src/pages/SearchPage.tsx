import { Bus, ArrowRight, Armchair, Calendar, ChevronLeft, Filter, Repeat, X, Wifi, Wind, Usb, Tv, Bed, Lightbulb, CheckCircle2, Shield, Briefcase, SlidersHorizontal } from 'lucide-react';
import { useEffect, useState, useMemo, lazy, Suspense } from 'react';
import type { City, TripWithDetails, Company } from '@/lib/types';
import { fetchCities, fetchTrips, fetchTripDates, formatTime, formatDuration, formatAFN, formatDate, arrivalInfo } from '@/lib/api';
import { FALLBACK_CITIES, cityDisplayName, resolveCityId } from '@/lib/cities';
import { navigate, type RouteState } from '@/lib/router';
import { todayLocal } from '@/lib/dates';
import { useLang } from '@/lib/i18n';
import { friendlyError } from '@/lib/friendlyError';
import { ErrorState, EmptyState, CompanyRating, ShamsiLine } from '@/components/ui';
import { RouteLine } from '@/components/RouteLine';

// Lazy so the route/city fact data (routeFacts + cityFacts) rides its own
// chunk, never the first-load index chunk — the same guide-only-module
// pattern the CITIES PASS used for cityStories.
const AlongWayStrip = lazy(() => import('@/components/AlongWayStrip').then((m) => ({ default: m.AlongWayStrip })));

/**
 * Loading skeleton (Design v1 §6: skeletons over spinners after first
 * paint). Shimmer blocks hold the real layout's shape — summary card,
 * filter rail, trip rows — so results land without the page jumping.
 */
function SearchSkeleton() {
  return (
    <div className="search-skeleton loader-appear mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="shimmer mb-5 h-[92px] rounded-[18px]" />
      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <div className="shimmer hidden h-[420px] rounded-[18px] lg:block" />
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="shimmer h-[148px] rounded-[18px]" />
          ))}
        </div>
      </div>
    </div>
  );
}

const AMENITY_ICONS: Record<string, React.ReactNode> = {
  'Air Conditioning': <Wind className="h-3.5 w-3.5" />,
  'Wi-Fi': <Wifi className="h-3.5 w-3.5" />,
  'USB Charging': <Usb className="h-3.5 w-3.5" />,
  'Entertainment Screen': <Tv className="h-3.5 w-3.5" />,
  'Reclining Seats': <Armchair className="h-3.5 w-3.5" />,
  'Reading Lights': <Lightbulb className="h-3.5 w-3.5" />,
  'Blanket & Pillow': <Bed className="h-3.5 w-3.5" />,
};

const TIME_SLOTS = [
  { key: 'morning', range: [6, 12] as const },
  { key: 'afternoon', range: [12, 18] as const },
  { key: 'evening', range: [18, 24] as const },
  { key: 'night', range: [0, 6] as const },
];

const TIME_SLOT_LABEL_KEYS: Record<string, string> = {
  morning: 'results.timeMorning',
  afternoon: 'results.timeAfternoon',
  evening: 'results.timeEvening',
  night: 'results.timeNight',
};

export function SearchPage({ route }: { route: Extract<RouteState, { name: 'search' }> }) {
  const { t, plural, lang } = useLang();
  const [trips, setTrips] = useState<TripWithDetails[]>([]);
  // City names render instantly from the built-in list; the live database
  // rows replace it when they land (stale-while-revalidate).
  const [cities, setCities] = useState<City[]>(FALLBACK_CITIES);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // Retry counter: search is a read-only query (routes + trips SELECTs,
  // no hold, payment or booking is created here), so re-running it on a
  // failed load is safe — same pattern as the read-only pages' retry.
  const [retryKey, setRetryKey] = useState(0);
  const [returnTrips, setReturnTrips] = useState<TripWithDetails[]>([]);
  const [activeTab, setActiveTab] = useState<'outbound' | 'return'>('outbound');
  const [showFilters, setShowFilters] = useState(false);

  // Filters
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([]);
  const [selectedBusTypes, setSelectedBusTypes] = useState<string[]>([]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [selectedTimeSlots, setSelectedTimeSlots] = useState<string[]>([]);
  const [minSeats, setMinSeats] = useState(0);
  // Company handed over from a company profile ("Book now") — honored as a
  // hard filter until the passenger removes the chip.
  const [routeCompanyId, setRouteCompanyId] = useState<string | null>(route.companyId ?? null);
  const [sortBy, setSortBy] = useState<'price' | 'time' | 'duration' | 'rating'>('time');

  // Cities refresh independently — they never block the trips result.
  useEffect(() => {
    let alive = true;
    fetchCities()
      .then((c) => { if (alive && c.length > 0) setCities(c); })
      .catch(() => { /* fallback list stays */ });
    return () => { alive = false; };
  }, []);

  // Resolved city ids (real-URL routing, 2026-11-15): a deep link — and
  // every guide/route page — carries a built-in fallback id, while the
  // live rows carry database UUIDs. fetchTrips queries routes by city
  // id, so a fallback id would find no trips on the real database;
  // resolve by English name once the live list lands. In-app searches
  // from Home already carry live ids, which pass through untouched.
  // The fetch re-runs when the resolution changes (fallback -> live).
  const resolvedFromId = resolveCityId(route.fromCityId, cities);
  const resolvedToId = resolveCityId(route.toCityId, cities);

  useEffect(() => {
    fetchTrips(resolvedFromId, resolvedToId, route.date)
      .then((tripsResult) => {
        setTrips(tripsResult);
        if (tripsResult.length > 0) {
          const fares = tripsResult.map((tr) => tr.fare);
          setPriceRange([Math.min(...fares), Math.max(...fares)]);
        }
        if (route.returnDate) {
          fetchTrips(resolvedToId, resolvedFromId, route.returnDate).then((rt) => setReturnTrips(rt)).catch(() => {});
        }
        setLoading(false);
      })
      .catch((e) => {
        setError(friendlyError(e, t, 'trip search'));
        setLoading(false);
      });
  }, [route, retryKey, resolvedFromId, resolvedToId]);

  useEffect(() => {
    setRouteCompanyId(route.companyId ?? null);
  }, [route.companyId]);

  const fromCity = cities.find((c) => c.id === resolvedFromId);
  const toCity = cities.find((c) => c.id === resolvedToId);
  const isRoundTrip = !!route.returnDate;

  const currentTrips = activeTab === 'outbound' ? trips : returnTrips;

  // Nearest real alternatives: when the searched day has no buses at all,
  // scan the surrounding days (read-only) and offer the closest days that
  // DO have trips — real availability only, never a guess.
  const [altDates, setAltDates] = useState<{ date: string; count: number }[]>([]);
  useEffect(() => {
    if (loading || error || currentTrips.length > 0) { setAltDates([]); return; }
    const isReturn = activeTab === 'return' && !!route.returnDate;
    const fromId = isReturn ? resolvedToId : resolvedFromId;
    const toId = isReturn ? resolvedFromId : resolvedToId;
    const center = isReturn && route.returnDate ? route.returnDate : route.date;
    const today = todayLocal();
    const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const startD = new Date(center + 'T00:00:00'); startD.setDate(startD.getDate() - 3);
    const endD = new Date(center + 'T00:00:00'); endD.setDate(endD.getDate() + 7);
    const from = iso(startD) < today ? today : iso(startD);
    let alive = true;
    fetchTripDates(fromId, toId, from, iso(endD))
      .then((days) => {
        if (!alive) return;
        const centerMs = new Date(center + 'T00:00:00').getTime();
        const nearest = days
          .filter((d) => d.date !== center)
          .sort((a, b) => Math.abs(new Date(a.date + 'T00:00:00').getTime() - centerMs) - Math.abs(new Date(b.date + 'T00:00:00').getTime() - centerMs))
          .slice(0, 3)
          .sort((a, b) => a.date.localeCompare(b.date));
        setAltDates(nearest);
      })
      .catch(() => { if (alive) setAltDates([]); });
    return () => { alive = false; };
  }, [loading, error, currentTrips.length, activeTab, route]);

  const pickAltDate = (date: string) => {
    if (activeTab === 'return' && route.returnDate) navigate({ ...route, returnDate: date });
    else navigate({ ...route, date });
  };
  const availableSeats = (trip: TripWithDetails) => Math.max(0, trip.total_seats - (trip.booked_seats?.length ?? 0) - (trip.held_seats?.length ?? 0));

  const allBusTypes = useMemo(() => [...new Set(currentTrips.map((t) => t.bus_type))], [currentTrips]);
  const allCompanies = useMemo(() => {
    const map = new Map<string, Company>();
    currentTrips.forEach((t) => { if (t.company) map.set(t.company.id, t.company); });
    return [...map.values()];
  }, [currentTrips]);
  const allAmenities = useMemo(() => {
    const set = new Set<string>();
    currentTrips.forEach((t) => { (t.company?.amenities ?? []).forEach((a) => set.add(a)); });
    return [...set];
  }, [currentTrips]);

  const filteredTrips = useMemo(() => {
    let result = currentTrips.filter((trip) => {
      if (routeCompanyId && trip.company_id !== routeCompanyId) return false;
      const fare = trip.fare;
      if (fare < priceRange[0] || fare > priceRange[1]) return false;
      if (selectedCompanies.length > 0 && !selectedCompanies.includes(trip.company_id)) return false;
      if (selectedBusTypes.length > 0 && !selectedBusTypes.includes(trip.bus_type)) return false;
      if (availableSeats(trip) < minSeats) return false;
      if (selectedTimeSlots.length > 0) {
        const hour = parseInt(trip.departure_time.split(':')[0], 10);
        const matches = selectedTimeSlots.some((slot) => {
          const ts = TIME_SLOTS.find((s) => s.key === slot);
          if (!ts) return false;
          const [start, end] = ts.range;
          return start < end ? hour >= start && hour < end : hour >= start || hour < end;
        });
        if (!matches) return false;
      }
      if (selectedAmenities.length > 0) {
        const tripAmenities = trip.company?.amenities ?? [];
        if (!selectedAmenities.every((a) => tripAmenities.includes(a))) return false;
      }
      return true;
    });

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'price': return a.fare - b.fare;
        case 'time': return a.departure_time.localeCompare(b.departure_time);
        case 'duration': return (a.route?.duration_minutes ?? 0) - (b.route?.duration_minutes ?? 0);
        // Honest ratings: an unrated company sorts last (key -1), never as a
        // 4.0 — the stored `rating` seed is not a rating.
        case 'rating': {
          const key = (c?: { review_count?: number; avg_rating?: number | null }) =>
            (c?.review_count ?? 0) > 0 && c?.avg_rating != null ? c.avg_rating : -1;
          return key(b.company) - key(a.company);
        }
        default: return 0;
      }
    });

    return result;
  }, [currentTrips, priceRange, selectedCompanies, selectedBusTypes, selectedAmenities, selectedTimeSlots, minSeats, sortBy, routeCompanyId]);

  const toggleArrayFilter = (value: string, setter: (v: string[]) => void, current: string[]) => {
    setter(current.includes(value) ? current.filter((v) => v !== value) : [...current, value]);
  };

  const clearAllFilters = () => {
    setSelectedCompanies([]);
    setSelectedBusTypes([]);
    setSelectedAmenities([]);
    setSelectedTimeSlots([]);
    setMinSeats(0);
    if (currentTrips.length > 0) {
      const fares = currentTrips.map((t) => t.fare);
      setPriceRange([Math.min(...fares), Math.max(...fares)]);
    }
  };

  const activeFilterCount = selectedCompanies.length + selectedBusTypes.length + selectedAmenities.length + selectedTimeSlots.length + (minSeats > 0 ? 1 : 0);

  // Single-price rule (Session 14): when every trip on this tab costs the
  // same, there is no range to explore — the slider would be a decorative
  // control whose only possible effect is hiding the only trip (its track
  // spans 0–10,000 whatever the data is, so dragging below the fare empties
  // the list). State the one fare instead. The fare comes from the data,
  // not the filter state, so a stale priceRange from the other tab can
  // never mislabel it. null = fares differ (or no trips) — the slider
  // renders exactly as before.
  const tripFares = currentTrips.map((t) => t.fare);
  const singleFare = tripFares.length > 0 && Math.min(...tripFares) === Math.max(...tripFares)
    ? tripFares[0]
    : null;
  // Track bounds are the data bounds (Pixso: "define the range before
  // styling the track"). The old track spanned 0–10,000 whatever the data
  // was, so the thumb sat at ~20% while the label read the full range —
  // and dragging below the cheapest fare emptied the list. Empty list
  // keeps the old 0–10,000 fallback (the slider still renders then).
  const minFare = tripFares.length > 0 ? Math.min(...tripFares) : 0;
  const maxFare = tripFares.length > 0 ? Math.max(...tripFares) : 10000;

  if (loading) return <SearchSkeleton />;
  if (error) return <ErrorState message={error} action={{ label: t('common.tryAgain'), onClick: () => { setError(null); setLoading(true); setRetryKey((k) => k + 1); } }} />;

  const FilterPanel = () => (
    <div className="space-y-5">
      {/* Sort */}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{t('results.sortBy')}</h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            { key: 'time', label: t('results.sortDeparture') },
            { key: 'price', label: t('results.sortPrice') },
            { key: 'duration', label: t('results.sortDuration') },
            { key: 'rating', label: t('results.sortRating') },
          ].map((s) => (
            <button
              key={s.key}
              onClick={() => setSortBy(s.key as typeof sortBy)}
              className={`rounded-xl px-3 py-2 text-xs font-medium transition-all ${
                sortBy === s.key ? 'bg-[var(--accent)] text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{t('results.priceRange')}</h3>
        {singleFare != null ? (
          <div className="text-sm text-[var(--text-primary)]">{t('results.singlePrice', { price: formatAFN(singleFare) })}</div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-sm text-[var(--text-primary)]">
              <span>{formatAFN(priceRange[0])}</span>
              <span className="text-[var(--text-tertiary)]">—</span>
              <span>{formatAFN(priceRange[1])}</span>
            </div>
            <input
              type="range"
              min={minFare}
              max={maxFare}
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value, 10)])}
              className="mt-2 w-full accent-[var(--accent)]"
            />
          </>
        )}
      </div>

      {/* Departure Time */}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{t('results.departureTime')}</h3>
        <div className="space-y-1.5">
          {TIME_SLOTS.map((slot) => (
            <button
              key={slot.key}
              onClick={() => toggleArrayFilter(slot.key, setSelectedTimeSlots, selectedTimeSlots)}
              className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm transition-all ${
                selectedTimeSlots.includes(slot.key) ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
              }`}
            >
              <div className={`flex h-4 w-4 items-center justify-center rounded border ${selectedTimeSlots.includes(slot.key) ? 'border-[var(--accent)] bg-[var(--accent)]' : 'border-[var(--border-default)]'}`}>
                {selectedTimeSlots.includes(slot.key) && <CheckCircle2 className="h-3 w-3 text-white" />}
              </div>
              {t(TIME_SLOT_LABEL_KEYS[slot.key] ?? slot.key)}
            </button>
          ))}
        </div>
      </div>

      {/* Bus Type */}
      {allBusTypes.length > 1 && (
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{t('results.busType')}</h3>
          <div className="space-y-1.5">
            {allBusTypes.map((bt) => (
              <button
                key={bt}
                onClick={() => toggleArrayFilter(bt, setSelectedBusTypes, selectedBusTypes)}
                className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm transition-all ${
                  selectedBusTypes.includes(bt) ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
                }`}
              >
                <div className={`flex h-4 w-4 items-center justify-center rounded border ${selectedBusTypes.includes(bt) ? 'border-[var(--accent)] bg-[var(--accent)]' : 'border-[var(--border-default)]'}`}>
                  {selectedBusTypes.includes(bt) && <CheckCircle2 className="h-3 w-3 text-white" />}
                </div>
                {bt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Companies */}
      {allCompanies.length > 1 && (
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{t('nav.companies')}</h3>
          <div className="space-y-1.5">
            {allCompanies.map((co) => (
              <button
                key={co.id}
                onClick={() => toggleArrayFilter(co.id, setSelectedCompanies, selectedCompanies)}
                className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm transition-all ${
                  selectedCompanies.includes(co.id) ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
                }`}
              >
                <div className={`flex h-4 w-4 items-center justify-center rounded border ${selectedCompanies.includes(co.id) ? 'border-[var(--accent)] bg-[var(--accent)]' : 'border-[var(--border-default)]'}`}>
                  {selectedCompanies.includes(co.id) && <CheckCircle2 className="h-3 w-3 text-white" />}
                </div>
                {co.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Amenities */}
      {allAmenities.length > 0 && (
        <div>
          <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{t('results.amenities')}</h3>
          <div className="space-y-1.5">
            {allAmenities.map((a) => (
              <button
                key={a}
                onClick={() => toggleArrayFilter(a, setSelectedAmenities, selectedAmenities)}
                className={`flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm transition-all ${
                  selectedAmenities.includes(a) ? 'bg-[var(--accent)]/10 text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
                }`}
              >
                <div className={`flex h-4 w-4 items-center justify-center rounded border ${selectedAmenities.includes(a) ? 'border-[var(--accent)] bg-[var(--accent)]' : 'border-[var(--border-default)]'}`}>
                  {selectedAmenities.includes(a) && <CheckCircle2 className="h-3 w-3 text-white" />}
                </div>
                {AMENITY_ICONS[a] ?? <CheckCircle2 className="h-3.5 w-3.5" />}
                {a}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Min Seats */}
      <div>
        <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{t('results.minSeats')}</h3>
        <div className="flex items-center gap-2">
          {[0, 1, 3, 5].map((n) => (
            <button
              key={n}
              onClick={() => setMinSeats(n)}
              className={`flex-1 rounded-xl py-2 text-sm font-medium transition-all ${
                minSeats === n ? 'bg-[var(--accent)] text-white' : 'bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {n === 0 ? t('results.any') : `${n}+`}
            </button>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button onClick={clearAllFilters} className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] py-2.5 text-sm font-medium text-[var(--text-secondary)] transition-all hover:text-[var(--text-primary)]">
          <X className="h-4 w-4" /> {t('results.clearFilters', { count: activeFilterCount })}
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={() => navigate({ name: 'home' })}
        className="mb-6 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
      >
        <ChevronLeft className="h-4 w-4 rtl-flip" />
        {t('results.backToSearch')}
      </button>

      {/* Journey header — The Yard at First Light (bible §6) + walkthrough
          F2: one compact band above the filters carrying the two cities
          on the drawn road, the date, and the real trip count. The road
          here is the static RouteLine — no loop, so the yard stays still
          once you have read it. */}
      <div className="card mb-5 p-5 animate-fade-in">
        <RouteLine
          from={fromCity ? cityDisplayName(fromCity, lang) : '...'}
          to={toCity ? cityDisplayName(toCity, lang) : '...'}
          className="text-base"
        />
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--text-tertiary)]">
          <span className="flex items-start gap-1.5">
            <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              {formatDate(route.date)}
              <ShamsiLine date={route.date} />
            </span>
            {isRoundTrip && route.returnDate && (
              <>
                <span className="mx-1">-</span>
                <span>
                  {formatDate(route.returnDate)}
                  <ShamsiLine date={route.returnDate} />
                </span>
              </>
            )}
            {isRoundTrip && <Repeat className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />}
          </span>
          {route.passengers && route.passengers > 1 && <span>· {plural('results.passengersCount', route.passengers)}</span>}
          <span className="tabular font-semibold text-[var(--text-primary)]">{plural('results.tripsCount', currentTrips.length, { shown: filteredTrips.length, total: currentTrips.length })}</span>
        </div>
        {routeCompanyId && (
          <div className="mt-3 flex items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
            <span className="badge bg-[var(--accent)]/10 text-[var(--accent)]">
              {t('results.companyFilter', { name: allCompanies.find((c) => c.id === routeCompanyId)?.name ?? currentTrips.find((tr) => tr.company_id === routeCompanyId)?.company?.name ?? t('results.selectedCompany') })}
              <button onClick={() => setRouteCompanyId(null)} className="ml-1 rounded-full p-0.5 transition-colors hover:bg-[var(--accent)]/20" aria-label={t('results.removeCompanyFilter')}>
                <X className="h-3 w-3" />
              </button>
            </span>
            <span className="text-xs text-[var(--text-tertiary)]">{t('results.onlyThisCompany')}</span>
          </div>
        )}
      </div>

      {/* Round Trip Tabs */}
      {isRoundTrip && (
        <div className="mb-5 flex gap-2">
          <button
            onClick={() => setActiveTab('outbound')}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-base ease-standard ${
              activeTab === 'outbound' ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]' : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
            }`}
          >
            {t('results.outbound')} · {formatDate(route.date)}
          </button>
          <button
            onClick={() => setActiveTab('return')}
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-base ease-standard ${
              activeTab === 'return' ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]' : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
            }`}
          >
            {t('search.return')} · {formatDate(route.returnDate ?? '')}
          </button>
        </div>
      )}

      {/* Mobile Filter Toggle */}
      <button
        onClick={() => setShowFilters(!showFilters)}
        className="mb-4 flex w-full items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-3 lg:hidden"
      >
        <span className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
          <SlidersHorizontal className="h-4 w-4" /> {t('results.filters')} {activeFilterCount > 0 && <span className="badge bg-[var(--accent)] text-white">{activeFilterCount}</span>}
        </span>
        <span className="text-xs text-[var(--text-tertiary)]">{showFilters ? t('results.hide') : t('results.show')}</span>
      </button>

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        {/* Filters Sidebar */}
        <aside className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
          {/* Keyed by the toggle so opening the panel on mobile fades in
              instead of popping; the panel is stateless (state lives in
              the page), so the remount costs nothing. */}
          <div key={showFilters ? 'open' : 'closed'} className="card animate-fade-in sticky top-20 p-5">
            <div className="mb-4 flex items-center gap-2">
              <Filter className="h-4 w-4 text-[var(--text-tertiary)]" />
              <h2 className="text-sm font-bold text-[var(--text-primary)]">{t('results.filters')}</h2>
            </div>
            <FilterPanel />
          </div>
        </aside>

        {/* Results — min-w-0 so the strip's scroll row (and any wide
            card row) scrolls inside the column instead of stretching
            the grid track and the whole page on phones. */}
        <div className="min-w-0">
          {filteredTrips.length === 0 ? (
            <>
            <EmptyState
              icon={<Bus className="h-12 w-12" />}
              title={t('results.noTripsTitle')}
              message={activeFilterCount > 0 ? t('results.noTripsFiltered') : t('results.noTripsMessage')}
              action={
                activeFilterCount > 0
                  ? { label: t('results.clearFilters', { count: activeFilterCount }), onClick: clearAllFilters }
                  : { label: t('results.backToSearch'), onClick: () => navigate({ name: 'home' }) }
              }
            />
            {currentTrips.length === 0 && altDates.length > 0 && (
              <div className="card mt-4 p-5">
                <h3 className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                  <Calendar className="h-4 w-4 text-[var(--accent)]" />
                  {t('results.nearbyDaysTitle')}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {altDates.map((alt) => (
                    <button
                      key={alt.date}
                      onClick={() => pickAltDate(alt.date)}
                      className="rounded-full border border-[var(--border-subtle)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-base ease-standard hover:border-[var(--accent)]/50 hover:bg-[var(--accent)]/[0.06]"
                    >
                      {formatDate(alt.date)} · {plural('results.nearbyTrips', alt.count)}
                    </button>
                  ))}
                </div>
              </div>
            )}
            </>
          ) : (
            <>
            {/* Keyed by tab + sort so a sort/tab change re-deals the row:
                cards re-enter on the fast list stagger (bible §6) instead
                of silently reshuffling in place. Filter toggles keep their
                own enter animations; the list itself never remounts on
                slider drags. */}
            <div key={`${activeTab}-${sortBy}`} className="space-y-3">
              {filteredTrips.map((trip, idx) => {
                const avail = availableSeats(trip);
                const lowSeats = avail <= 5;
                const arr = trip.route ? arrivalInfo(trip.departure_date, trip.departure_time, trip.route.duration_minutes) : null;
                return (
                  <div key={trip.id} className="card group overflow-hidden transition-all duration-base ease-standard hover:border-[var(--border-default)] animate-fade-in" style={{ animationDelay: `calc(var(--stagger-list) * ${Math.min(idx, 6)})` }}>
                    <div className="flex flex-col sm:flex-row">
                      {/* Bus Info */}
                      <div className="flex-1 p-5">
                        <div className="flex items-start gap-4">
                          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl text-white shadow-lg transition-transform duration-base ease-standard group-hover:scale-110" style={{ backgroundColor: trip.company?.color ?? 'var(--accent)' }}>
                            <Bus className="h-6 w-6" />
                          </div>
                          <div className="flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-bold text-[var(--text-primary)]">{trip.company?.name}</h3>
                              {trip.company && <CompanyRating reviewCount={trip.company.review_count} avgRating={trip.company.avg_rating} showNumber={false} />}
                              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--success)]" />
                              {/* B-02: the bus-type badge belongs to the
                                  company row — alone on the journey line
                                  it read as a third station. */}
                              <span className="badge bg-[var(--bg-tertiary)] text-[var(--text-secondary)]">{trip.bus_type}</span>
                            </div>
                            {/* Yard handcraft (bible §6): the departure time sits ON
                                the journey line as a station — time made spatial.
                                On the first card only, the line draws itself once
                                when results land (route-line-draw, transform only),
                                then the yard goes still for comparing. */}
                            <div className="mt-2 flex flex-wrap items-center gap-4">
                              <div className="flex min-w-[220px] flex-1 items-center gap-1">
                                <span aria-hidden className="h-2 w-2 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                                <span aria-hidden className={`h-[2px] min-w-2 flex-1 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-strong)] rtl:bg-gradient-to-l ${idx === 0 ? 'route-line-draw' : ''}`} />
                                <span className="tabular flex-shrink-0 whitespace-nowrap rounded-lg bg-[var(--bg-tertiary)] px-2 py-0.5 text-base font-bold text-[var(--text-primary)]">{formatTime(trip.departure_time)}</span>
                                <span aria-hidden className={`h-[2px] min-w-2 flex-1 rounded-full bg-gradient-to-r from-[var(--accent-strong)] to-[var(--route-glow)] rtl:bg-gradient-to-l ${idx === 0 ? 'route-line-draw' : ''}`} style={idx === 0 ? { animationDelay: '200ms' } : undefined} />
                                <span aria-hidden className="h-2 w-2 flex-shrink-0 rounded-full bg-[var(--route-glow)]" />
                                {/* TEN-3: the arrival station gets its time too —
                                    the two clock times bookend the journey line
                                    (redBus/12go listing grammar) and the duration
                                    stays the quiet figure after. An overnight
                                    arrival carries "+1 day" under its own time,
                                    in amber text (route-glow itself is never
                                    text on light surfaces — index.css §6 note).
                                    The unit stacks so the row's width never
                                    grows: both chips are nowrap/shrink-0 and
                                    the line segments absorb all squeeze
                                    (probe-verified at 360px, worst-case data). */}
                                {arr && (
                                  <span className="flex flex-shrink-0 flex-col items-center gap-0.5">
                                    <span className="tabular whitespace-nowrap rounded-lg bg-[var(--bg-tertiary)] px-2 py-0.5 text-base font-bold text-[var(--text-primary)]">{arr.time}</span>
                                    {arr.plusDays === 1 && (
                                      <span className="whitespace-nowrap text-[10px] font-bold leading-none text-[var(--amber-text)]">{t('results.plusOneDay')}</span>
                                    )}
                                  </span>
                                )}
                                <span className="flex-shrink-0 whitespace-nowrap text-sm text-[var(--text-secondary)]">{formatDuration(trip.route?.duration_minutes ?? 0)}</span>
                              </div>
                            </div>
                            {/* Amenities */}
                            {(trip.company?.amenities ?? []).length > 0 && (
                              <div className="mt-2 flex flex-wrap gap-1.5">
                                {(trip.company?.amenities ?? []).slice(0, 5).map((a) => (
                                  <span key={a} className="flex items-center gap-1 rounded-lg bg-[var(--bg-tertiary)] px-2 py-1 text-[10px] font-medium text-[var(--text-secondary)]">
                                    {AMENITY_ICONS[a] ?? <CheckCircle2 className="h-3 w-3" />} {a}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                        {/* Bottom Info */}
                        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-tertiary)]">
                          {trip.company?.baggage_weight_kg != null && (
                            <span className="flex items-center gap-1"><Briefcase className="h-3.5 w-3.5" />{t('results.baggage', { kg: trip.company.baggage_weight_kg })}</span>
                          )}
                          <span className="flex items-center gap-1"><Shield className="h-3.5 w-3.5" />{t('results.freeCancel')}</span>
                          {/* ANIM-10 #6: a nearly-full bus gets one two-beat
                              settle on its seats-left count as the card lands. */}
                          <span className={`flex items-center gap-1 ${lowSeats ? 'urgency-settle' : ''}`} style={lowSeats ? { animationDelay: `calc(var(--stagger-list) * ${Math.min(idx, 6)})` } : undefined}><Armchair className={`h-3.5 w-3.5 ${lowSeats ? 'text-amber-400' : 'text-[var(--success)]'}`} />{plural('results.seatsLeft', avail)}</span>
                        </div>
                      </div>

                      {/* Price + Action */}
                      <div className="flex items-center justify-between gap-4 border-t border-[var(--border-subtle)] p-5 sm:flex-col sm:items-end sm:justify-center sm:border-l sm:border-t-0">
                        <div className="sm:text-right">
                          <p className="text-xs text-[var(--text-tertiary)]">{t('results.perSeat')}</p>
                          <p className="tabular text-2xl font-bold text-[var(--text-primary)]">{formatAFN(trip.fare)}</p>
                          <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-[var(--success)] sm:justify-end">
                            <Shield className="h-3 w-3 flex-shrink-0" />
                            {t('search.exactPrice')}
                          </p>
                        </div>
                        <button
                          onClick={() => navigate({ name: 'seats', tripId: trip.id })}
                          disabled={avail === 0}
                          className="btn-accent"
                        >
                          {avail === 0 ? t('common.full') : t('common.select')}
                          {avail > 0 && <ArrowRight className="h-4 w-4 rtl-flip" />}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {/* Along the way (return-visits Idea 4, second half): the
                route's real intermediate towns, below the results so
                comparing trips stays first — discovery after decision,
                not before it. On the return tab the strip follows the
                return direction (origin/destination swapped). Hidden
                with the empty state: a no-trips page keeps its single
                clear next action. */}
            <Suspense fallback={null}>
              <AlongWayStrip
                fromName={(activeTab === 'return' ? toCity : fromCity)?.name ?? ''}
                toName={(activeTab === 'return' ? fromCity : toCity)?.name ?? ''}
                cities={cities}
              />
            </Suspense>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
