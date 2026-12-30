import { useEffect, useState } from 'react';
import { Bus, Calendar, CalendarPlus, Clock, Armchair, Ticket, ChevronLeft, XCircle, AlertCircle, ArrowRight, Navigation } from 'lucide-react';
import type { BookingWithDetails } from '@/lib/types';
import { fetchBookings, formatTime, formatAFN, formatDate, canCancel, cancelBooking, arrivalInfo } from '@/lib/api';
import { downloadTripCalendar } from '@/lib/calendar';
import { navigate } from '@/lib/router';
import { useAuth } from '@/lib/auth';
import { useLang, routeArrow } from '@/lib/i18n';
import { seatListPlain } from '@/lib/bidi';
import { friendlyError } from '@/lib/friendlyError';
import { cityDisplayName } from '@/lib/cities';
import { LoadingSpinner, ErrorState, EmptyState, ShamsiLine, RelativeDayLine } from '@/components/ui';

export function BookingsPage() {
  const { user, loading: authLoading } = useAuth();
  const { t, lang } = useLang();
  const [bookings, setBookings] = useState<BookingWithDetails[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [cancelError, setCancelError] = useState<string | null>(null);

  const refresh = () => {
    setError(null);
    setLoading(true);
    fetchBookings().then((b) => { setBookings(b); setLoading(false); }).catch((e) => { setError(friendlyError(e, t, 'bookings load')); setLoading(false); });
  };

  // The auth state resolves AFTER this page mounts (useAuth starts null
  // and getSession lands later — and a child effect runs before the
  // provider's). A [] effect that returns early on `!user` never runs
  // again, so a direct load / refresh / deep link / auth landing showed
  // "No bookings yet" to a signed-in passenger forever. Depend on the
  // auth state like AdminDashboard and CompanyDashboard already do.
  useEffect(() => {
    if (authLoading) return;
    if (!user) { setLoading(false); return; }
    refresh();
  }, [user, authLoading]);

  // TEN-7: the same "Add to calendar" .ics the ticket offers (lib/
  // calendar.ts), generated locally from the card's own data.
  const addToCalendar = (booking: BookingWithDetails, seats: number[]) => {
    const trip = booking.trip;
    if (!trip?.route) return;
    const from = cityDisplayName(trip.route?.origin_city, lang) ?? '';
    const to = cityDisplayName(trip.route?.destination_city, lang) ?? '';
    const arr = arrivalInfo(trip.departure_date, trip.departure_time, trip.route.duration_minutes);
    downloadTripCalendar({
      bookingRef: booking.booking_ref,
      title: `RAAH · ${from} ${routeArrow(lang)} ${to}`,
      description: [
        booking.company?.name ?? '',
        `${t('ticket.bookingRef')}: ${booking.booking_ref}`,
        `${t('ticket.seats')}: ${seatListPlain(seats)}`,
        `${t('ticket.passenger')}: ${booking.passenger_name}`,
        `${t('ticket.departure')}: ${formatDate(trip.departure_date)} ${formatTime(trip.departure_time)}`,
        `${t('ticket.arrival')}: ${arr ? arr.time + (arr.plusDays === 1 ? ` ${t('results.plusOneDay')}` : '') : '—'}`,
      ].filter(Boolean).join('\n'),
      location: from || undefined,
      departureDate: trip.departure_date,
      departureTime: trip.departure_time,
      durationMinutes: trip.route.duration_minutes,
    });
  };

  const handleCancel = async (bookingId: string) => {
    setCancelError(null);
    setCancellingId(bookingId);
    const result = await cancelBooking(bookingId);
    setCancellingId(null);
    if (result.error) { setCancelError(result.error); return; }
    refresh();
  };

  // While auth is still resolving, show the calm spinner — not the
  // sign-in prompt (the passenger may be signed in already; the prompt
  // is only true once auth has resolved with no user).
  if (authLoading) return <LoadingSpinner message={t('bookings.loading')} />;
  if (!user) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <Ticket className="mx-auto h-12 w-12 text-[var(--text-tertiary)]" />
        <h2 className="mt-4 text-lg font-bold text-[var(--text-primary)]">{t('bookings.signInRequired')}</h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">{t('bookings.signInSubtitle')}</p>
        <button onClick={() => navigate({ name: 'signin' })} className="btn-primary mt-5">
          {t('nav.signIn')} <ArrowRight className="h-4 w-4 rtl-flip" />
        </button>
      </div>
    );
  }

  if (loading) return <LoadingSpinner message={t('bookings.loading')} />;
  if (error) return <ErrorState message={error} action={{ label: t('common.tryAgain'), onClick: refresh }} />;

  const upcoming = bookings.filter((b) => b.status === 'confirmed');
  const cancelled = bookings.filter((b) => b.status === 'cancelled');

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <button onClick={() => navigate({ name: 'home' })} className="mb-6 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">
        <ChevronLeft className="h-4 w-4" /> {t('nav.home')}
      </button>

      <h1 className="font-display mb-6 text-2xl font-bold tracking-tight text-[var(--text-primary)]">{t('nav.bookings')}</h1>

      {cancelError && (
        <div className="mb-4 rounded-2xl border border-[var(--error)]/20 bg-[var(--error)]/5 px-4 py-3 animate-fade-in">
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-[var(--error)]" />
            <p className="text-sm text-[var(--error)]">{cancelError}</p>
          </div>
        </div>
      )}

      {bookings.length === 0 ? (
        <EmptyState icon={<Ticket className="h-12 w-12" />} title={t('bookings.emptyTitle')} message={t('bookings.emptyMessage')} action={{ label: t('search.search'), onClick: () => navigate({ name: 'home' }) }} />
      ) : (
        <div className="space-y-6">
          {upcoming.length > 0 && (
            <div>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{t('bookings.upcoming', { count: upcoming.length })}</h2>
              <div className="space-y-3">
                {upcoming.map((booking, idx) => {
                  const seats = booking.seats?.map((s) => s.seat_number).sort((a, b) => a - b) ?? [];
                  const cancellable = canCancel(booking.trip);
                  return (
                    <div key={booking.id} className="cv-card card overflow-hidden animate-fade-in" style={{ animationDelay: `calc(var(--stagger-list) * ${Math.min(idx, 6)})` }}>
                      <div className="px-5 py-3 text-[var(--text-primary)]" style={{ backgroundColor: booking.company?.color ?? '#2E7CF6' }}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2"><Bus className="h-4 w-4" /><span className="font-bold text-sm">{booking.company?.name}</span></div>
                          <span className="font-mono text-xs text-white/80">{booking.booking_ref}</span>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div>
                            <p className="text-xs text-[var(--text-tertiary)]">{t('bookings.route')}</p>
                            <p className="text-sm font-bold text-[var(--text-primary)]">{cityDisplayName(booking.trip?.route?.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(booking.trip?.route?.destination_city, lang)}</p>
                          </div>
                          <div className="flex items-center gap-3 text-sm">
                            {/* B-10: one date anatomy — date and time
                                share the first line; the Shamsi and
                                relative lines compose one quiet
                                sub-line under them. */}
                            <span className="flex items-start gap-1 text-[var(--text-secondary)]">
                              <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                              <span>
                                <span className="flex flex-wrap items-center gap-x-2">
                                  <span>{booking.trip ? formatDate(booking.trip.departure_date) : ''}</span>
                                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{booking.trip ? formatTime(booking.trip.departure_time) : ''}</span>
                                </span>
                                <span className="flex flex-wrap items-baseline gap-x-2">
                                  {booking.trip && <ShamsiLine date={booking.trip.departure_date} />}
                                  {booking.trip && <RelativeDayLine date={booking.trip.departure_date} />}
                                </span>
                              </span>
                            </span>
                          </div>
                        </div>
                        <div className="mt-3 border-t border-[var(--border-subtle)] pt-3">
                          <div className="flex flex-wrap items-center gap-3">
                            {seats.length > 0 && (<span className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)]"><Armchair className="h-3.5 w-3.5 text-[var(--accent)]" />{t('bookings.seats', { seats: seatListPlain(seats) })}</span>)}
                            <span className="text-sm font-semibold text-[var(--text-primary)]">{formatAFN(booking.total_amount)}</span>
                          </div>
                          {/* B-09: one primary action per card — the
                              ticket is the journey's next step, so it
                              stands alone full-width; calendar and
                              tracking sit quiet beneath it, cancel
                              keeps its danger tint. Same handlers,
                              layout only. */}
                          <button onClick={() => navigate({ name: 'ticket', bookingId: booking.id })} className="btn-primary mt-3 min-h-[44px] w-full text-sm">
                            <Ticket className="h-4 w-4" /> {t('bookings.viewTicket')}
                          </button>
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            {booking.trip?.route && (
                              <button onClick={() => addToCalendar(booking, seats)} className="btn-secondary min-h-[44px] !py-2 !px-3 text-xs">
                                <CalendarPlus className="h-3.5 w-3.5" /> {t('common.addToCalendar')}
                              </button>
                            )}
                            <button onClick={() => navigate({ name: 'tracking', bookingId: booking.id })} className="btn-secondary min-h-[44px] !py-2 !px-3 text-xs">
                              <Navigation className="h-3.5 w-3.5" /> {t('bookings.track')}
                            </button>
                            {cancellable ? (
                              <button onClick={() => handleCancel(booking.id)} disabled={cancellingId === booking.id} className="btn-danger min-h-[44px] !py-2 !px-3 text-xs">
                                <XCircle className="h-3.5 w-3.5" /> {cancellingId === booking.id ? t('bookings.cancelling') : t('common.cancel')}
                              </button>
                            ) : (
                              <span className="badge bg-[var(--text-primary)]/5 text-[var(--text-tertiary)]" title={t('bookings.nonRefundableTitle')}>{t('bookings.nonRefundable')}</span>
                            )}
                          </div>
                        </div>
                        {!cancellable && <p className="mt-2 text-xs text-[var(--text-tertiary)]">{t('bookings.cancelDeadlineNote')}</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {cancelled.length > 0 && (
            <div>
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{t('bookings.cancelledSection', { count: cancelled.length })}</h2>
              <div className="space-y-3">
                {cancelled.map((booking) => {
                  const seats = booking.seats?.map((s) => s.seat_number).sort((a, b) => a - b) ?? [];
                  return (
                    <div key={booking.id} className="cv-card card overflow-hidden opacity-50">
                      <div className="flex items-center justify-between bg-[var(--text-primary)]/5 px-5 py-3">
                        <div className="flex items-center gap-2"><Bus className="h-4 w-4 text-[var(--text-tertiary)]" /><span className="text-sm font-bold text-[var(--text-secondary)]">{booking.company?.name}</span></div>
                        <span className="badge bg-[var(--error)]/10 text-[var(--error)]"><XCircle className="h-3 w-3" />{t('bookings.cancelledLabel')}</span>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-[var(--text-secondary)]">{cityDisplayName(booking.trip?.route?.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(booking.trip?.route?.destination_city, lang)}</p>
                          {seats.length > 0 && (<span className="text-sm text-[var(--text-tertiary)]">{t('bookings.seats', { seats: seatListPlain(seats) })}</span>)}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
