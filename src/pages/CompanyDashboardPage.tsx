import { useEffect, useState } from 'react';
import {
  Bus, ArrowRight, Users, Ticket,
  ChevronLeft, Building2, DollarSign, Armchair, BarChart3,
  Search, QrCode, Lock, Plus, Pencil, Ban, Store,
  ClipboardList, ScanLine, CheckCircle2, AlertTriangle
} from 'lucide-react';
import {
  fetchCompanies, fetchBookings, fetchTrip, fetchCompanyRoutes,
  createTrip, updateTrip, createBooking, fetchTripPassengers, verifyTicket, checkInBooking,
  markCashPaymentPaid,
  formatTime, formatDuration, formatAFN, formatDate
} from '@/lib/api';
import { navigate } from '@/lib/router';
import { useAuth } from '@/lib/auth';
import { useLang, routeArrow } from '@/lib/i18n';
import { seatList } from '@/lib/bidi';
import { Ltr } from '@/components/Ltr';
import { friendlyError } from '@/lib/friendlyError';
import { cityDisplayName } from '@/lib/cities';
import { todayLocal } from '@/lib/dates';
import { supabase } from '@/lib/supabase';
import type { Company, Trip, Route, City, TripWithDetails, BookingWithDetails, TripPassenger } from '@/lib/types';
import { DateEcho, LoadingSpinner, ErrorState, EmptyState, CompanyRating, TimeEcho } from '@/components/ui';

interface DashboardData {
  companies: Company[];
  allBookings: BookingWithDetails[];
}

type CompanyRoute = Route & { origin_city?: City; destination_city?: City };

// Compact seat picker for office (walk-in) sales: numbered grid, booked and
// held seats disabled, chosen seats highlighted.
function OfficeSeatGrid({
  totalSeats, booked, held, selected, onToggle,
}: {
  totalSeats: number;
  booked: number[];
  held: number[];
  selected: number[];
  onToggle: (n: number) => void;
}) {
  const { t } = useLang();
  return (
    <div>
      <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-8">
        {Array.from({ length: totalSeats }, (_, i) => i + 1).map((n) => {
          const isBooked = booked.includes(n);
          const isHeld = !isBooked && held.includes(n);
          const isSelected = selected.includes(n);
          return (
            <button
              key={n}
              type="button"
              disabled={isBooked || isHeld}
              onClick={() => onToggle(n)}
              className={`rounded-lg py-2 text-xs font-semibold transition-colors ${
                isSelected
                  ? 'bg-[var(--accent)] text-white'
                  : isBooked
                    ? 'cursor-not-allowed bg-[var(--error)]/15 text-[var(--error)]'
                    : isHeld
                      ? 'cursor-not-allowed bg-[var(--warning)]/15 text-[var(--warning)]'
                      : 'bg-[var(--bg-primary)] text-[var(--text-primary)] hover:bg-[var(--accent)]/20'
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>
      <div className="mt-2 flex flex-wrap gap-4 text-[11px] text-[var(--text-tertiary)]">
        <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded bg-[var(--accent)]" />{t('dash.seatSelected')}</span>
        <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded bg-[var(--error)]/40" />{t('dash.seatBooked')}</span>
        <span><span className="mr-1 inline-block h-2.5 w-2.5 rounded bg-[var(--warning)]/40" />{t('dash.seatHeldOnline')}</span>
      </div>
    </div>
  );
}

export function CompanyDashboardPage() {
  const { t, plural, lang } = useLang();
  const busLabel = (bt: string) => bt === 'Standard' ? t('dash.busStandard') : bt === 'VIP' ? t('dash.busVIP') : bt === 'Sleeper' ? t('dash.busSleeper') : bt;
  const statusLabel = (st: string) => st === 'confirmed' ? t('dash.statusConfirmed') : st === 'cancelled' ? t('dash.statusCancelled') : st;
  const { user, profile, loading: authLoading, isAdmin, isCompanyStaff } = useAuth();
  const canAccess = isAdmin || isCompanyStaff;
  const staffCompanyId = !isAdmin && isCompanyStaff ? profile?.company_id ?? null : null;
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const [selectedCompanyId, setSelectedCompanyId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (authLoading) return;
    if (!canAccess) {
      setLoading(false);
      return;
    }
    Promise.all([fetchCompanies(), fetchBookings()])
      .then(([companies, bookings]) => {
        setData({ companies, allBookings: bookings });
        if (staffCompanyId) setSelectedCompanyId(staffCompanyId);
        else if (companies.length > 0) setSelectedCompanyId(companies[0].id);
        setLoading(false);
      })
      .catch((e) => { setError(friendlyError(e, t, 'company dashboard load')); setLoading(false); });
  }, [authLoading, canAccess, staffCompanyId, retryKey]);

  // ============ STEP 4: company operations state ============
  const [activeTab, setActiveTab] = useState<'overview' | 'trips' | 'sell' | 'passengers' | 'checkin'>('overview');
  const [mgmtTrips, setMgmtTrips] = useState<TripWithDetails[]>([]);
  const [companyRoutes, setCompanyRoutes] = useState<CompanyRoute[]>([]);

  const loadMgmt = async (companyId: string) => {
    try {
      const routes = await fetchCompanyRoutes(companyId);
      setCompanyRoutes(routes);
      const { data: trips } = await supabase
        .from('trips')
        .select('*')
        .eq('company_id', companyId)
        .order('departure_date', { ascending: true })
        .order('departure_time', { ascending: true });
      const tripRows = (trips ?? []) as Trip[];
      const bookedByTrip = new Map<string, number[]>();
      if (tripRows.length > 0) {
        const { data: seats } = await supabase
          .from('taken_seats')
          .select('trip_id, seat_number')
          .in('trip_id', tripRows.map((t) => t.id));
        for (const s of seats ?? []) {
          const arr = bookedByTrip.get(s.trip_id) ?? [];
          arr.push(s.seat_number);
          bookedByTrip.set(s.trip_id, arr);
        }
      }
      const routeMap = new Map(routes.map((r) => [r.id, r]));
      setMgmtTrips(
        tripRows.map((t) => ({ ...t, route: routeMap.get(t.route_id), booked_seats: bookedByTrip.get(t.id) ?? [] }))
      );
    } catch {
      // Keep whatever was loaded before; the overview tab has its own errors.
    }
  };

  const refreshBookings = () => {
    fetchBookings()
      .then((b) => setData((d) => (d ? { ...d, allBookings: b } : d)))
      .catch(() => {});
  };

  useEffect(() => {
    if (!selectedCompanyId || !canAccess) return;
    loadMgmt(selectedCompanyId);
    setSellTripId('');
    setSellTripDetails(null);
    setSellSeats([]);
    setSellSuccess(null);
    setSellError(null);
    setPaxTripId('');
    setPassengers(null);
    setCheckResult(null);
    setCheckError(null);
    setCheckOtherCompany(false);
    setShowTripForm(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCompanyId, canAccess]);

  // ---- Trip form (add / edit) ----
  const BUS_TYPE_SEATS: Record<string, number> = { Standard: 44, VIP: 32, Sleeper: 24 };
  const [showTripForm, setShowTripForm] = useState(false);
  const [editingTripId, setEditingTripId] = useState<string | null>(null);
  const [formRouteId, setFormRouteId] = useState('');
  const [formDate, setFormDate] = useState('');
  const [formTime, setFormTime] = useState('08:00');
  const [formFare, setFormFare] = useState('');
  const [formBusType, setFormBusType] = useState('Standard');
  const [formSeats, setFormSeats] = useState('44');
  const [tripFormError, setTripFormError] = useState<string | null>(null);
  const [tripFormSuccess, setTripFormSuccess] = useState<string | null>(null);
  const [savingTrip, setSavingTrip] = useState(false);

  const formRoute = companyRoutes.find((r) => r.id === formRouteId);
  const arrivalPreview = (() => {
    if (!formRoute || !formDate || !formTime) return null;
    const d = new Date(`${formDate}T${formTime}`);
    if (isNaN(d.getTime())) return null;
    d.setMinutes(d.getMinutes() + formRoute.duration_minutes);
    return formatTime(d.toTimeString().slice(0, 8));
  })();

  const openAddTrip = () => {
    setEditingTripId(null);
    const firstRoute = companyRoutes[0];
    setFormRouteId(firstRoute?.id ?? '');
    setFormDate(todayLocal());
    setFormTime('08:00');
    setFormFare(firstRoute ? String(firstRoute.base_fare) : '');
    setFormBusType('Standard');
    setFormSeats(String(BUS_TYPE_SEATS.Standard));
    setTripFormError(null);
    setTripFormSuccess(null);
    setShowTripForm(true);
  };

  const openEditTrip = (trip: TripWithDetails) => {
    setEditingTripId(trip.id);
    setFormRouteId(trip.route_id);
    setFormDate(trip.departure_date);
    setFormTime(trip.departure_time.slice(0, 5));
    setFormFare(String(trip.fare));
    setFormBusType(trip.bus_type);
    setFormSeats(String(trip.total_seats));
    setTripFormError(null);
    setTripFormSuccess(null);
    setShowTripForm(true);
  };

  const submitTripForm = async () => {
    setTripFormError(null);
    setTripFormSuccess(null);
    const fare = Number(formFare);
    const seats = Number(formSeats);
    if (!formRouteId) {
      setTripFormError(t('dash.errPickRoute'));
      return;
    }
    if (!formDate || !formTime) {
      setTripFormError(t('dash.errChooseDateTime'));
      return;
    }
    if (!fare || fare <= 0) {
      setTripFormError(t('dash.errFare'));
      return;
    }
    if (!seats || seats <= 0) {
      setTripFormError(t('dash.errSeats'));
      return;
    }
    setSavingTrip(true);
    const res = editingTripId
      ? await updateTrip(editingTripId, {
          departure_date: formDate,
          departure_time: formTime,
          fare,
          bus_type: formBusType,
          total_seats: seats,
        })
      : await createTrip({
          company_id: selectedCompanyId,
          route_id: formRouteId,
          departure_date: formDate,
          departure_time: formTime,
          fare,
          bus_type: formBusType,
          total_seats: seats,
        });
    setSavingTrip(false);
    if (res.error) {
      setTripFormError(res.error);
      return;
    }
    setTripFormSuccess(editingTripId ? t('dash.tripUpdated') : t('dash.tripCreated'));
    setShowTripForm(false);
    setEditingTripId(null);
    loadMgmt(selectedCompanyId);
  };

  const cancelTrip = async (trip: TripWithDetails) => {
    if (!confirm(t('dash.confirmCancelTrip', { date: formatDate(trip.departure_date), time: formatTime(trip.departure_time) }))) return;
    const { error } = await updateTrip(trip.id, { status: 'cancelled' });
    if (error) {
      setTripFormError(error);
      return;
    }
    loadMgmt(selectedCompanyId);
  };

  // ---- Office (walk-in) sales ----
  const [sellTripId, setSellTripId] = useState('');
  const [sellTripDetails, setSellTripDetails] = useState<TripWithDetails | null>(null);
  const [sellName, setSellName] = useState('');
  const [sellPhone, setSellPhone] = useState('');
  const [sellSeats, setSellSeats] = useState<number[]>([]);
  const [sellError, setSellError] = useState<string | null>(null);
  const [sellSuccess, setSellSuccess] = useState<{ ref: string; total: number } | null>(null);
  const [selling, setSelling] = useState(false);

  const upcomingTrips = mgmtTrips.filter(
    (t) => t.status === 'active' && new Date(`${t.departure_date}T${t.departure_time}`) >= new Date()
  );

  useEffect(() => {
    if (!sellTripId) {
      setSellTripDetails(null);
      return;
    }
    let cancelled = false;
    fetchTrip(sellTripId)
      .then((t) => {
        if (!cancelled) {
          setSellTripDetails(t);
          setSellSeats([]);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [sellTripId]);

  const toggleSellSeat = (n: number) => {
    setSellSeats((prev) => (prev.includes(n) ? prev.filter((s) => s !== n) : [...prev, n]));
  };

  const submitSell = async () => {
    setSellError(null);
    setSellSuccess(null);
    if (!sellTripDetails) {
      setSellError(t('dash.errChooseTrip'));
      return;
    }
    if (!sellName.trim() || !sellPhone.trim()) {
      setSellError(t('dash.errNamePhone'));
      return;
    }
    if (sellSeats.length === 0) {
      setSellError(t('dash.errPickSeat'));
      return;
    }
    const total = sellTripDetails.fare * sellSeats.length;
    setSelling(true);
    // createBooking: the staff member is the booking's owner (user_id
    // defaults to auth.uid()); the passenger's name/phone ride on the
    // booking itself, marked as an office sale paid in cash.
    const result = await createBooking(
      sellTripDetails.id,
      selectedCompanyId,
      [...sellSeats].sort((a, b) => a - b),
      sellName.trim(),
      sellPhone.trim(),
      null,
      total,
      false,
      0,
      { channel: 'office' }
    );
    setSelling(false);
    if ('error' in result) {
      setSellError(result.error);
      return;
    }
    setSellSuccess({ ref: result.booking_ref, total });
    setSellName('');
    setSellPhone('');
    setSellSeats([]);
    loadMgmt(selectedCompanyId);
    refreshBookings();
    // Refresh the seat map so the just-sold seats show as booked.
    fetchTrip(sellTripDetails.id).then(setSellTripDetails).catch(() => {});
  };

  // ---- Passenger manifest ----
  const [paxTripId, setPaxTripId] = useState('');
  const [passengers, setPassengers] = useState<TripPassenger[] | null>(null);
  const [paxLoading, setPaxLoading] = useState(false);
  const [paxReload, setPaxReload] = useState(0);
  const [markingPaidId, setMarkingPaidId] = useState<string | null>(null);
  const [paxError, setPaxError] = useState<string | null>(null);

  useEffect(() => {
    if (!paxTripId) {
      setPassengers(null);
      return;
    }
    setPaxLoading(true);
    fetchTripPassengers(paxTripId)
      .then((p) => {
        setPassengers(p);
        setPaxLoading(false);
      })
      .catch(() => {
        setPassengers([]);
        setPaxLoading(false);
      });
  }, [paxTripId, paxReload]);

  // Passenger showed up and paid cash at the office: mark it collected
  // in the payments ledger + on the booking, then reload the manifest.
  const markPaid = async (bookingId: string) => {
    setMarkingPaidId(bookingId);
    setPaxError(null);
    const { error } = await markCashPaymentPaid(bookingId);
    setMarkingPaidId(null);
    if (error) {
      setPaxError(error);
      return;
    }
    setPaxReload((n) => n + 1);
    refreshBookings();
  };

  // ---- Boarding check-in ----
  const [checkInput, setCheckInput] = useState('');
  const [checkResult, setCheckResult] = useState<BookingWithDetails | null>(null);
  const [checkError, setCheckError] = useState<string | null>(null);
  const [checkOtherCompany, setCheckOtherCompany] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [checkingIn, setCheckingIn] = useState(false);

  const doVerify = async () => {
    const input = checkInput.trim();
    if (!input) return;
    setVerifying(true);
    setCheckResult(null);
    setCheckError(null);
    setCheckOtherCompany(false);
    const res = await verifyTicket(input);
    if ('booking' in res) {
      setCheckResult(res.booking);
      setVerifying(false);
      return;
    }
    // The booking row is not readable by this staff account. If the QR
    // text names a trip, the trip itself is public — use it to tell
    // "another company's ticket" apart from "no such ticket".
    if (input.startsWith('RAAH-TICKET|')) {
      const tripId = input.split('|')[2];
      if (tripId) {
        const t = await fetchTrip(tripId).catch(() => null);
        if (t && t.company_id !== selectedCompanyId) {
          setCheckOtherCompany(true);
          setVerifying(false);
          return;
        }
      }
    }
    setCheckError(res.error);
    setVerifying(false);
  };

  const doCheckIn = async () => {
    if (!checkResult || !user) return;
    setCheckingIn(true);
    setCheckError(null);
    const { error } = await checkInBooking(checkResult.id, user.id);
    if (error) {
      setCheckError(error);
      setCheckingIn(false);
      return;
    }
    const res = await verifyTicket(checkResult.booking_ref);
    if ('booking' in res) setCheckResult(res.booking);
    refreshBookings();
    setCheckingIn(false);
  };

  if (!authLoading && !canAccess) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 text-center">
        <div className="card flex w-full flex-col items-center p-8 animate-scale-in">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--error)]/10 text-[var(--error)]">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">{t('dash.accessTitle')}</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {t('dash.accessDesc')}
          </p>
          <button onClick={() => navigate({ name: 'home' })} className="btn-primary mt-6 w-full">
            {t('dash.backToHome')}
          </button>
          {!user && (
            <button onClick={() => navigate({ name: 'signin' })} className="btn-ghost mt-2 w-full text-sm">
              {t('nav.signIn')}
            </button>
          )}
        </div>
      </div>
    );
  }

  if (loading) return <LoadingSpinner message={t('dash.loading')} />;
  if (error) return <ErrorState message={error} action={{ label: t('common.tryAgain'), onClick: () => { setError(null); setLoading(true); setRetryKey((k) => k + 1); } }} />;
  if (!data) return <ErrorState message={t('dash.noData')} />;

  const selectedCompany = data.companies.find((c) => c.id === selectedCompanyId);
  const companyBookings = data.allBookings.filter((b) => b.company_id === selectedCompanyId);
  const todayStr = todayLocal();
  const companyTrips = mgmtTrips.filter((t) => t.company_id === selectedCompanyId && t.departure_date === todayStr && t.status === 'active');
  const activeBookings = companyBookings.filter((b) => b.status === 'confirmed');
  const cancelledBookings = companyBookings.filter((b) => b.status === 'cancelled');
  // Revenue means money actually collected: only paid bookings count.
  // Unpaid confirmed bookings (cash still to collect) are shown separately.
  const totalRevenue = activeBookings.filter((b) => b.payment_status === 'paid').reduce((sum, b) => sum + b.total_amount, 0);
  const awaitingPayment = activeBookings.filter((b) => b.payment_status !== 'paid').reduce((sum, b) => sum + b.total_amount, 0);
  const totalPassengers = activeBookings.reduce((sum, b) => sum + (b.seats?.length ?? 0), 0);
  const filteredBookings = searchQuery
    ? companyBookings.filter((b) =>
        b.booking_ref.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.passenger_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.passenger_phone.includes(searchQuery)
      )
    : companyBookings;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <button onClick={() => navigate({ name: 'home' })} className="mb-6 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">
        <ChevronLeft className="h-4 w-4 rtl-flip" /> {t('dash.backToHome')}
      </button>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            <Building2 className="h-7 w-7 text-[var(--accent)]" /> {t('nav.companyDash')}
          </h1>
          <p className="mt-1 text-sm text-[var(--text-tertiary)]">{t('dash.subtitle')}</p>
        </div>
        {/* Company Selector — staff are locked to their own company; admins can switch */}
        {staffCompanyId ? (
          <div className="flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-4 py-2">
            <Building2 className="h-4 w-4 text-[var(--accent)]" />
            <span className="text-sm font-semibold text-[var(--text-primary)]">{selectedCompany?.name ?? t('dash.yourCompany')}</span>
          </div>
        ) : (
          <select
            value={selectedCompanyId}
            onChange={(e) => setSelectedCompanyId(e.target.value)}
            className="input-field max-w-xs appearance-none cursor-pointer"
          >
            {data.companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        )}
      </div>

      {/* Tabs */}
      <div className="mb-6 flex flex-wrap gap-2">
        {(
          [
            { id: 'overview', label: t('dash.tabOverview'), icon: <BarChart3 className="h-4 w-4" /> },
            { id: 'trips', label: t('dash.tabTrips'), icon: <Bus className="h-4 w-4" /> },
            { id: 'sell', label: t('dash.tabSell'), icon: <Store className="h-4 w-4" /> },
            { id: 'passengers', label: t('search.passengers'), icon: <ClipboardList className="h-4 w-4" /> },
            { id: 'checkin', label: t('dash.tabCheckin'), icon: <ScanLine className="h-4 w-4" /> },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'border-[var(--accent)] bg-[var(--accent)] text-white'
                : 'border-[var(--border-subtle)] bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
      <>
      {/* Stats Grid */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { icon: <DollarSign className="h-5 w-5" />, label: t('dash.statRevenue'), value: formatAFN(totalRevenue), color: 'text-[var(--success)]', bg: 'bg-[var(--success)]/10' },
          { icon: <Ticket className="h-5 w-5" />, label: plural('dash.statActiveBookings', activeBookings.length), value: activeBookings.length, color: 'text-[var(--accent)]', bg: 'bg-[var(--accent)]/10' },
          { icon: <Users className="h-5 w-5" />, label: plural('search.passengersCount', totalPassengers), value: totalPassengers, color: 'text-[var(--accent)]', bg: 'bg-[var(--accent)]/10' },
          { icon: <Bus className="h-5 w-5" />, label: plural('dash.statTripsToday', companyTrips.length), value: companyTrips.length, color: 'text-[var(--accent)]', bg: 'bg-[var(--accent)]/10' },
        ].map((stat, i) => (
          <div key={i} className="card p-5 animate-fade-in" style={{ animationDelay: `calc(var(--stagger-grid) * ${Math.min(i, 6)})` }}>
            <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}>{stat.icon}</div>
            <p className="text-xl font-bold text-[var(--text-primary)]">{stat.value}</p>
            <p className="text-xs text-[var(--text-tertiary)]">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Bookings / Manifest */}
        <div className="card overflow-hidden animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] p-5">
            <h2 className="flex items-center gap-2 font-bold text-[var(--text-primary)]"><Ticket className="h-5 w-5 text-[var(--accent)]" />{t('dash.manifestTitle')}</h2>
            <div className="relative">
              <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
              <input
                type="text"
                placeholder={t('dash.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field !py-2 ps-10 text-sm w-full sm:w-64"
              />
            </div>
          </div>

          {filteredBookings.length === 0 ? (
            <EmptyState icon={<Ticket className="h-10 w-10" />} title={t('dash.noBookingsTitle')} message={t('dash.noBookingsMsg')} />
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {filteredBookings.slice(0, 20).map((booking, idx) => {
                const seats = booking.seats?.map((s) => s.seat_number).sort((a, b) => a - b) ?? [];
                return (
                  <div key={booking.id} className="flex flex-wrap items-center justify-between gap-3 p-4 transition-colors hover:bg-[var(--bg-tertiary)] animate-fade-in" style={{ animationDelay: `calc(var(--stagger-list) * ${Math.min(idx, 6)})` }}>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10 font-bold text-[var(--accent)]">
                        {booking.passenger_name[0]?.toUpperCase()}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">{booking.passenger_name}</p>
                        <p className="text-xs text-[var(--text-tertiary)]"><Ltr>{booking.passenger_phone}</Ltr> · {t('dash.refLabel', { ref: booking.booking_ref })}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="hidden sm:block">
                        <p className="text-xs text-[var(--text-tertiary)]">{cityDisplayName(booking.trip?.route?.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(booking.trip?.route?.destination_city, lang)}</p>
                        <p className="text-xs text-[var(--text-tertiary)]">{booking.trip ? formatDate(booking.trip.departure_date) : ''} · {booking.trip ? formatTime(booking.trip.departure_time) : ''}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="badge bg-[var(--accent)]/10 text-[var(--accent)]"><Armchair className="h-3 w-3" /><Ltr>{seatList(seats)}</Ltr></span>
                        <span className="text-sm font-bold text-[var(--text-primary)]">{formatAFN(booking.total_amount)}</span>
                        {booking.status === 'cancelled' && <span className="badge bg-[var(--error)]/10 text-[var(--error)]">{t('dash.statusCancelled')}</span>}
                      </div>
                      <button onClick={() => navigate({ name: 'ticket', bookingId: booking.id })} aria-label={t('bookings.viewTicket')} className="btn-ghost !px-2 !py-1.5 text-xs">
                        <QrCode className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sidebar: Company Info + Trips */}
        <div className="space-y-6">
          {selectedCompany && (
            <div className="card p-5 animate-fade-in">
              <h3 className="mb-3 flex items-center gap-2 font-bold text-[var(--text-primary)]"><Building2 className="h-4 w-4 text-[var(--accent)]" />{t('dash.companyInfo')}</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ backgroundColor: selectedCompany.color }}>
                  <Bus className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-bold text-[var(--text-primary)]">{selectedCompany.name}</p>
                  <div className="flex items-center gap-1.5">
                    <CompanyRating reviewCount={selectedCompany.review_count} avgRating={selectedCompany.avg_rating} />
                  </div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-[var(--text-tertiary)]">{t('dash.fleetSize')}</span><span className="font-medium text-[var(--text-primary)]">{selectedCompany.fleet_size ?? '-'}</span></div>
                <div className="flex justify-between"><span className="text-[var(--text-tertiary)]">{t('dash.established')}</span><span className="font-medium text-[var(--text-primary)]">{selectedCompany.established_year ?? '-'}</span></div>
                <div className="flex justify-between"><span className="text-[var(--text-tertiary)]">{t('dash.phone')}</span><span className="font-medium text-[var(--text-primary)]"><Ltr>{selectedCompany.phone}</Ltr></span></div>
                <div className="flex justify-between"><span className="text-[var(--text-tertiary)]">{t('dash.baggage')}</span><span className="font-medium text-[var(--text-primary)]">{selectedCompany.baggage_weight_kg != null ? `${selectedCompany.baggage_weight_kg}kg` : '-'}</span></div>
              </div>
              <button onClick={() => navigate({ name: 'company', companyId: selectedCompany.id })} className="btn-secondary mt-4 w-full !py-2 text-sm">
                {t('dash.viewPublicProfile')} <ArrowRight className="h-3.5 w-3.5 rtl-flip" />
              </button>
            </div>
          )}

          {/* Today's Trips */}
          <div className="card p-5 animate-fade-in">
            <h3 className="mb-3 flex items-center gap-2 font-bold text-[var(--text-primary)]"><Bus className="h-4 w-4 text-[var(--accent)]" />{t('dash.todaysDepartures')}</h3>
            {companyTrips.length === 0 ? (
              <p className="text-sm text-[var(--text-tertiary)]">{t('dash.noTripsToday')}</p>
            ) : (
              <div className="space-y-2">
                {companyTrips.slice(0, 5).map((trip) => (
                  <div key={trip.id} className="rounded-2xl border border-[var(--border-subtle)] p-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{formatTime(trip.departure_time)}</p>
                      <span className="badge bg-[var(--bg-tertiary)] text-[var(--text-secondary)]">{busLabel(trip.bus_type)}</span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-tertiary)]">{cityDisplayName(trip.route?.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(trip.route?.destination_city, lang)}</p>
                    <div className="mt-2 flex items-center justify-between text-xs">
                      <span className="text-[var(--text-tertiary)]"><Armchair className="inline h-3 w-3" /> {t('dash.seatsFree', { free: trip.total_seats - (trip.booked_seats?.length ?? 0), total: trip.total_seats })}</span>
                      <span className="font-semibold text-[var(--accent)]">{formatAFN(trip.fare)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Revenue Chart (simple) */}
          <div className="card p-5 animate-fade-in">
            <h3 className="mb-3 flex items-center gap-2 font-bold text-[var(--text-primary)]"><BarChart3 className="h-4 w-4 text-[var(--accent)]" />{t('dash.revenueOverview')}</h3>
            <div className="space-y-3">
              {[
                { label: t('dash.collected'), amount: totalRevenue, color: 'bg-[var(--success)]', pct: activeBookings.filter((b) => b.payment_status === 'paid').length / Math.max(companyBookings.length, 1) * 100 },
                { label: t('dash.awaitingPayment'), amount: awaitingPayment, color: 'bg-amber-400', pct: activeBookings.filter((b) => b.payment_status !== 'paid').length / Math.max(companyBookings.length, 1) * 100 },
                { label: t('dash.statusCancelled'), amount: cancelledBookings.reduce((s, b) => s + b.total_amount, 0), color: 'bg-[var(--error)]', pct: cancelledBookings.length / Math.max(companyBookings.length, 1) * 100 },
              ].map((row, i) => (
                <div key={i}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-[var(--text-secondary)]">{row.label}</span>
                    <span className="font-semibold text-[var(--text-primary)]">{formatAFN(row.amount)}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-tertiary)]">
                    <div className={`h-full rounded-full ${row.color} transition-all duration-500`} style={{ width: `${Math.max(row.pct, 2)}%` }} />
                  </div>
                </div>
              ))}
              <div className="border-t border-[var(--border-subtle)] pt-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--text-primary)]">{t('dash.totalCollected')}</span>
                  <span className="text-lg font-bold text-[var(--success)]">{formatAFN(totalRevenue)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </>
      )}

      {/* ============ TRIPS TAB ============ */}
      {activeTab === 'trips' && (
        <div className="card p-5 animate-fade-in">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 font-bold text-[var(--text-primary)]"><Bus className="h-5 w-5 text-[var(--accent)]" />{t('dash.tabTrips')}</h2>
            <button onClick={openAddTrip} className="btn-primary !py-2 text-sm"><Plus className="h-4 w-4" /> {t('dash.addTrip')}</button>
          </div>

          {tripFormSuccess && !showTripForm && (
            <p className="mb-4 flex items-center gap-2 rounded-xl bg-[var(--success)]/10 px-4 py-2.5 text-sm font-medium text-[var(--success)]"><CheckCircle2 className="h-4 w-4" />{tripFormSuccess}</p>
          )}
          {tripFormError && !showTripForm && (
            <p className="mb-4 text-sm text-[var(--error)]">{tripFormError}</p>
          )}

          {showTripForm && (
            <div className="mb-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] p-4">
              <h3 className="mb-3 font-semibold text-[var(--text-primary)]">{editingTripId ? t('dash.editTrip') : t('dash.addNewTrip')}</h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">{t('dash.route')}</span>
                  <select value={formRouteId} onChange={(e) => setFormRouteId(e.target.value)} disabled={!!editingTripId} className="input-field w-full appearance-none cursor-pointer disabled:opacity-60">
                    {companyRoutes.length === 0 && <option value="">{t('dash.noRoutesYet')}</option>}
                    {companyRoutes.map((r) => (
                      <option key={r.id} value={r.id}>{cityDisplayName(r.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(r.destination_city, lang)}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">{t('dash.departureDate')}</span>
                  <input id="staff-trip-date" type="date" value={formDate} min={todayLocal()} onChange={(e) => setFormDate(e.target.value)} className="input-field w-full" />
                  <DateEcho date={formDate} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">{t('dash.departureTime')}</span>
                  <input id="staff-trip-time" type="time" value={formTime} onChange={(e) => setFormTime(e.target.value)} className="input-field w-full" />
                  <TimeEcho time={formTime} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">{t('dash.fareAFN')}</span>
                  <input type="number" min="1" value={formFare} onChange={(e) => setFormFare(e.target.value)} className="input-field w-full" placeholder={t('dash.fareExample')} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">{t('dash.busType')}</span>
                  <select
                    value={formBusType}
                    onChange={(e) => {
                      setFormBusType(e.target.value);
                      setFormSeats(String(BUS_TYPE_SEATS[e.target.value] ?? 40));
                    }}
                    className="input-field w-full appearance-none cursor-pointer"
                  >
                    {Object.keys(BUS_TYPE_SEATS).map((bt) => <option key={bt} value={bt}>{busLabel(bt)}</option>)}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">{t('dash.totalSeats')}</span>
                  <input type="number" min="1" value={formSeats} onChange={(e) => setFormSeats(e.target.value)} className="input-field w-full" />
                </label>
              </div>
              {formRoute && (
                <p className="mt-3 text-xs text-[var(--text-tertiary)]">
                  {t('dash.journeyTime', { duration: formatDuration(formRoute.duration_minutes) })}{arrivalPreview ? ` · ${t('dash.arrivesAbout', { time: arrivalPreview })}` : ''}
                  {editingTripId ? ` · ${t('dash.routeCannotChange')}` : ''}
                </p>
              )}
              {tripFormError && <p className="mt-3 text-sm text-[var(--error)]">{tripFormError}</p>}
              <div className="mt-4 flex gap-2">
                <button onClick={submitTripForm} disabled={savingTrip} className="btn-primary !py-2 text-sm">{savingTrip ? t('dash.saving') : editingTripId ? t('dash.saveChanges') : t('dash.createTrip')}</button>
                <button onClick={() => { setShowTripForm(false); setEditingTripId(null); }} className="btn-ghost !py-2 text-sm">{t('dash.close')}</button>
              </div>
            </div>
          )}

          {mgmtTrips.length === 0 ? (
            <EmptyState icon={<Bus className="h-10 w-10" />} title={t('dash.noTripsTitle')} message={t('dash.noTripsMsg')} />
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {mgmtTrips.map((trip) => (
                <div key={trip.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">{cityDisplayName(trip.route?.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(trip.route?.destination_city, lang)}</p>
                    <p className="text-xs text-[var(--text-tertiary)]">{formatDate(trip.departure_date)} · {formatTime(trip.departure_time)} · {busLabel(trip.bus_type)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[var(--text-tertiary)]"><Armchair className="inline h-3 w-3" /> {t('dash.seatsBookedCount', { booked: trip.booked_seats?.length ?? 0, total: trip.total_seats })}</span>
                    <span className="text-sm font-bold text-[var(--text-primary)]">{formatAFN(trip.fare)}</span>
                    {trip.status === 'cancelled'
                      ? <span className="badge bg-[var(--error)]/10 text-[var(--error)]">{t('dash.statusCancelled')}</span>
                      : <span className="badge bg-[var(--success)]/10 text-[var(--success)]">{t('dash.statusActive')}</span>}
                    {trip.status !== 'cancelled' && (
                      <>
                        <button onClick={() => openEditTrip(trip)} className="btn-ghost !px-2 !py-1.5 text-xs"><Pencil className="h-3.5 w-3.5" /> {t('dash.edit')}</button>
                        <button onClick={() => cancelTrip(trip)} className="btn-ghost whitespace-nowrap !px-2 !py-1.5 text-xs !text-[var(--error)]"><Ban className="h-3.5 w-3.5" /> {t('dash.cancelTripBtn')}</button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ============ SELL TAB (walk-in office sale) ============ */}
      {activeTab === 'sell' && (
        <div className="card p-5 animate-fade-in">
          <h2 className="flex items-center gap-2 font-bold text-[var(--text-primary)]"><Store className="h-5 w-5 text-[var(--accent)]" />{t('dash.sellTitle')}</h2>
          <p className="mt-1 text-sm text-[var(--text-tertiary)]">{t('dash.sellDesc')}</p>

          {sellSuccess && (
            <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl bg-[var(--success)]/10 px-4 py-3 text-sm font-medium text-[var(--success)]">
              <CheckCircle2 className="h-4 w-4" /> {t('dash.sellSuccess', { ref: sellSuccess.ref, total: formatAFN(sellSuccess.total) })}
            </div>
          )}

          <div className="mt-5 grid gap-6 lg:grid-cols-[320px_1fr]">
            <div className="space-y-3">
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">{t('dash.trip')}</span>
                <select value={sellTripId} onChange={(e) => setSellTripId(e.target.value)} className="input-field w-full appearance-none cursor-pointer">
                  <option value="">{t('dash.chooseTrip')}</option>
                  {upcomingTrips.map((t) => (
                    <option key={t.id} value={t.id}>
                      {formatDate(t.departure_date)} · {formatTime(t.departure_time)} · {cityDisplayName(t.route?.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(t.route?.destination_city, lang)} · {formatAFN(t.fare)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">{t('dash.passengerName')}</span>
                <input type="text" value={sellName} onChange={(e) => setSellName(e.target.value)} className="input-field w-full" placeholder={t('dash.fullNamePlaceholder')} />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">{t('dash.passengerPhone')}</span>
                <input type="tel" dir="ltr" value={sellPhone} onChange={(e) => setSellPhone(e.target.value)} className="input-field w-full" placeholder="+93 ..." />
              </label>
              {sellTripDetails && (
                <div className="rounded-xl bg-[var(--bg-tertiary)] p-3 text-sm">
                  <div className="flex justify-between"><span className="text-[var(--text-tertiary)]">{t('dash.farePerSeat')}</span><span className="font-semibold text-[var(--text-primary)]">{formatAFN(sellTripDetails.fare)}</span></div>
                  <div className="flex justify-between"><span className="text-[var(--text-tertiary)]">{t('dash.seatsChosen')}</span><span className="font-semibold text-[var(--text-primary)]">{sellSeats.length > 0 ? <Ltr>{seatList(sellSeats)}</Ltr> : '—'}</span></div>
                  <div className="mt-1 flex justify-between border-t border-[var(--border-subtle)] pt-1"><span className="text-[var(--text-tertiary)]">{t('dash.totalCash')}</span><span className="font-bold text-[var(--accent)]">{formatAFN(sellTripDetails.fare * sellSeats.length)}</span></div>
                </div>
              )}
              {sellError && <p className="text-sm text-[var(--error)]">{sellError}</p>}
              <button onClick={submitSell} disabled={selling || !sellTripDetails} className="btn-primary w-full disabled:opacity-60">
                {selling ? t('dash.selling') : t('dash.sellTicketCash')}
              </button>
            </div>
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] p-4">
              {sellTripDetails ? (
                <OfficeSeatGrid
                  totalSeats={sellTripDetails.total_seats}
                  booked={sellTripDetails.booked_seats ?? []}
                  held={sellTripDetails.held_seats ?? []}
                  selected={sellSeats}
                  onToggle={toggleSellSeat}
                />
              ) : (
                <p className="text-sm text-[var(--text-tertiary)]">{t('dash.chooseTripSeats')}</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ============ PASSENGERS TAB ============ */}
      {activeTab === 'passengers' && (
        <div className="card p-5 animate-fade-in">
          <h2 className="flex items-center gap-2 font-bold text-[var(--text-primary)]"><ClipboardList className="h-5 w-5 text-[var(--accent)]" />{t('dash.passengerList')}</h2>
          <div className="mt-4 max-w-md">
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">{t('dash.trip')}</span>
              <select value={paxTripId} onChange={(e) => setPaxTripId(e.target.value)} className="input-field w-full appearance-none cursor-pointer">
                <option value="">{t('dash.chooseTrip')}</option>
                {mgmtTrips.map((tr) => (
                  <option key={tr.id} value={tr.id}>
                    {formatDate(tr.departure_date)} · {formatTime(tr.departure_time)} · {cityDisplayName(tr.route?.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(tr.route?.destination_city, lang)}{tr.status === 'cancelled' ? t('dash.cancelledSuffix') : ''}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {paxTripId && (
            paxLoading ? (
              <p className="mt-6 text-sm text-[var(--text-tertiary)]">{t('dash.loadingPassengers')}</p>
            ) : !passengers || passengers.length === 0 ? (
              <p className="mt-6 text-sm text-[var(--text-tertiary)]">{t('dash.noPassengersYet')}</p>
            ) : (
              <>
                {paxError && <p className="mt-4 text-sm text-[var(--error)]">{paxError}</p>}
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[760px] text-sm">
                    <thead>
                      <tr className="border-b border-[var(--border-subtle)] text-left text-xs uppercase tracking-wide text-[var(--text-tertiary)]">
                        <th className="pb-2 pr-3 font-medium">{t('dash.colSeats')}</th>
                        <th className="pb-2 pr-3 font-medium">{t('dash.colName')}</th>
                        <th className="pb-2 pr-3 font-medium">{t('dash.phone')}</th>
                        <th className="pb-2 pr-3 font-medium">{t('dash.colRef')}</th>
                        <th className="pb-2 pr-3 font-medium">{t('dash.colChannel')}</th>
                        <th className="pb-2 pr-3 font-medium">{t('dash.colPayment')}</th>
                        <th className="pb-2 font-medium">{t('dash.colBoarding')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)]">
                      {passengers.map((p) => (
                        <tr key={p.booking_id}>
                          <td className="py-2.5 pr-3 font-semibold text-[var(--text-primary)]"><Ltr>{seatList(p.seats)}</Ltr></td>
                          <td className="py-2.5 pr-3 text-[var(--text-primary)]">{p.passenger_name}</td>
                          <td className="py-2.5 pr-3 text-[var(--text-secondary)]"><Ltr>{p.passenger_phone}</Ltr></td>
                          <td className="py-2.5 pr-3 font-mono text-xs text-[var(--text-secondary)]">{p.booking_ref}</td>
                          <td className="py-2.5 pr-3">
                            {p.sales_channel === 'office'
                              ? <span className="badge bg-[var(--warning)]/10 text-[var(--warning)]">{t('dash.channelOffice')}</span>
                              : <span className="badge bg-[var(--accent)]/10 text-[var(--accent)]">{t('dash.channelOnline')}</span>}
                          </td>
                          <td className="py-2.5 pr-3">
                            {p.payment_status === 'paid'
                              ? <span className="badge bg-[var(--success)]/10 text-[var(--success)]">{t('dash.paymentPaid')}</span>
                              : (
                                <span className="flex items-center gap-2">
                                  <span className="badge bg-amber-400/10 text-amber-400">{t('dash.payAtOffice')}</span>
                                  <button
                                    onClick={() => markPaid(p.booking_id)}
                                    disabled={markingPaidId === p.booking_id}
                                    className="btn-ghost !px-2 !py-1 text-xs disabled:opacity-60"
                                  >
                                    {markingPaidId === p.booking_id ? t('dash.saving') : t('dash.markPaid')}
                                  </button>
                                </span>
                              )}
                          </td>
                          <td className="py-2.5 text-[var(--text-secondary)]">
                            {p.checked_in_at
                              ? <span className="text-[var(--success)]">{t('dash.checkedInAt', { time: formatTime(new Date(p.checked_in_at).toTimeString().slice(0, 8)) })}</span>
                              : t('dash.notYet')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-4 flex flex-wrap gap-6 border-t border-[var(--border-subtle)] pt-3 text-sm">
                  <span className="text-[var(--text-secondary)]">{t('dash.totalPassengersLabel')} <strong className="text-[var(--text-primary)]">{passengers.reduce((s, p) => s + p.seats.length, 0)}</strong></span>
                  <span className="text-[var(--text-secondary)]">{t('dash.collected')}: <strong className="text-[var(--success)]">{formatAFN(passengers.filter((p) => p.payment_status === 'paid').reduce((s, p) => s + p.total_price, 0))}</strong></span>
                  <span className="text-[var(--text-secondary)]">{t('dash.awaitingPayment')}: <strong className="text-amber-400">{formatAFN(passengers.filter((p) => p.payment_status !== 'paid').reduce((s, p) => s + p.total_price, 0))}</strong></span>
                </div>
              </>
            )
          )}
        </div>
      )}

      {/* ============ CHECK-IN TAB ============ */}
      {activeTab === 'checkin' && (
        <div className="card p-5 animate-fade-in">
          <h2 className="flex items-center gap-2 font-bold text-[var(--text-primary)]"><ScanLine className="h-5 w-5 text-[var(--accent)]" />{t('dash.checkinTitle')}</h2>
          <p className="mt-1 text-sm text-[var(--text-tertiary)]">{t('dash.checkinDesc')}</p>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={checkInput}
              onChange={(e) => setCheckInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') doVerify(); }}
              placeholder={t('dash.checkinPlaceholder')}
              className="input-field flex-1 font-mono text-sm"
            />
            <button onClick={doVerify} disabled={verifying || !checkInput.trim()} className="btn-primary !py-2 disabled:opacity-60">
              {verifying ? t('dash.checking') : t('dash.verify')}
            </button>
          </div>

          {checkOtherCompany && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--error)]/10 px-4 py-3 text-sm font-medium text-[var(--error)]">
              <AlertTriangle className="h-4 w-4 shrink-0" /> {t('dash.otherCompanyTicket')}
            </div>
          )}
          {checkError && <p className="mt-4 text-sm text-[var(--error)]">{checkError}</p>}

          {checkResult && (
            <div className="mt-4 rounded-2xl border border-[var(--border-subtle)] p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-bold text-[var(--text-primary)]">{checkResult.passenger_name}</p>
                  <p className="text-sm text-[var(--text-tertiary)]"><Ltr>{checkResult.passenger_phone}</Ltr> · {t('dash.refLabel', { ref: checkResult.booking_ref })}</p>
                </div>
                {checkResult.sales_channel === 'office'
                  ? <span className="badge bg-[var(--warning)]/10 text-[var(--warning)]">{t('dash.officeSale')}</span>
                  : <span className="badge bg-[var(--accent)]/10 text-[var(--accent)]">{t('dash.channelOnline')}</span>}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <div><p className="text-xs text-[var(--text-tertiary)]">{t('dash.route')}</p><p className="font-semibold text-[var(--text-primary)]">{cityDisplayName(checkResult.trip?.route?.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(checkResult.trip?.route?.destination_city, lang)}</p></div>
                <div><p className="text-xs text-[var(--text-tertiary)]">{t('dash.departure')}</p><p className="font-semibold text-[var(--text-primary)]">{checkResult.trip ? formatDate(checkResult.trip.departure_date) : ''} · {checkResult.trip ? formatTime(checkResult.trip.departure_time) : ''}</p></div>
                <div><p className="text-xs text-[var(--text-tertiary)]">{t('dash.colSeats')}</p><p className="font-semibold text-[var(--text-primary)]"><Ltr>{seatList((checkResult.seats ?? []).map((s) => s.seat_number))}</Ltr></p></div>
                <div><p className="text-xs text-[var(--text-tertiary)]">{t('dash.colStatus')}</p><p className="font-semibold capitalize text-[var(--text-primary)]">{statusLabel(checkResult.status)}</p></div>
              </div>

              {checkResult.company_id !== selectedCompanyId ? (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--error)]/10 px-4 py-3 text-sm font-medium text-[var(--error)]">
                  <AlertTriangle className="h-4 w-4 shrink-0" /> {t('dash.otherCompanyTicket')}
                </div>
              ) : checkResult.status !== 'confirmed' ? (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--error)]/10 px-4 py-3 text-sm font-medium text-[var(--error)]">
                  <AlertTriangle className="h-4 w-4 shrink-0" /> {t('dash.bookingCannotBoard', { status: statusLabel(checkResult.status) })}
                </div>
              ) : checkResult.checked_in_at ? (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-[var(--warning)]/10 px-4 py-3 text-sm font-medium text-[var(--warning)]">
                  <AlertTriangle className="h-4 w-4 shrink-0" /> {t('dash.alreadyCheckedIn', { time: new Date(checkResult.checked_in_at).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) })}
                </div>
              ) : (
                <button onClick={doCheckIn} disabled={checkingIn} className="btn-primary mt-4 w-full !bg-[var(--success)] disabled:opacity-60 sm:w-auto">
                  <CheckCircle2 className="h-4 w-4" /> {checkingIn ? t('dash.checkingIn') : t('dash.checkInPassenger')}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
