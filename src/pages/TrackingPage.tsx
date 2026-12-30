import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Bus, ChevronLeft, MapPin, Clock, Navigation, TrendingUp } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { formatTime, formatDuration, formatDate } from '@/lib/api';
import type { BookingWithDetails } from '@/lib/types';
import { navigate } from '@/lib/router';
import { useLang, routeArrow } from '@/lib/i18n';
import { friendlyError } from '@/lib/friendlyError';
import { cityDisplayName, stopDisplayName } from '@/lib/cities';
import { routeFactFor } from '@/data/routeFacts';
import { LoadingSpinner, ErrorState } from '@/components/ui';

// Journey arc (Session 5, F11): the route drawn once as a real SVG path
// in a 760×260 viewBox, so it can never clip off a phone screen — the old
// viewBox-less path ran to x=720 inside a ~360px viewport and exited the
// right edge, and the arc hugged the top with the lower half empty.
// Origin, destination, bus and stop ticks are all placed from the path
// itself via getPointAtLength, measured in a layout effect so the first
// painted frame is already exact (the old eyeballed tops — 70%/45% — did
// not sit on the curve). The bus tile floats just above the line, its
// bottom edge on the road, so at 0% / 100% it never swallows the endpoint
// dot and its label. Stop ticks: real towns from routeFacts, in travel
// order; a route with no research simply has no ticks, never invented
// ones. Passed ticks fill in the accent; upcoming ones stay quiet.
type ArcPoint = { x: number; y: number };

function JourneyArc({ progress, stops, originLabel, destLabel }: {
  progress: number;
  stops: string[];
  originLabel: string;
  destLabel: string;
}) {
  const pathRef = useRef<SVGPathElement | null>(null);
  const [pts, setPts] = useState<{ o: ArcPoint; d: ArcPoint; bus: ArcPoint; ticks: ArcPoint[] } | null>(null);

  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    const at = (f: number): ArcPoint => {
      const p = path.getPointAtLength(Math.min(1, Math.max(0, f)) * len);
      return { x: (p.x / 760) * 100, y: (p.y / 260) * 100 };
    };
    setPts({
      o: at(0),
      d: at(1),
      bus: at(progress / 100),
      ticks: stops.map((_, i) => at((i + 1) / (stops.length + 1))),
    });
  }, [progress, stops]);

  return (
    <div className="relative h-64 overflow-hidden bg-[var(--bg-secondary)] sm:h-80">
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: 'linear-gradient(rgba(10,132,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(10,132,255,0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }} />
      {/* Route line — the arc spans the middle band of the panel
          (y 80–200 of 260), not the top third. */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 760 260" preserveAspectRatio="none">
        <defs>
          <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#30d158" />
            <stop offset={`${progress}%`} stopColor="#2E7CF6" />
            <stop offset={`${progress}%`} stopColor="rgba(255,255,255,0.1)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
          </linearGradient>
        </defs>
        <path ref={pathRef} d="M 60 200 Q 210 80 380 120 T 700 160" stroke="url(#routeGrad)" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
      {pts && (
        <>
          {/* Intermediate-stop ticks, on the arc itself. */}
          {pts.ticks.map((pt, i) => {
            const passed = ((i + 1) / (stops.length + 1)) * 100 <= progress;
            return (
              <div
                key={stops[i]}
                title={stops[i]}
                className="absolute"
                style={{ left: `${pt.x}%`, top: `${pt.y}%`, transform: 'translate(-50%, -50%)' }}
              >
                <div className={`h-2.5 w-2.5 rounded-full ${passed ? 'bg-[var(--accent)]' : 'bg-[var(--bg-primary)] ring-2 ring-[var(--text-tertiary)]/50'}`} />
              </div>
            );
          })}
          {/* Origin marker — the DOT is centred on the path point; the
              label is a separate element below it. (Centring the whole
              dot+label stack put the dot 22px above the point, right
              where the bus tile floats.) Nudged inward so a long city
              name's chip cannot clip at the panel edge. */}
          <div className="absolute" style={{ left: `${pts.o.x}%`, top: `${pts.o.y}%`, transform: 'translate(calc(-50% + 12px), -50%)' }}>
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--success)] ring-4 ring-[var(--success)]/20">
              <MapPin className="h-3 w-3 text-[var(--text-primary)]" />
            </div>
          </div>
          <span className="absolute whitespace-nowrap rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm" style={{ left: `${pts.o.x}%`, top: `calc(${pts.o.y}% + 12px)`, transform: 'translate(calc(-50% + 12px), 0)' }}>
            {originLabel}
          </span>
          {/* Bus — floats just above the road, never on top of an
              endpoint dot. */}
          <div
            className="absolute flex items-center justify-center transition-all duration-[3000ms] ease-linear"
            style={{ left: `${pts.bus.x}%`, top: `${pts.bus.y}%`, transform: 'translate(-50%, calc(-100% - 16px))' }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] text-white shadow-lg shadow-[var(--accent)]/40">
              <Bus className="h-5 w-5" />
            </div>
          </div>
          {/* Destination marker — dot on the point, label below it. */}
          <div className="absolute" style={{ left: `${pts.d.x}%`, top: `${pts.d.y}%`, transform: 'translate(calc(-50% - 12px), -50%)' }}>
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent)] ring-4 ring-[#2E7CF6]/20">
              <MapPin className="h-3 w-3 text-[var(--text-primary)]" />
            </div>
          </div>
          <span className="absolute whitespace-nowrap rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm" style={{ left: `${pts.d.x}%`, top: `calc(${pts.d.y}% + 12px)`, transform: 'translate(calc(-50% - 12px), 0)' }}>
            {destLabel}
          </span>
        </>
      )}
    </div>
  );
}

export function TrackingPage({ bookingId }: { bookingId: string }) {
  const { t, lang } = useLang();
  const [booking, setBooking] = useState<BookingWithDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const { data: b, error: bErr } = await supabase.from('bookings').select('*').eq('id', bookingId).maybeSingle();
        if (bErr) throw bErr;
        if (!b) { setError(t('tracking.bookingNotFound')); setLoading(false); return; }

        const [{ data: company }, { data: tripData }] = await Promise.all([
          supabase.from('companies').select('*').eq('id', b.company_id).maybeSingle(),
          supabase.from('trips').select('*').eq('id', b.trip_id).maybeSingle(),
        ]);

        let route = null;
        if (tripData) {
          const { data: r } = await supabase
            .from('routes')
            .select('*, origin_city:cities!routes_origin_city_id_fkey(*), destination_city:cities!routes_destination_city_id_fkey(*)')
            .eq('id', tripData.route_id)
            .maybeSingle();
          route = r;
        }

        setBooking({ ...b, company: company ?? undefined, trip: tripData ? { ...tripData, route: route ?? undefined } : undefined });
        setLoading(false);
      } catch (e) {
        setError(friendlyError(e, t, 'tracking load'));
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookingId]);

  if (loading) return <LoadingSpinner message={t('tracking.loading')} />;
  if (error) return <ErrorState message={error} />;
  if (!booking || !booking.trip) return <ErrorState message={t('tracking.bookingNotFound')} />;

  const trip = booking.trip;

  // Honest, schedule-based status: RAAH does not have live GPS yet, so the
  // progress below is calculated from the trip's scheduled departure time
  // and journey duration — never simulated.
  const durationMin = trip.route?.duration_minutes ?? 0;
  const depDate = new Date(`${trip.departure_date}T${trip.departure_time}`);
  const arrDate = new Date(depDate.getTime() + durationMin * 60000);
  const now = new Date();
  const progress = durationMin > 0
    ? Math.min(100, Math.max(0, ((now.getTime() - depDate.getTime()) / (durationMin * 60000)) * 100))
    : 0;
  const statusCode: 'scheduled' | 'completed' | 'in_transit' = now < depDate ? 'scheduled' : now > arrDate ? 'completed' : 'in_transit';
  const journeyStatus = statusCode === 'scheduled' ? t('tracking.statusScheduled') : statusCode === 'completed' ? t('tracking.statusCompleted') : t('tracking.statusInTransit');
  const arrivalTimeStr = arrDate.toTimeString().slice(0, 8);

  // Real intermediate stops for this route, in travel order (routeFacts
  // researches real towns on each road; a pair with no research simply
  // has no stops). A stop shows its localized name — city name, or the
  // stops gazetteer in cities.ts for the towns between the cities —
  // never a Latin name inside a Dari/Pashto UI, and never an invented
  // link (the AlongWayStrip rule).
  const routeFact = trip.route?.origin_city?.name && trip.route?.destination_city?.name
    ? routeFactFor(trip.route.origin_city.name, trip.route.destination_city.name)
    : undefined;
  const stops = routeFact
    ? (routeFact.reversed ? [...routeFact.fact.stops].reverse() : routeFact.fact.stops)
    : [];
  const stopLabel = (name: string) => stopDisplayName(name, lang);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={() => navigate({ name: 'bookings' })}
        className="mb-6 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
      >
        <ChevronLeft className="h-4 w-4" />
        {t('tracking.backToBookings')}
      </button>

      <div className="mb-6 flex items-center gap-2 animate-fade-in">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
          <Navigation className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">{t('tracking.journeyStatus')}</h1>
          <p className="text-sm text-[var(--text-tertiary)]">{t('tracking.basedOnSchedule')}</p>
        </div>
        <span className="ml-auto flex items-center gap-1.5 rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/10 px-3 py-1.5 text-xs font-medium text-[var(--accent)]">
          {journeyStatus}
        </span>
      </div>

      {/* Route illustration — position follows the schedule, not GPS */}
      <div className="card mb-6 overflow-hidden animate-fade-in">
        <JourneyArc
          progress={progress}
          stops={stops.map((s) => stopLabel(s))}
          originLabel={cityDisplayName(trip.route?.origin_city, lang)}
          destLabel={cityDisplayName(trip.route?.destination_city, lang)}
        />

        {/* Progress bar */}
        <div className="p-5">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-medium text-[var(--text-primary)]">{t('tracking.percentOfJourney', { percent: Math.round(progress) })}</span>
            <span className="text-[var(--text-secondary)]">
              {statusCode === 'completed' ? t('tracking.journeyCompletedScheduled') : t('tracking.remainingScheduled', { duration: formatDuration(Math.round(durationMin * (1 - progress / 100))) })}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[var(--text-primary)]/10">
            <div
              className="h-full rounded-full bg-[var(--accent)] transition-all duration-[3000ms] ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
          {stops.length > 0 && (
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-tertiary)]">
              {t('tracking.via')}: {stops.map((s) => stopLabel(s)).join(' · ')}
            </p>
          )}
        </div>
      </div>

      {/* Schedule Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { icon: <Clock className="h-5 w-5" />, label: t('tracking.departure'), value: formatTime(trip.departure_time), color: 'text-[var(--accent)]' },
          { icon: <MapPin className="h-5 w-5" />, label: t('tracking.arrivalScheduled'), value: formatTime(arrivalTimeStr), color: 'text-[var(--accent)]' },
          { icon: <TrendingUp className="h-5 w-5" />, label: t('tracking.journeyTime'), value: formatDuration(durationMin), color: 'text-[var(--accent)]' },
          { icon: <Navigation className="h-5 w-5" />, label: t('tracking.status'), value: journeyStatus, color: 'text-[var(--accent)]' },
        ].map((stat, i) => (
          <div key={i} className="card p-4 animate-fade-in" style={{ animationDelay: `calc(var(--stagger-grid) * ${Math.min(i, 6)})` }}>
            <div className={`mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--text-primary)]/5 ${stat.color}`}>
              {stat.icon}
            </div>
            <p className="text-lg font-bold text-[var(--text-primary)]">{stat.value}</p>
            <p className="text-xs text-[var(--text-tertiary)]">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Trip Details */}
      <div className="card mt-6 p-5 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl text-white shadow-lg" style={{ backgroundColor: booking.company?.color ?? '#2E7CF6' }}>
              <Bus className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-[var(--text-primary)]">{booking.company?.name}</h3>
              <p className="text-sm text-[var(--text-secondary)]">{cityDisplayName(trip.route?.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(trip.route?.destination_city, lang)}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <span className="flex items-center gap-1 text-[var(--text-secondary)]">
              <Clock className="h-3.5 w-3.5" />
              {formatDate(trip.departure_date)} · {formatTime(trip.departure_time)}
            </span>
          </div>
        </div>
      </div>

      {/* Driver Contact */}
      <div className="card mt-4 p-5 animate-fade-in">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-[var(--text-primary)]" style={{ backgroundColor: booking.company?.color ?? '#2E7CF6' }}>
            {booking.company?.driver_name?.[0] ?? t('tracking.driverFallbackInitial')}
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-[var(--text-primary)]">{booking.company?.driver_name ?? t('tracking.assignedAtBoarding')}</p>
            <p className="text-xs text-[var(--text-tertiary)]">{booking.company?.driver_phone ?? t('tracking.tba')}</p>
          </div>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-[var(--text-tertiary)]">
        {t('tracking.gpsNote')}
      </p>
    </div>
  );
}
