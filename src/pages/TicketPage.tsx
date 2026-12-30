import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import QRCode from 'qrcode';
import { Bus, CheckCircle2, Calendar, CalendarPlus, Clock, Armchair, Download, Home, Ticket, QrCode, MessageSquare, Smartphone, Briefcase, Phone, Navigation, Banknote, Share2, WifiOff, Maximize2, X } from 'lucide-react';
import type { BookingWithDetails, TripWithDetails, Payment } from '@/lib/types';
import { supabase } from '@/lib/supabase';
import { formatTime, formatDuration, formatAFN, formatDate, fetchBookingPayment, arrivalInfo } from '@/lib/api';
import { navigate } from '@/lib/router';
import { useLang, routeArrow } from '@/lib/i18n';
import { seatList, seatListPlain } from '@/lib/bidi';
import { Ltr } from '@/components/Ltr';
import { friendlyError } from '@/lib/friendlyError';
import { cityDisplayName } from '@/lib/cities';
import { downloadTripCalendar } from '@/lib/calendar';
import { telHref, formatPhoneDisplay } from '@/lib/phone';
import { LoadingSpinner, ErrorState, ShamsiLine } from '@/components/ui';

export function TicketPage({ bookingId }: { bookingId: string }) {
  const { t, plural, lang } = useLang();
  const [booking, setBooking] = useState<BookingWithDetails | null>(null);
  const [payment, setPayment] = useState<Payment | null>(null);
  const [trip, setTrip] = useState<TripWithDetails | null>(null);
  const [seats, setSeats] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  // True only when the LOAD itself failed (network/DB) — a booking that
  // genuinely does not exist gets no retry button. The load is read-only
  // (bookings/trips/seats SELECTs), so re-running it is always safe.
  const [loadFailed, setLoadFailed] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [qrUrl, setQrUrl] = useState<string>('');
  // TEN-8: the payload string is kept so the full-screen scan mode can
  // re-render the IDENTICAL code at gate size — same string in, same
  // code out, only the stage grows.
  const [qrPayload, setQrPayload] = useState('');
  const [qrScan, setQrScan] = useState(false);
  const [qrScanUrl, setQrScanUrl] = useState('');
  // True while the history entry lent to scan mode is still on the
  // stack (hardware back pops it; the UI close pops it deliberately).
  const qrPushed = useRef(false);
  // Offline keepsake: when a load fails, a copy this phone saved on an
  // earlier successful view is shown instead of a dead error — the
  // passenger at a terminal with no signal still holds their ticket.
  // savedAt is the snapshot time; null means the live load is showing.
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const { data: b, error: bErr } = await supabase.from('bookings').select('*').eq('id', bookingId).maybeSingle();
        if (bErr) throw bErr;
        if (!b) { setError(t('ticket.bookingNotFound')); setLoading(false); return; }

        const [{ data: company }, { data: tripData }, { data: bs }] = await Promise.all([
          supabase.from('companies').select('*').eq('id', b.company_id).maybeSingle(),
          supabase.from('trips').select('*').eq('id', b.trip_id).maybeSingle(),
          supabase.from('booking_seats').select('*').eq('booking_id', b.id),
        ]);

        let route = null;
        if (tripData) {
          const { data: r } = await supabase
            .from('routes')
            .select('*, origin_city:cities!routes_origin_city_id_fkey(*), destination_city:cities!routes_destination_city_id_fkey(*)')
            .eq('id', tripData.route_id).maybeSingle();
          route = r;
        }

        const bookingObj: BookingWithDetails = { ...b, company: company ?? undefined, trip: tripData ? { ...tripData, route: route ?? undefined } : undefined };
        // Payment ledger row (migration 009) — drives the pay-at-office
        // banner below. Null for bookings made before the ledger existed.
        const paymentRow = await fetchBookingPayment(b.id);
        const tripObj: TripWithDetails | null = tripData ? { ...tripData, company: company ?? undefined, route: route ?? undefined, booked_seats: [] } : null;
        const seatList = (bs ?? []).map((s) => s.seat_number).sort((a, b2) => a - b2);
        // Real, scannable QR: carries the booking reference so staff can verify it against the trip's passenger list.
        const payload = `RAAH-TICKET|${b.booking_ref}|${b.trip_id}|SEATS:${seatList.join(',')}`;
        setBooking(bookingObj);
        setPayment(paymentRow);
        setTrip(tripObj);
        setSeats(seatList);
        setQrUrl(await QRCode.toDataURL(payload, { width: 220, margin: 1 }));
        setQrPayload(payload);
        setSavedAt(null);
        setLoading(false);
        // Save the keepsake on THIS phone (display-only copy of what the
        // passenger just saw — the database stays the only truth). If a
        // later open has no connection, the catch below revives it with
        // an honest "saved copy" banner instead of stranding them.
        try {
          localStorage.setItem(`raah-ticket-${bookingId}`, JSON.stringify({ v: 1, savedAt: Date.now(), booking: bookingObj, payment: paymentRow, trip: tripObj, seats: seatList, payload }));
        } catch { /* storage full/blocked — the live ticket still shows */ }
      } catch (e) {
        // The load failed — revive this phone's saved copy if one exists.
        try {
          const raw = localStorage.getItem(`raah-ticket-${bookingId}`);
          const snap = raw ? JSON.parse(raw) : null;
          if (snap && snap.booking && snap.booking.id === bookingId && snap.trip && snap.payload) {
            setBooking(snap.booking);
            setPayment(snap.payment ?? null);
            setTrip(snap.trip);
            setSeats(snap.seats ?? []);
            setQrUrl(await QRCode.toDataURL(snap.payload, { width: 220, margin: 1 }));
            setQrPayload(snap.payload);
            setSavedAt(typeof snap.savedAt === 'number' ? snap.savedAt : Date.now());
            setError(null);
            setLoadFailed(false);
            setLoading(false);
            return;
          }
        } catch { /* no usable copy — fall through to the error state */ }
        setError(friendlyError(e, t, 'ticket load'));
        setLoadFailed(true);
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookingId, retryKey]);

  // TEN-8: open the scan mode — render the same payload at gate size
  // (880px art; margin 4 = the ISO/IEC 18004 quiet zone, four modules,
  // inside the image itself, before the overlay's own white padding),
  // then lend the mode one history entry so the hardware back button
  // closes the code instead of leaving the ticket.
  const openQrScan = async () => {
    if (!qrPayload) return;
    try { setQrScanUrl(await QRCode.toDataURL(qrPayload, { width: 880, margin: 4 })); }
    catch { setQrScanUrl(qrUrl); }
    try {
      window.history.pushState({ ...(window.history.state ?? {}), raahQrScan: true }, '');
      qrPushed.current = true;
    } catch { qrPushed.current = false; }
    setQrScan(true);
  };
  const closeQrScan = () => {
    if (qrPushed.current) {
      // Pop the lent entry; the popstate listener below performs the
      // close. The flag drops FIRST so a double-invocation (the X
      // button bubbles to the overlay's own tap handler) can never
      // pop two entries.
      qrPushed.current = false;
      window.history.back();
    } else {
      setQrScan(false);
    }
  };

  // TEN-8: while scan mode is open — hold the screen awake (Wake Lock:
  // progressive enhancement, no permission prompt, silently absent
  // where unsupported; the OS takes it back when the tab hides, so it
  // is re-requested on return), freeze the page behind, and close on
  // Escape or hardware back. Everything is released on close.
  useEffect(() => {
    if (!qrScan) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let sentinel: { release: () => void } | null = null;
    const nav = navigator as Navigator & {
      wakeLock?: { request: (type: 'screen') => Promise<{ release: () => void }> };
    };
    const requestLock = async () => {
      if (!nav.wakeLock || document.visibilityState !== 'visible') return;
      try { sentinel = await nav.wakeLock.request('screen'); } catch { sentinel = null; }
    };
    void requestLock();
    const onVis = () => { if (document.visibilityState === 'visible') void requestLock(); };
    document.addEventListener('visibilitychange', onVis);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeQrScan(); };
    window.addEventListener('keydown', onKey);
    const onPop = () => { qrPushed.current = false; setQrScan(false); };
    window.addEventListener('popstate', onPop);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('popstate', onPop);
      try { sentinel?.release(); } catch { /* the OS already took it back */ }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qrScan]);

  if (loading) return <LoadingSpinner message={t('ticket.loading')} />;
  if (error) return <ErrorState message={error} action={loadFailed ? { label: t('common.tryAgain'), onClick: () => { setError(null); setLoadFailed(false); setLoading(true); setRetryKey((k) => k + 1); } } : undefined} />;
  if (!booking || !trip) return <ErrorState message={t('ticket.notFound')} />;

  // Share the trip with family (the usual way a booking travels in
  // Afghanistan — a forwarded message): native share sheet where the
  // phone offers one, a clipboard copy everywhere else. Presentation
  // only — the text is built from what the ticket already shows.
  const shareText = t('ticket.shareText', {
    from: cityDisplayName(trip.route?.origin_city, lang) ?? '',
    to: cityDisplayName(trip.route?.destination_city, lang) ?? '',
    date: formatDate(trip.departure_date),
    time: formatTime(trip.departure_time),
    seats: seatListPlain(seats),
    ref: booking.booking_ref,
  });
  const onShare = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: 'RAAH', text: shareText }); return; }
      catch (e) { if ((e as Error).name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable — nothing else sensible to do */ }
  };
  // TEN-9: the company phone is the passenger's lifeline in a
  // pay-cash-at-office world, so the band's number is a tel: link,
  // not inert text. The href carries the canonical global form
  // when the stored number is an Afghan mobile (lib/phone.ts —
  // RFC 3966: separators live in the display text, never in the
  // URI); the visible text groups readably. Display layer only —
  // nothing stored changes. tel: hands off to the dialer, so the
  // offline saved copy below offers the identical tap with no
  // network at all.
  const companyPhone = booking.company?.phone ?? '';
  const companyTel = telHref(companyPhone);
  // TEN-7: "Add to calendar" — a standard .ics built on this phone from
  // what the ticket already shows (lib/calendar.ts). Pure Blob download,
  // no network: the offline saved copy above offers the identical action.
  const onAddToCalendar = () => {
    if (!trip.route) return;
    const from = cityDisplayName(trip.route?.origin_city, lang) ?? '';
    const to = cityDisplayName(trip.route?.destination_city, lang) ?? '';
    downloadTripCalendar({
      bookingRef: booking.booking_ref,
      title: `RAAH · ${from} ${routeArrow(lang)} ${to}`,
      description: [
        booking.company?.name ?? '',
        `${t('ticket.bookingRef')}: ${booking.booking_ref}`,
        `${t('ticket.seats')}: ${seatListPlain(seats)}`,
        `${t('ticket.passenger')}: ${booking.passenger_name}`,
        `${t('ticket.departure')}: ${formatDate(trip.departure_date)} ${formatTime(trip.departure_time)}`,
        `${t('ticket.arrival')}: ${arrInfo ? arrInfo.time + (arrInfo.plusDays === 1 ? ` ${t('results.plusOneDay')}` : '') : '—'}`,
      ].filter(Boolean).join('\n'),
      location: from || undefined,
      departureDate: trip.departure_date,
      departureTime: trip.departure_time,
      durationMinutes: trip.route.duration_minutes,
    });
  };
  const savedDate = (() => {
    if (savedAt === null) return '';
    const d = new Date(savedAt);
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${formatDate(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`)} ${formatTime(d.toTimeString().slice(0, 8))}`;
  })();

  // TEN-3 mirror: the ticket states the arrival clock time too, with the
  // same "+1 day" marker the search card carries for overnight arrivals.
  const arrInfo = trip.route ? arrivalInfo(trip.departure_date, trip.departure_time, trip.route.duration_minutes) : null;

  const ticketDetails: { icon: React.ReactNode; label: string; value: React.ReactNode; shamsi?: boolean }[] = [
    { icon: <Calendar className="h-3 w-3" />, label: t('search.date'), value: formatDate(trip.departure_date), shamsi: true },
    { icon: <Clock className="h-3 w-3" />, label: t('ticket.departure'), value: formatTime(trip.departure_time) },
    { icon: <Navigation className="h-3 w-3" />, label: t('ticket.arrival'), value: arrInfo ? arrInfo.time + (arrInfo.plusDays === 1 ? ` ${t('results.plusOneDay')}` : '') : '—' },
    ...(seats.length > 0 ? [{ icon: <Armchair className="h-3 w-3" />, label: t('ticket.seats'), value: <Ltr>{seatList(seats)}</Ltr> }] : []),
    { icon: <Bus className="h-3 w-3" />, label: t('ticket.busType'), value: trip.bus_type },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Success — the Keepsake arrives once: the check draws itself,
          then stillness. A kept object does not fidget (bible §9). */}
      <div className="mb-6 text-center">
        <div className="relative mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--success)]/15">
          {/* ANIM-10 #8: the seal lands — one ring breathes out of the
              circle as the ticket arrives, then stillness. */}
          <span aria-hidden className="seal-ring pointer-events-none absolute inset-0 rounded-full border-2 border-[var(--success)]" />
          <svg className="h-8 w-8 text-[var(--success)]" viewBox="0 0 24 24" fill="none" aria-hidden>
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" opacity="0.35" />
            <path className="ticket-check-path" d="M7.5 12.5l3 3 6-7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" pathLength="24" />
          </svg>
        </div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">{t('ticket.confirmedTitle')}</h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">{t('ticket.confirmedSubtitle')}</p>
      </div>

      {/* Saved-copy banner: this render came from the phone, not the
          network — say so plainly, with a way back to the live load. */}
      {savedAt !== null && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-5 py-4 animate-fade-in">
          <WifiOff className="mt-0.5 h-5 w-5 flex-shrink-0 text-[var(--warning)]" />
          <p className="flex-1 text-sm font-medium text-[var(--text-secondary)]">{t('ticket.offlineSaved', { date: savedDate })}</p>
          <button
            onClick={() => { setSavedAt(null); setError(null); setLoading(true); setRetryKey((k) => k + 1); }}
            className="btn-secondary flex-shrink-0 px-3 py-1.5 text-xs"
          >
            {t('common.tryAgain')}
          </button>
        </div>
      )}

      {/* Payment state (ledger, migration 009) */}
      {payment && payment.status === 'pending' && payment.method === 'cash_office' && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-400/10 px-5 py-4 animate-fade-in">
          <Banknote className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-400" />
          <p className="text-sm font-medium text-amber-300">
            {t('ticket.notPaidYet', { amount: formatAFN(Number(payment.amount)), company: booking.company?.name ?? t('ticket.companyFallback') })}
          </p>
        </div>
      )}
      {payment && payment.status === 'paid' && (
        <div className="mb-6 flex items-center justify-center gap-1.5 animate-fade-in">
          <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
          <span className="text-sm font-semibold text-[var(--success)]">{t('ticket.paid')}</span>
        </div>
      )}

      {/* Ticket — the print-area: @media print isolates exactly this
          card as a clean light document (see index.css). */}
      <div className="card print-area overflow-hidden animate-slide-up">
        <div className="px-6 py-5 text-[var(--text-primary)]" style={{ backgroundColor: booking.company?.color ?? '#2E7CF6' }}>
          <div className="flex items-center justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--text-primary)]/20 backdrop-blur-sm"><Bus className="h-5 w-5" /></div>
              <div className="min-w-0"><h2 className="truncate font-bold">{booking.company?.name}</h2>{companyTel ? <a href={companyTel} aria-label={t('ticket.callCompany', { company: booking.company?.name ?? '' })} className="press mt-0.5 inline-flex items-center gap-1 text-xs text-white/80"><Phone className="h-3 w-3 flex-shrink-0" /><span dir="ltr">{formatPhoneDisplay(companyPhone)}</span></a> : <p className="text-xs text-white/80"><span dir="ltr">{booking.company?.phone}</span></p>}</div>
            </div>
            {/* F13: the ref is the ticket's identity string — it never
                wraps mid-code. It steps down a size on phones and holds
                one line; a long company name yields (truncate) instead. */}
            <div className="shrink-0 text-right"><p className="text-xs text-white/70">{t('ticket.bookingRef')}</p><p className="whitespace-nowrap font-mono text-xs font-bold sm:text-sm">{booking.booking_ref}</p></div>
          </div>
        </div>

        <div className="p-6">
          {/* Route */}
          <div className="mb-6 flex items-center justify-between">
            <div className="text-center">
              <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-tertiary)]">{t('search.from')}</p>
              <p className="text-lg font-bold text-[var(--text-primary)]">{cityDisplayName(trip.route?.origin_city, lang)}</p>
            </div>
            <div className="flex flex-1 items-center justify-center px-4">
              <div className="flex flex-col items-center gap-1">
                <span className="text-xs text-[var(--text-tertiary)]">{formatDuration(trip.route?.duration_minutes ?? 0)}</span>
                <div className="flex items-center gap-1">
                  <div className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                  <div className="h-0.5 w-16 bg-[var(--text-primary)]/25" />
                  <Bus className="h-4 w-4 text-[var(--text-tertiary)]" />
                  <div className="h-0.5 w-16 bg-[var(--text-primary)]/25" />
                  {/* Destination dot in amber — the same arrival colour
                      the perforation line below already speaks. */}
                  <div className="h-2 w-2 rounded-full bg-[var(--route-glow)]" />
                </div>
              </div>
            </div>
            <div className="text-center">
              <p className="text-xs font-medium uppercase tracking-wide text-[var(--text-tertiary)]">{t('search.to')}</p>
              <p className="text-lg font-bold text-[var(--text-primary)]">{cityDisplayName(trip.route?.destination_city, lang)}</p>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-2 gap-4 rounded-2xl bg-[var(--bg-tertiary)] p-4 sm:grid-cols-5">
            {ticketDetails.map((d, i) => (
              <div key={i}>
                <div className="mb-1 flex items-center gap-1 text-xs text-[var(--text-tertiary)]">{d.icon}{d.label}</div>
                <p className="text-sm font-semibold text-[var(--text-primary)]">{d.value}</p>
                {d.shamsi && <ShamsiLine date={trip.departure_date} />}
              </div>
            ))}
          </div>

          {/* Passenger */}
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div><p className="mb-1 text-xs text-[var(--text-tertiary)]">{t('ticket.passenger')}</p><p className="text-sm font-semibold text-[var(--text-primary)]">{booking.passenger_name}</p></div>
            <div><p className="mb-1 text-xs text-[var(--text-tertiary)]">{t('ticket.phone')}</p><p className="text-sm font-semibold text-[var(--text-primary)]"><Ltr>{booking.passenger_phone}</Ltr></p></div>
          </div>

          {/* QR — TEN-8: the white box is a button. One tap opens the
              full-screen scan mode (below); the code itself is the
              affordance, the accent line under the caption names it. */}
          <div className="mt-6 flex flex-col items-center border-t border-dashed border-[var(--border-subtle)] pt-6">
            {qrUrl ? (
              <button
                type="button"
                onClick={openQrScan}
                aria-label={t('ticket.qrEnlarge')}
                className="press cursor-pointer rounded-2xl border-2 border-[var(--border-subtle)] bg-white p-4"
              >
                <img src={qrUrl} alt={t('ticket.qrAlt', { ref: booking.booking_ref })} className="ticket-qr-develop h-[180px] w-[180px]" />
              </button>
            ) : (
              <div className="rounded-2xl border-2 border-[var(--border-subtle)] bg-white p-4">
                <div className="flex h-[180px] w-[180px] items-center justify-center text-sm text-gray-500">{t('ticket.loadingQr')}</div>
              </div>
            )}
            <p className="mt-3 flex items-center gap-1 text-xs text-[var(--text-tertiary)]"><QrCode className="h-3.5 w-3.5" />{t('ticket.showQr')}</p>
            {qrUrl && (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[var(--accent)]"><Maximize2 className="h-3.5 w-3.5" />{t('ticket.qrEnlarge')}</p>
            )}
          </div>

          {/* Total */}
          <div className="mt-6 flex items-center justify-between rounded-2xl bg-[var(--accent)]/10 px-4 py-3">
            <span className="text-sm font-medium text-[var(--accent)]">{payment && payment.status !== 'paid' ? t('ticket.totalToPay') : t('ticket.totalPaid')}</span>
            <span className="text-lg font-bold text-[var(--accent)]">{formatAFN(booking.total_amount)}</span>
          </div>
        </div>

        {/* Perforated — the journey line runs ACROSS the tear (bible §9):
            lapis origin dot, dashed road, amber destination dot, so both
            halves of the torn ticket keep a piece of the road. */}
        <div className="flex items-center gap-2 px-6" aria-hidden>
          <div className="h-4 w-4 rounded-full bg-[var(--bg-primary)] -ml-10" />
          <span className="h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[var(--accent)]" />
          <div className="flex-1 border-t-2 border-dashed border-[var(--border-subtle)]" />
          <span className="h-2.5 w-2.5 flex-shrink-0 rounded-full bg-[var(--route-glow)]" />
          <div className="h-4 w-4 rounded-full bg-[var(--bg-primary)] -mr-10" />
        </div>
        <div className="px-6 py-4">
          <div className="flex items-center justify-between text-xs text-[var(--text-tertiary)]">
            <span className="whitespace-nowrap font-mono tracking-[0.18em]">{booking.booking_ref}</span>
            <span>{plural('ticket.seatCount', seats.length)}</span>
            <span>{formatAFN(booking.total_amount)}</span>
          </div>
        </div>
      </div>

      {/* Actions — TEN-7 adds a sixth (Add to calendar), so the row now
          wraps on sm+: three calm buttons per row instead of six squeezed. */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button onClick={() => navigate({ name: 'tracking', bookingId: booking.id })} className="btn-accent flex-1 sm:min-w-[11rem]">
          <Navigation className="h-4 w-4" /> {t('ticket.trackBus')}
        </button>
        <button onClick={() => window.print()} className="btn-secondary flex-1 sm:min-w-[11rem]">
          <Download className="h-4 w-4" /> {t('ticket.printSave')}
        </button>
        <button onClick={onShare} className="btn-secondary flex-1 sm:min-w-[11rem]">
          <Share2 className="h-4 w-4" /> {copied ? t('ticket.copied') : t('ticket.share')}
        </button>
        {trip.route && (
          <button onClick={onAddToCalendar} className="btn-secondary flex-1 sm:min-w-[11rem]">
            <CalendarPlus className="h-4 w-4" /> {t('common.addToCalendar')}
          </button>
        )}
        <button onClick={() => navigate({ name: 'bookings' })} className="btn-secondary flex-1 sm:min-w-[11rem]">
          <Ticket className="h-4 w-4" /> {t('nav.bookings')}
        </button>
        <button onClick={() => navigate({ name: 'home' })} className="btn-primary flex-1 sm:min-w-[11rem]">
          <Home className="h-4 w-4" /> {t('ticket.bookAgain')}
        </button>
      </div>

      {/* SMS Preview */}
      <div className="mt-6 card overflow-hidden animate-fade-in">
        <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-5 py-3">
          <Smartphone className="h-4 w-4 text-[var(--accent)]" />
          <h3 className="text-sm font-bold text-[var(--text-primary)]">{t('ticket.smsPreviewTitle')}</h3>
          <span className="ml-auto badge bg-[var(--warning)]/10 text-[var(--warning)]">{t('ticket.smsComingSoon')}</span>
        </div>
        <div className="p-5">
          <div className="mx-auto max-w-sm">
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] p-4">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--text-primary)]"><MessageSquare className="h-4 w-4" /></div>
                  <div><p className="text-xs font-bold text-[var(--text-primary)]">RAAH</p><p className="text-[10px] text-[var(--text-tertiary)]">{t('ticket.preview')}</p></div>
                </div>
                <span className="rounded-full bg-[var(--success)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--text-primary)]">SMS</span>
              </div>
              <p className="rounded-2xl bg-[var(--bg-tertiary)] px-4 py-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {t('ticket.smsBody', {
                  ref: booking.booking_ref,
                  company: booking.company?.name ?? '',
                  from: cityDisplayName(trip.route?.origin_city, lang) ?? '',
                  to: cityDisplayName(trip.route?.destination_city, lang) ?? '',
                  date: formatDate(trip.departure_date),
                  time: formatTime(trip.departure_time),
                  seatsLabel: seats.length > 1 ? t('ticket.seats') : t('ticket.seatLabel'),
                  seats: seatListPlain(seats),
                  driver: booking.company?.driver_name ?? t('ticket.tba'),
                  driverPhone: booking.company?.driver_phone ?? t('ticket.tba'),
                  baggage: booking.company?.baggage_weight_kg != null ? t('ticket.smsBaggage', { weight: booking.company.baggage_weight_kg }) : '',
                })}
              </p>
            </div>
            <p className="mt-3 text-center text-xs text-[var(--text-tertiary)]">{t('ticket.smsNote')}</p>
          </div>
        </div>
      </div>

      {/* Baggage & Driver */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="card p-5 animate-fade-in">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]"><Briefcase className="h-4 w-4 text-[var(--accent)]" />{t('ticket.baggagePolicy')}</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between"><span className="text-[var(--text-secondary)]">{t('ticket.checkedBaggage')}</span><span className="font-semibold text-[var(--text-primary)]">{booking.company?.baggage_weight_kg != null ? `${booking.company.baggage_weight_kg} kg` : '–'}</span></div>
            {booking.company?.baggage_dimensions && <div className="flex items-center justify-between"><span className="text-[var(--text-secondary)]">{t('ticket.maxDimensions')}</span><span className="font-semibold text-xs text-[var(--text-primary)]">{booking.company.baggage_dimensions}</span></div>}
            <div className="flex items-center justify-between"><span className="text-[var(--text-secondary)]">{t('ticket.handLuggage')}</span><span className="font-semibold text-[var(--text-primary)]">{booking.company?.hand_luggage_allowed ? t('ticket.allowed') : t('ticket.notAllowed')}</span></div>
          </div>
        </div>
        <div className="card p-5 animate-fade-in">
          <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]"><Phone className="h-4 w-4 text-[var(--accent)]" />{t('ticket.driverContact')}</h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between"><span className="text-[var(--text-secondary)]">{t('ticket.driverName')}</span><span className="font-semibold text-[var(--text-primary)]">{booking.company?.driver_name ?? t('ticket.assignedAtBoarding')}</span></div>
            <div className="flex items-center justify-between"><span className="text-[var(--text-secondary)]">{t('ticket.driverPhone')}</span><span className="font-semibold text-[var(--text-primary)]">{booking.company?.driver_phone ?? t('ticket.tba')}</span></div>
            <p className="pt-1 text-xs text-[var(--text-tertiary)]">{t('ticket.driverSmsNote')}</p>
          </div>
        </div>
      </div>

      {/* TEN-8 scan mode — the wallet-at-the-gate pattern: one code,
          one job. Pure white edge to edge (maximum contrast a screen
          can offer; wallets pair it with an OS brightness raise the
          web cannot request, so white + size + wake lock is the honest
          web equivalent), the code as large as the phone allows, and
          the facts staff check beside it — ref loud, passenger and
          route plain — in dark text. Any tap, the X, Escape, or the
          hardware back button dismisses it; it can never trap the
          passenger. Rendered from the same payload as the ticket's
          own QR, so the offline saved copy offers the identical mode.
          PORTALLED to <body>: the page-entry animations leave a
          transform on an ancestor, which would otherwise become the
          fixed containing block and centre the code a full page-height
          down — measured on the rig, not guessed. */}
      {qrScan && (qrScanUrl || qrUrl) && createPortal(
        <div
          className="qr-scan-in fixed inset-0 z-[90] flex flex-col bg-white print:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t('ticket.qrAlt', { ref: booking.booking_ref })}
          onClick={closeQrScan}
        >
          <div className="flex items-center justify-between px-4 py-3">
            <span className="font-display text-base font-bold tracking-tight text-gray-900">RAAH</span>
            <button
              type="button"
              autoFocus
              onClick={closeQrScan}
              aria-label={t('ticket.qrTapToClose')}
              className="press flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center px-6 pb-10">
            <img
              src={qrScanUrl || qrUrl}
              alt={t('ticket.qrAlt', { ref: booking.booking_ref })}
              className="h-auto w-[min(86vw,400px)]"
            />
            <p className="mt-5 text-center text-lg font-bold text-gray-900">
              {cityDisplayName(trip.route?.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(trip.route?.destination_city, lang)}
            </p>
            <p className="mt-1 text-center text-sm font-medium text-gray-600">{booking.passenger_name}</p>
            <p className="mt-4 text-center text-xs font-medium uppercase tracking-wide text-gray-500">{t('ticket.bookingRef')}</p>
            <p className="whitespace-nowrap text-center font-mono text-xl font-bold tracking-[0.08em] text-gray-900 sm:text-2xl">{booking.booking_ref}</p>
            <p className="mt-2 text-center text-sm text-gray-600">
              {formatDate(trip.departure_date)} · {formatTime(trip.departure_time)}{seats.length > 0 && (<> · {t('ticket.seats')}: <Ltr>{seatList(seats)}</Ltr></>)}
            </p>
            <p className="mt-6 text-center text-sm text-gray-400">{t('ticket.qrTapToClose')}</p>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
