import { Bus, ChevronLeft, CheckCircle2, Clock, Armchair, Briefcase, Banknote, Smartphone, Loader2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { TripWithDetails } from '@/lib/types';
import { fetchTrip, fetchMyHolds, holdSeats, formatTime, formatDuration, formatAFN, formatDate, createBooking, verifyTurnstile } from '@/lib/api';
import { Turnstile } from '@/components/Turnstile';
import { FunnelSteps } from '@/components/FunnelSteps';
import { navigate } from '@/lib/router';
import { useAuth } from '@/lib/auth';
import { useLang, routeArrow } from '@/lib/i18n';
import { friendlyError, UserFacingError } from '@/lib/friendlyError';
import { normalizeAfghanPhone } from '@/lib/phone';
import { cityDisplayName } from '@/lib/cities';
import { LoadingSpinner, ErrorState, ShamsiLine } from '@/components/ui';

export function CheckoutPage({ tripId, seatNumbers }: { tripId: string; seatNumbers: number[] }) {
  const { user } = useAuth();
  const { t, plural, lang } = useLang();
  const [trip, setTrip] = useState<TripWithDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  // The passenger's name comes from their profile (full_name saved at
  // signup), never from the email address — the old default filled the
  // ticket name with the email's local part ("waliullahaziz786"), which
  // is not a name and would print on the ticket if left uncorrected.
  // Fills in when auth lands, but never overwrites what was typed.
  const profileName = (user?.user_metadata?.full_name as string | undefined)?.trim() ?? '';
  const [passengerName, setPassengerName] = useState(profileName);
  const [nameTouched, setNameTouched] = useState(false);
  useEffect(() => {
    if (!nameTouched && profileName) setPassengerName(profileName);
  }, [profileName, nameTouched]);
  const [passengerPhone, setPassengerPhone] = useState('');
  // TEN-5: the inline phone error (blur validation — see the
  // handlers below). Null means "nothing to say right now".
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [passengerId, setPassengerId] = useState('');
  // Cash at the company office is the only live payment method today.
  // HesabPay is shown as "coming soon" — no fake online processing.
  const [payMethod] = useState<'cash_office'>('cash_office');
  // Turnstile bot check: no token, no booking. The token is
  // single-use — after any failed attempt the widget remounts
  // (tsReset) so the passenger gets a fresh one.
  const [tsToken, setTsToken] = useState<string | null>(null);
  const [tsReset, setTsReset] = useState(0);
  const [holdChecked, setHoldChecked] = useState(false);
  const [holdExpired, setHoldExpired] = useState(false);
  const [holdExpiresAt, setHoldExpiresAt] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null);
  // TEN-4: the expired-hold recovery. The passenger may re-hold the
  // SAME seats in place — one tap, same proven holdSeats call, same
  // 10 minutes, no rule changes. reholdTaken marks the one honest
  // failure: a seat was lost to someone else meanwhile.
  const [reholding, setReholding] = useState(false);
  const [reholdError, setReholdError] = useState<string | null>(null);
  const [reholdTaken, setReholdTaken] = useState(false);

  useEffect(() => {
    fetchTrip(tripId)
      .then((fetchedTrip) => { setTrip(fetchedTrip); setLoading(false); })
      .catch((e) => { setError(friendlyError(e, t, 'checkout trip load')); setLoading(false); });
  }, [tripId]);

  // The seats must still be held for me — otherwise the hold ran out
  // (10 minutes) and the seats may already be back on sale.
  useEffect(() => {
    let cancelled = false;
    fetchMyHolds(tripId).then((holds) => {
      if (cancelled) return;
      const covered = seatNumbers.length > 0 && seatNumbers.every((sn) => holds.some((h) => h.seat_number === sn));
      if (!covered) {
        setHoldExpired(true);
        setHoldChecked(true);
        return;
      }
      setHoldExpiresAt(holds.map((h) => h.expires_at).sort()[0]);
      setHoldChecked(true);
    });
    return () => { cancelled = true; };
  }, [tripId, seatNumbers]);

  // Countdown to the hold deadline. At zero the seats are released —
  // but the passenger stays HERE, on the expired card, with everything
  // they typed still in state (TEN-4): the old behaviour threw them
  // back to the seat map and burned the typed details with the hold.
  useEffect(() => {
    if (!holdExpiresAt) return;
    const update = () => {
      const left = Math.max(0, Math.floor((new Date(holdExpiresAt).getTime() - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left <= 0) {
        setHoldExpiresAt(null);
        setSecondsLeft(null);
        setHoldExpired(true);
        // The Turnstile token minted for the old attempt may be
        // stale by the time they come back — clear it so the
        // remounted widget issues a fresh one before submit unlocks.
        setTsToken(null);
        setTsReset((n) => n + 1);
      }
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [holdExpiresAt, tripId]);

  // ANIM-10 #2: the hold bar's full length, captured once when the
  // countdown first lands — the drain animation runs exactly this
  // many real seconds, so the bar and the digits never disagree.
  const [holdTotal, setHoldTotal] = useState<number | null>(null);
  useEffect(() => {
    if (secondsLeft !== null && holdTotal === null) setHoldTotal(secondsLeft);
  }, [secondsLeft, holdTotal]);

  const seatTotal = trip ? trip.fare * seatNumbers.length : 0;
  const total = seatTotal;

  // TEN-4 recovery: re-run the EXISTING hold for the same trip + same
  // seats. This is a fresh claim against live inventory, never a
  // resurrection — the UNIQUE(trip, seat) guard inside holdSeats is
  // the sole judge, and a lost seat fails honestly below.
  const handleRehold = async () => {
    setReholding(true);
    setReholdError(null);
    const result = await holdSeats(tripId, seatNumbers);
    if ('error' in result) {
      // The one passenger-meaningful failure is a lost seat (the
      // 23505 conflict, worded by holdSeats as "just taken"). It gets
      // its own plain sentence through the F1 marker; every other
      // failure collapses to the shared friendly line — the api
      // layer's raw strings never reach the screen.
      if (result.error.includes('just taken')) {
        setReholdError(friendlyError(new UserFacingError(t('checkout.reholdSeatsTaken')), t, 'checkout re-hold'));
        setReholdTaken(true);
      } else {
        setReholdError(friendlyError(new Error(result.error), t, 'checkout re-hold'));
      }
      setReholding(false);
      return;
    }
    // Fresh 10 minutes on the same seats. Reset the clock state so
    // the countdown and the drain bar re-capture the new total, and
    // force a fresh Turnstile token for the return to the form.
    // Passenger name/phone/ID live in this component's state, so
    // they survive the card swap untouched — nothing to retype.
    setHoldTotal(null);
    setSecondsLeft(null);
    setHoldExpiresAt(result.expiresAt);
    setTsToken(null);
    setTsReset((n) => n + 1);
    setReholdTaken(false);
    setHoldExpired(false);
    setReholding(false);
  };

  // TEN-5: blur-time phone validation, per the Baymard/Wroblewski
  // consensus — never nag mid-typing (keystroke validation punishes
  // an unfinished number), never save the discovery for submit.
  // On blur a valid number is tidied in place to its canonical
  // +93… form (exactly what will be stored, so the passenger sees
  // the real thing), and an impossible one earns one calm line
  // under the field in his own language. Empty stays silent here —
  // the submit-time required check owns emptiness, as before.
  const handlePhoneBlur = () => {
    if (!passengerPhone.trim()) {
      setPhoneError(null);
      return;
    }
    const canonical = normalizeAfghanPhone(passengerPhone);
    if (canonical) {
      setPassengerPhone(canonical);
      setPhoneError(null);
    } else {
      setPhoneError(t('checkout.phoneInvalid'));
    }
  };
  const handlePhoneChange = (value: string) => {
    setPassengerPhone(value);
    // "Reward early": while the error is showing, clear it the
    // moment the correction becomes a valid Afghan mobile — the
    // ONLY live re-check; a still-wrong value never flickers.
    if (phoneError && normalizeAfghanPhone(value)) setPhoneError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError(null);
    if (!trip) return;
    if (!passengerName.trim() || !passengerPhone.trim()) {
      setBookingError(t('checkout.fillNamePhone'));
      return;
    }

    // TEN-5 backstop (unchanged in effect): submit re-judges the
    // number, and the booking is written with the canonical form —
    // the approved normalisation: whatever shape the passenger
    // typed, the company receives one reachable +93… number.
    const canonicalPhone = normalizeAfghanPhone(passengerPhone);
    if (!canonicalPhone) {
      setPhoneError(t('checkout.phoneInvalid'));
      setBookingError(t('checkout.phoneInvalid'));
      return;
    }

    if (!tsToken) {
      setBookingError(t('checkout.securityPending'));
      return;
    }

    setSubmitting(true);
    const human = await verifyTurnstile(tsToken);
    if (!human) {
      setBookingError(t('checkout.securityFailed'));
      setTsToken(null);
      setTsReset((n) => n + 1);
      setSubmitting(false);
      return;
    }

    const result = await createBooking(tripId, trip.company_id, seatNumbers, passengerName.trim(), canonicalPhone, passengerId.trim() || null, total, false, 0, { channel: 'online', paymentMethod: payMethod });

    if ('error' in result) {
      setBookingError(result.error);
      setSubmitting(false);
      return;
    }

    navigate({ name: 'ticket', bookingId: result.id });
  };

  if (loading) return <LoadingSpinner message={t('checkout.loading')} />;
  if (error) return <ErrorState message={error} />;
  if (!trip) return <ErrorState message={t('checkout.tripNotFound')} />;
  if (seatNumbers.length === 0) {
    navigate({ name: 'seats', tripId });
    return null;
  }
  if (!holdChecked) return <LoadingSpinner message={t('checkout.checkingHold')} />;
  if (holdExpired) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="card p-8 text-center animate-fade-in">
          <Clock className="mx-auto h-10 w-10 text-amber-400" />
          <h1 className="mt-4 text-xl font-bold text-[var(--text-primary)]">{t('checkout.holdExpiredTitle')}</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">{t('checkout.holdExpiredMessage')}</p>
          {reholdError && (
            <div className="mt-5 rounded-2xl border border-[var(--error)]/20 bg-[var(--error)]/5 px-4 py-3 animate-fade-in">
              <p className="text-sm text-[var(--error)]">{reholdError}</p>
            </div>
          )}
          {reholdTaken ? (
            <button onClick={() => navigate({ name: 'seats', tripId })} className="btn-primary mt-6">
              <ChevronLeft className="h-4 w-4" />
              {t('checkout.backToSeats')}
            </button>
          ) : (
            <div className="mt-6 flex flex-col items-center gap-3">
              <button onClick={handleRehold} disabled={reholding} className="btn-primary">
                {reholding && <Loader2 className="h-4 w-4 animate-spin" />}
                {reholding ? t('checkout.reholding') : t('checkout.reholdSeats')}
              </button>
              <button onClick={() => navigate({ name: 'seats', tripId })} className="btn-ghost">
                <ChevronLeft className="h-4 w-4" />
                {t('checkout.backToSeats')}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <button onClick={() => navigate({ name: 'seats', tripId })} className="mb-6 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">
        <ChevronLeft className="h-4 w-4" />
        {t('checkout.backToSeats')}
      </button>

      <FunnelSteps current={3} />

      <h1 className="font-display mb-6 text-2xl font-bold tracking-tight text-[var(--text-primary)] animate-fade-in">{t('checkout.title')}</h1>

      {/* Trip Summary */}
      <div className="card mb-5 p-5 animate-fade-in">
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl text-white shadow-lg" style={{ backgroundColor: trip.company?.color ?? '#2E7CF6' }}>
            <Bus className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-[var(--text-primary)]">{trip.company?.name}</h3>
            <p className="text-sm text-[var(--text-secondary)]">{cityDisplayName(trip.route?.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(trip.route?.destination_city, lang)}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3 pt-4 text-center">
          <div><p className="text-xs text-[var(--text-tertiary)]">{t('search.date')}</p><p className="text-sm font-semibold text-[var(--text-primary)]">{formatDate(trip.departure_date)}</p><ShamsiLine date={trip.departure_date} /></div>
          <div><p className="text-xs text-[var(--text-tertiary)]">{t('checkout.departure')}</p><p className="text-sm font-semibold text-[var(--text-primary)]">{formatTime(trip.departure_time)}</p></div>
          <div><p className="text-xs text-[var(--text-tertiary)]">{t('checkout.duration')}</p><p className="text-sm font-semibold text-[var(--text-primary)]">{formatDuration(trip.route?.duration_minutes ?? 0)}</p></div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
          {seatNumbers.map((s) => (
            <span key={s} className="badge bg-[var(--accent)]/10 text-[var(--accent)]"><Armchair className="h-3.5 w-3.5" />{t('checkout.seat', { seat: s })}</span>
          ))}
        </div>
      </div>

      {bookingError && (
        <div className="mb-5 rounded-2xl border border-[var(--error)]/20 bg-[var(--error)]/5 px-4 py-3 animate-fade-in">
          <p className="text-sm text-[var(--error)]">{bookingError}</p>
        </div>
      )}

      {secondsLeft !== null && (
        <div className="mb-5 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-3 animate-fade-in">
          <p className="tabular flex items-center gap-2 text-sm font-medium text-amber-400">
            <Clock className="h-4 w-4" />
            {t('checkout.holdCountdown', { time: `${Math.floor(secondsLeft / 60)}:${String(secondsLeft % 60).padStart(2, '0')}` })}
          </p>
          {/* ANIM-10 #2: the hold as a draining bar — one linear
              scaleX over the real remaining seconds (transform only;
              absent in calm/still/reduced-motion, digits rule there). */}
          {holdTotal !== null && holdTotal > 0 && (
            <div className="hold-bar mt-2.5 h-1 overflow-hidden rounded-full bg-amber-400/20" aria-hidden>
              <div className="hold-bar-fill h-full w-full rounded-full bg-amber-400" style={{ animationDuration: `${holdTotal * 1000}ms` }} />
            </div>
          )}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Passenger */}
        <div className="card p-6 animate-fade-in" style={{ animationDelay: "calc(var(--stagger-grid) * 1)" }}>
          <h3 className="mb-4 flex items-center gap-2 font-bold text-[var(--text-primary)]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-[var(--text-primary)]">1</span>
            {t('checkout.passengerDetails')}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="checkout-passenger-name" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">{t('checkout.fullName')}</label>
              <input id="checkout-passenger-name" type="text" autoComplete="name" required value={passengerName} onChange={(e) => { setNameTouched(true); setPassengerName(e.target.value); }} placeholder={t('checkout.enterPassengerName')} className="input-field" />
            </div>
            <div>
              <label htmlFor="checkout-passenger-phone" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">{t('checkout.phoneNumber')}</label>
              <input id="checkout-passenger-phone" type="tel" dir="ltr" autoComplete="tel" required value={passengerPhone} onChange={(e) => handlePhoneChange(e.target.value)} onBlur={handlePhoneBlur} placeholder="+93 ..." className="input-field" aria-invalid={phoneError ? true : undefined} aria-describedby={phoneError ? 'checkout-passenger-phone-error' : undefined} />
              {phoneError && (
                <p id="checkout-passenger-phone-error" className="mt-1.5 text-sm text-[var(--error)] animate-fade-in" role="alert">{phoneError}</p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="checkout-passenger-id" className="mb-1.5 block text-sm font-medium text-[var(--text-tertiary)]">{t('checkout.idNumberOptional')}</label>
              {/* No autocomplete token exists in the WHATWG vocabulary for a
                  national ID number — TEN-6 research: an invented token is a
                  wrong token, and a wrong token is worse than none. */}
              <input id="checkout-passenger-id" type="text" value={passengerId} onChange={(e) => setPassengerId(e.target.value)} placeholder={t('checkout.idPlaceholder')} className="input-field" />
            </div>
          </div>
        </div>

        {/* Baggage Reminder */}
        <div className="card p-4 animate-fade-in" style={{ animationDelay: "calc(var(--stagger-grid) * 2)" }}>
          <div className="flex items-start gap-3">
            <Briefcase className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--accent)]" />
            <div className="text-sm">
              <p className="font-semibold text-[var(--text-primary)]">{t('checkout.baggageIncluded')}</p>
              <p className="text-xs text-[var(--text-secondary)]">{trip.company?.baggage_weight_kg != null ? `${t('checkout.baggageChecked', { weight: trip.company.baggage_weight_kg, dimensions: trip.company.baggage_dimensions ?? '–' })} + ` : ''}{trip.company?.hand_luggage_allowed ? t('checkout.handLuggage') : t('checkout.noHandLuggage')}</p>
            </div>
          </div>
        </div>

        {/* Payment */}
        <div className="card p-6 animate-fade-in" style={{ animationDelay: "calc(var(--stagger-grid) * 3)" }}>
          <h3 className="mb-4 flex items-center gap-2 font-bold text-[var(--text-primary)]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-[var(--text-primary)]">2</span>
            {t('checkout.howToPay')}
          </h3>

          <div className="space-y-3">
            {/* Cash at office — the live method */}
            <div className={`rounded-2xl border-2 p-4 transition-colors ${payMethod === 'cash_office' ? 'border-[var(--accent)] bg-[var(--accent)]/[0.04]' : 'border-[var(--border-subtle)]'}`}>
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-[var(--success)]/15 text-[var(--success)]">
                  <Banknote className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-bold text-[var(--text-primary)]">{t('checkout.payCashOffice')}</p>
                    <span className="badge bg-[var(--success)]/10 text-[var(--success)]">{t('checkout.recommended')}</span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {t('checkout.payCashDesc', { company: trip.company?.name ?? t('checkout.companyFallback') })}
                  </p>
                </div>
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--accent)]" />
              </div>
            </div>

            {/* HesabPay — not live yet, honestly disabled */}
            <div className="cursor-not-allowed rounded-2xl border-2 border-[var(--border-subtle)] p-4 opacity-55" aria-disabled="true">
              <div className="flex items-start gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-[var(--text-primary)]/5 text-[var(--text-secondary)]">
                  <Smartphone className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-bold text-[var(--text-primary)]">{t('checkout.hesabPayTitle')}</p>
                    <span className="badge bg-amber-400/10 text-amber-400">{t('checkout.comingSoon')}</span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {t('checkout.hesabPayDesc')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security check — Cloudflare Turnstile */}
        <div className="card p-6 animate-fade-in" style={{ animationDelay: "calc(var(--stagger-grid) * 4)" }}>
          <h3 className="mb-2 flex items-center gap-2 font-bold text-[var(--text-primary)]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-[var(--text-primary)]">3</span>
            {t('checkout.securityTitle')}
          </h3>
          <p className="mb-4 text-sm text-[var(--text-secondary)]">{t('checkout.securityNote')}</p>
          <Turnstile onToken={setTsToken} resetKey={tsReset} />
        </div>

        {/* Total */}
        <div className="card p-6 animate-fade-in" style={{ animationDelay: "calc(var(--stagger-grid) * 5)" }}>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--text-secondary)]">{plural('checkout.seatsTotal', seatNumbers.length, { fare: formatAFN(trip.fare) })}</span>
              <span className="text-[var(--text-primary)]">{formatAFN(trip.fare * seatNumbers.length)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--text-secondary)]">{t('checkout.bookingFee')}</span>
              <span className="text-[var(--success)]">{t('checkout.free')}</span>
            </div>
            <div className="border-t border-[var(--border-subtle)] pt-3">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[var(--text-primary)]">{t('checkout.totalToPay')}</span>
                <span className="tabular text-2xl font-bold text-[var(--text-primary)]">{formatAFN(total)}</span>
              </div>
            </div>
          </div>

          {/* Reassurance at the decision point (cash-culture trust):
              the two facts that make a first-time online buyer safe —
              the real free-cancellation window and pay-nothing-now —
              stated once, plainly, right where the finger hesitates. */}
          <p className="mt-4 flex items-start gap-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
            <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--success)]" />
            {t('checkout.reassurance')}
          </p>

          <button type="submit" disabled={submitting} className="btn-primary mt-5 w-full">
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitting ? t('checkout.processing') : t('checkout.confirmBooking')}
            {!submitting && <CheckCircle2 className="h-4 w-4" />}
          </button>
          <p className="mt-3 text-center text-xs text-[var(--text-tertiary)]">
            {t('checkout.confirmNote')}
          </p>
        </div>
      </form>
    </div>
  );
}
