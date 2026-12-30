import { Bus, Armchair, ChevronLeft, ArrowRight, Clock, Calendar, User, X, Info, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { TripWithDetails } from '@/lib/types';
import { fetchTrip, fetchMyHolds, holdSeats, formatTime, formatDuration, formatAFN, formatDate } from '@/lib/api';
import { navigate } from '@/lib/router';
import { useLang, routeArrow } from '@/lib/i18n';
import { friendlyError } from '@/lib/friendlyError';
import { cityDisplayName } from '@/lib/cities';
import { useAuth } from '@/lib/auth';
import { ErrorState } from '@/components/ui';
import { FunnelSteps } from '@/components/FunnelSteps';
import { RouteLine } from '@/components/RouteLine';

/** Loading skeleton — holds the summary + seat-map shape while the trip
 *  loads, so the seat grid lands without a jump (Design v1 §6). */
function SeatsSkeleton() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="shimmer mb-6 h-[92px] rounded-[18px]" />
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="shimmer h-[480px] rounded-[18px]" />
        <div className="shimmer h-[280px] rounded-[18px]" />
      </div>
    </div>
  );
}

export function SeatSelectionPage({ tripId }: { tripId: string }) {
  const { t, lang } = useLang();
  const { user } = useAuth();
  const [trip, setTrip] = useState<TripWithDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // Retry counter for the LOAD only. The load is read-only (trip + my
  // holds SELECTs) — re-running it can never place a hold or a booking,
  // so a manual retry here is safe. The hold itself (handleContinue)
  // deliberately gets NO retry: it writes state.
  const [retryKey, setRetryKey] = useState(0);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [myHoldSeats, setMyHoldSeats] = useState<number[]>([]);
  const [holding, setHolding] = useState(false);
  const [holdError, setHoldError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([fetchTrip(tripId), fetchMyHolds(tripId)])
      .then(([t, holds]) => {
        setTrip(t);
        const mine = holds.map((h) => h.seat_number);
        setMyHoldSeats(mine);
        const booked = t?.booked_seats ?? [];
        setSelectedSeats(mine.filter((sn) => !booked.includes(sn)).sort((a, b) => a - b));
        setLoading(false);
      })
      .catch((e) => { setError(friendlyError(e, t, 'seat page load')); setLoading(false); });
  }, [tripId, retryKey]);

  const bookedSeats = trip?.booked_seats ?? [];
  const heldByOthers = (trip?.held_seats ?? []).filter(
    (sn) => !myHoldSeats.includes(sn) && !bookedSeats.includes(sn)
  );

  const toggleSeat = (seat: number) => {
    // Bounds-check: seats beyond total_seats do not exist on this bus and
    // must never be selected, held, or booked (partial last rows).
    if (!trip || seat < 1 || seat > trip.total_seats) return;
    if (bookedSeats.includes(seat) || heldByOthers.includes(seat)) return;
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat].sort((a, b) => a - b)
    );
  };

  const handleContinue = async () => {
    setHoldError(null);
    setHolding(true);
    const result = await holdSeats(tripId, selectedSeats);
    if ('error' in result) {
      setHoldError(result.error);
      setHolding(false);
      return;
    }
    navigate({ name: 'checkout', tripId, seatNumbers: selectedSeats });
  };

  if (loading) return <SeatsSkeleton />;
  if (error) return <ErrorState message={error} action={{ label: t('common.tryAgain'), onClick: () => { setError(null); setLoading(true); setRetryKey((k) => k + 1); } }} />;
  if (!trip) return <ErrorState message={t('seats.tripNotFound')} />;

  const totalSeats = trip.total_seats;
  const seatsPerRow = 4;
  const rows = Math.ceil(totalSeats / seatsPerRow);
  const availCount = totalSeats - bookedSeats.length - heldByOthers.length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={() => navigate({ name: 'search', fromCityId: trip.route?.origin_city_id ?? '', toCityId: trip.route?.destination_city_id ?? '', date: trip.departure_date })}
        className="mb-6 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
      >
        <ChevronLeft className="h-4 w-4" />
        {t('seats.backToResults')}
      </button>

      <FunnelSteps current={2} />

      {/* Trip Summary */}
      <div className="card mb-6 p-5 animate-fade-in">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg" style={{ backgroundColor: trip.company?.color ?? '#2E7CF6' }}>
              <Bus className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-bold text-[var(--text-primary)]">{trip.company?.name}</h2>
              <div className="mt-0.5 flex flex-wrap items-center gap-3 text-sm text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-primary)]">{formatTime(trip.departure_time)}</span>
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{formatDuration(trip.route?.duration_minutes ?? 0)}</span>
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{formatDate(trip.departure_date)}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {/* B-04: one anatomy — both blocks read from the same
                start edge (centred text in different-width blocks
                put the two labels on different axes). */}
            <div className="text-start">
              <p className="text-xs text-[var(--text-tertiary)]">{t('seats.route')}</p>
              <p className="text-sm font-bold text-[var(--text-primary)]">{cityDisplayName(trip.route?.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(trip.route?.destination_city, lang)}</p>
            </div>
            <div className="text-start">
              <p className="text-xs text-[var(--text-tertiary)]">{t('seats.perSeat')}</p>
              <p className="tabular text-lg font-bold text-[var(--text-primary)]">{formatAFN(trip.fare)}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Bus Layout — the xs tightening (p-4, p-3, gap-2, w-4) is the
            1.4.10 reflow budget: at 320px the four 44px seats + aisle +
            gaps need 224px, and the card + bus padding must fit the
            remaining 64px. The 44px tap targets never shrink. */}
        <div className="card p-4 animate-fade-in sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-bold text-[var(--text-primary)]">{t('seats.selectYourSeats')}</h3>
          </div>

          {/* Seat Map Legend — S6-10: the swatches mirror the seat
              map itself (same border/fill colours as the SeatButton
              states). No letters: the map shows seat numbers, so
              letters here described a map that doesn't exist. */}
          <div className="mb-5 flex flex-wrap items-center gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-4 py-3">
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="h-6 w-6 rounded-lg border-2 border-[var(--border-default)] bg-[var(--text-primary)]/5" />
              <span className="text-xs text-[var(--text-secondary)]">{t('seats.available')}</span>
            </div>
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="h-6 w-6 rounded-lg border-2 border-[var(--accent)] bg-[var(--accent)] shadow-lg shadow-[var(--accent)]/30" />
              <span className="text-xs text-[var(--text-secondary)]">{t('seats.selected')}</span>
            </div>
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="h-6 w-6 rounded-lg border-2 border-[var(--border-subtle)] bg-[var(--text-primary)]/10" />
              <span className="text-xs text-[var(--text-secondary)]">{t('seats.taken')}</span>
            </div>
            <div className="flex items-center gap-2">
              <div aria-hidden="true" className="h-6 w-6 rounded-lg border-2 border-amber-400/40 bg-amber-400/10" />
              <span className="text-xs text-[var(--text-secondary)]">{t('seats.held')}</span>
            </div>
            {/* B-05: no Driver entry in the legend — the driver is
                not a seat state; the bus diagram's own labelled
                Driver pill marks the front of the bus. */}
            <div className="ml-auto flex items-center gap-1 text-xs text-[var(--text-tertiary)]">
              <Info className="h-3.5 w-3.5" />
              {t('seats.aisleNote')}
            </div>
          </div>

          {/* Bus Visual — the cabin you walk into (bible §7): a drawn
              nose — windshield arc + driver's wheel on the reading-start
              side (mirrored in RTL like every other road motif) — and
              the road itself running down the aisle as a hairline thread. */}
          <div className="mx-auto max-w-sm rounded-3xl border-2 border-[var(--border-subtle)] bg-[var(--bg-tertiary)] p-3 sm:p-5">
            <div className="mb-4" aria-hidden="true">
              <svg viewBox="0 0 320 56" className="w-full rtl:-scale-x-100" fill="none">
                <path d="M12 50 Q160 -6 308 50" stroke="var(--border-default)" strokeWidth="2" strokeLinecap="round" />
                <g transform="translate(46 36)" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round">
                  <circle r="13" />
                  <circle r="3" fill="var(--text-secondary)" stroke="none" />
                  <path d="M0 -13 L0 0 M-11 7 L0 0 M11 7 L0 0" />
                </g>
              </svg>
              <div className="mt-1 flex items-center gap-1.5">
                <div className="flex items-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-400/10 px-3 py-1.5">
                  <Bus className="h-4 w-4 text-amber-400" />
                  <span className="text-xs font-medium text-amber-400">{t('seats.driver')}</span>
                </div>
              </div>
            </div>

            <div className="relative space-y-3">
              {/* Aisle thread — the road continues inside the bus. Static
                  hairline, pointer-transparent, never a loop. F15: the
                  orphan amber dot that used to cap this thread is gone —
                  amber is rationed to meaning, and a dot with no label
                  or function read as a rendering artifact. The labelled
                  Driver pill above stays the front-of-bus marker. */}
              <div aria-hidden="true" className="pointer-events-none absolute bottom-1 left-1/2 top-1 w-px -translate-x-1/2 bg-gradient-to-b from-[var(--accent)]/70 via-[var(--accent)]/30 to-[var(--route-glow)]/70" />
              {Array.from({ length: rows }, (_, rowIdx) => {
                const seatBase = rowIdx * seatsPerRow;
                return (
                  <div key={rowIdx} className="flex items-center justify-center gap-2 sm:gap-3">
                    <SeatButton seat={seatBase + 1} booked={bookedSeats.includes(seatBase + 1) || seatBase + 1 > totalSeats} held={heldByOthers.includes(seatBase + 1)} selected={selectedSeats.includes(seatBase + 1)} onClick={() => toggleSeat(seatBase + 1)} disabled={seatBase + 1 > totalSeats} />
                    <SeatButton seat={seatBase + 2} booked={bookedSeats.includes(seatBase + 2) || seatBase + 2 > totalSeats} held={heldByOthers.includes(seatBase + 2)} selected={selectedSeats.includes(seatBase + 2)} onClick={() => toggleSeat(seatBase + 2)} disabled={seatBase + 2 > totalSeats} />
                    <div className="w-4 sm:w-8" />
                    <SeatButton seat={seatBase + 3} booked={bookedSeats.includes(seatBase + 3) || seatBase + 3 > totalSeats} held={heldByOthers.includes(seatBase + 3)} selected={selectedSeats.includes(seatBase + 3)} onClick={() => toggleSeat(seatBase + 3)} disabled={seatBase + 3 > totalSeats} />
                    <SeatButton seat={seatBase + 4} booked={bookedSeats.includes(seatBase + 4) || seatBase + 4 > totalSeats} held={heldByOthers.includes(seatBase + 4)} selected={selectedSeats.includes(seatBase + 4)} onClick={() => toggleSeat(seatBase + 4)} disabled={seatBase + 4 > totalSeats} />
                  </div>
                );
              })}
            </div>

            <div className="mt-4 border-t-2 border-dashed border-[var(--border-subtle)] pt-3 text-center">
              <span className="text-xs text-[var(--text-tertiary)]">{t('seats.backOfBus')}</span>
            </div>
          </div>

          <p className="mt-4 text-center text-sm text-[var(--text-secondary)]">{t('seats.seatsAvailable', { available: availCount, total: totalSeats })}</p>
        </div>

        {/* Summary */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <div className="card p-5 animate-fade-in delay-100">
            <h3 className="mb-4 font-bold text-[var(--text-primary)]">{t('seats.yourSelection')}</h3>

            {/* The joyful moment (bible §7): the moment a seat turns
                amber, the summary's mini journey line lights origin →
                destination with the seat numbers stamped on it — your
                place in the journey, literally plotted. Static line
                (no travelling light — this is a task moment). */}
            {selectedSeats.length > 0 && (
              <div className="animate-crossfade mb-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-3 py-2.5">
                <RouteLine from={cityDisplayName(trip.route?.origin_city, lang)} to={cityDisplayName(trip.route?.destination_city, lang)} />
                <p className="mt-2 text-center">
                  <span className="inline-flex rounded-full border border-[var(--route-glow)]/50 bg-[var(--route-glow)]/10 px-3 py-1 text-xs font-bold text-amber-500">
                    {selectedSeats.map((s) => t('seats.seatLabel', { seat: s })).join(' · ')}
                  </span>
                </p>
              </div>
            )}

            {selectedSeats.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] py-10 text-center">
                <Armchair className="mx-auto h-8 w-8 text-[var(--text-tertiary)]" />
                <p className="mt-2 text-sm text-[var(--text-tertiary)]">{t('seats.noSeatsSelected')}</p>
              </div>
            ) : (
              <div className="space-y-2">
                {selectedSeats.map((s) => (
                  <div key={s} className="animate-crossfade flex items-center justify-between rounded-xl bg-[var(--accent)]/10 px-3 py-2.5">
                    <span className="flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                      <Armchair className="h-4 w-4" />
                      {t('seats.seatLabel', { seat: s })}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[var(--accent)]">{formatAFN(trip.fare)}</span>
                      <button onClick={() => toggleSeat(s)} aria-label={t('seats.removeSeat', { seat: s })} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--text-tertiary)] transition-colors hover:text-[var(--error)]">
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {selectedSeats.length > 0 && (
              <>
                <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-[var(--text-secondary)]">{t(selectedSeats.length > 1 ? 'seats.seatLinePlural' : 'seats.seatLineSingular', { count: selectedSeats.length, price: formatAFN(trip.fare) })}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-sm font-semibold text-[var(--text-primary)]">{t('seats.total')}</span>
                    {/* ANIM-10 #1: the total nods when it changes (keyed
                        remount replays one settle; the value itself is
                        never tweened — it is always the true fare). */}
                    <span key={selectedSeats.length} className="total-nod tabular text-xl font-bold text-[var(--text-primary)]">{formatAFN(trip.fare * selectedSeats.length)}</span>
                  </div>
                </div>

                {user ? (
                  <>
                    <button onClick={handleContinue} disabled={holding} className="btn-primary mt-4 w-full">
                      {holding ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                      {holding ? t('seats.holding') : t('seats.continueCheckout')}
                      {!holding && <ArrowRight className="h-4 w-4 rtl-flip" />}
                    </button>
                    {holdError && <p className="mt-2 text-center text-xs text-[var(--error)]">{holdError}</p>}
                  </>
                ) : (
                  <div className="mt-4 space-y-2">
                    <p className="text-center text-xs text-[var(--text-tertiary)]">{t('seats.pleaseSignIn')}</p>
                    <button onClick={() => navigate({ name: 'signin' })} className="btn-primary w-full">
                      <User className="h-4 w-4" />
                      {t('seats.signInToBook')}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SeatButton({ seat, booked, held, selected, disabled, onClick }: { seat: number; booked: boolean; held?: boolean; selected: boolean; disabled?: boolean; onClick: () => void }) {
  const { t } = useLang();
  if (disabled) return <div className="h-11 w-11 opacity-0" />;

  return (
    <button
      onClick={onClick}
      disabled={booked || held}
      aria-pressed={selected}
      aria-label={booked ? t('seats.seatTaken', { seat }) : held ? t('seats.seatHeld', { seat }) : t('seats.seatLabel', { seat })}
      className={`flex h-11 w-11 items-center justify-center rounded-[10px] border-2 text-xs font-semibold transition-all duration-200 ${
        booked
          ? 'cursor-not-allowed border-[var(--border-subtle)] bg-[var(--text-primary)]/10 text-[var(--text-tertiary)]'
          : held
          ? 'cursor-not-allowed border-amber-400/40 bg-amber-400/10 text-amber-400'
          : selected
          ? 'seat-pop border-[var(--accent)] bg-[var(--accent)] text-white shadow-lg shadow-[var(--accent)]/30'
          : 'border-[var(--border-default)] bg-[var(--text-primary)]/5 text-[var(--text-secondary)] hover:border-[var(--accent)]/50 hover:bg-[var(--accent)]/10 active:scale-95'
      }`}
      title={booked ? t('seats.seatTaken', { seat }) : held ? t('seats.seatHeld', { seat }) : t('seats.seatLabel', { seat })}
    >
      {seat}
    </button>
  );
}
