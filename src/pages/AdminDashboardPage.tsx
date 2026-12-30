import { useEffect, useState } from 'react';
import {
  Bus, Building2, Users, DollarSign, TrendingUp, Ticket, MapPin,
  ChevronLeft, Shield, BarChart3, CheckCircle2, XCircle, Search,
  ArrowRight, Calendar, Lock, Star
} from 'lucide-react';
import { fetchCompanies, fetchBookings, fetchCities, formatAFN, formatDate } from '@/lib/api';
import { navigate } from '@/lib/router';
import { useAuth } from '@/lib/auth';
import { useLang } from '@/lib/i18n';
import { seatListPlain } from '@/lib/bidi';
import { friendlyError } from '@/lib/friendlyError';
import { FALLBACK_CITIES, cityDisplayName } from '@/lib/cities';
import { supabase } from '@/lib/supabase';
import type { Company, BookingWithDetails, City } from '@/lib/types';
import { LoadingSpinner, ErrorState, CompanyRating, StarRating } from '@/components/ui';

interface AdminData {
  companies: Company[];
  bookings: BookingWithDetails[];
  cities: City[];
  activeTrips: number;
}

export function AdminDashboardPage() {
  const { t, plural, lang } = useLang();
  const { user, loading: authLoading, isAdmin } = useAuth();
  const [data, setData] = useState<AdminData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [tab, setTab] = useState<'overview' | 'companies' | 'bookings' | 'cities'>('overview');

  useEffect(() => {
    if (!isAdmin) {
      setLoading(false);
      return;
    }
    // Session 6 (N3): the cities fetch must never kill the whole dashboard
    // — Home and Search already fall back to the built-in list when the
    // cities table errors; Admin used to die on the same failure. A failed
    // cities call now yields the same built-in list instead of an error.
    Promise.all([
      fetchCompanies(),
      fetchBookings(),
      fetchCities().catch(() => FALLBACK_CITIES),
      supabase.from('trips').select('id', { count: 'exact', head: true }).eq('status', 'active'),
    ])
      .then(([companies, bookings, cities, tripsRes]) => {
        setData({ companies, bookings, cities, activeTrips: tripsRes.count ?? 0 });
        setLoading(false);
      })
      .catch((e) => { setError(friendlyError(e, t, 'admin dashboard load')); setLoading(false); });
  }, [isAdmin, retryKey]);

  if (!authLoading && !isAdmin) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
        <div className="card flex w-full flex-col items-center p-8 animate-scale-in">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--error)]/10 text-[var(--error)]">
            <Lock className="h-7 w-7" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">{t('admin.adminsOnly')}</h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            {t('admin.adminsOnlyText')}
          </p>
          <button onClick={() => navigate({ name: 'home' })} className="btn-primary mt-6 w-full">
            {t('common.back')}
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

  if (loading) return <LoadingSpinner message={t('admin.loading')} />;
  if (error) return <ErrorState message={error} action={{ label: t('common.tryAgain'), onClick: () => { setError(null); setLoading(true); setRetryKey((k) => k + 1); } }} />;
  if (!data) return <ErrorState message={t('admin.noData')} />;

  // Revenue means money actually collected: only paid bookings count.
  // Unpaid confirmed bookings (cash still to collect at an office) are
  // shown separately as "Awaiting payment".
  const totalRevenue = data.bookings.filter((b) => b.status === 'confirmed' && b.payment_status === 'paid').reduce((s, b) => s + b.total_amount, 0);
  const awaitingPayment = data.bookings.filter((b) => b.status === 'confirmed' && b.payment_status !== 'paid').reduce((s, b) => s + b.total_amount, 0);
  const awaitingCount = data.bookings.filter((b) => b.status === 'confirmed' && b.payment_status !== 'paid').length;
  // Top companies: compute rows first, sort by collected revenue desc, then render.
  const topCompanies = data.companies
    .map((co) => {
      const coBookings = data.bookings.filter((b) => b.company_id === co.id && b.status === 'confirmed' && b.payment_status === 'paid');
      return { company: co, bookings: coBookings.length, revenue: coBookings.reduce((sum, b) => sum + b.total_amount, 0) };
    })
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);
  const totalPassengers = data.bookings.filter((b) => b.status === 'confirmed').reduce((s, b) => s + (b.seats?.length ?? 0), 0);
  const activeBookings = data.bookings.filter((b) => b.status === 'confirmed').length;
  const cancelledBookings = data.bookings.filter((b) => b.status === 'cancelled').length;
  // Honest ratings: the platform average averages RATED companies only —
  // the stored 4.0 seed is not a rating. No rated company yet: null → "–".
  const ratedCompanies = data.companies.filter((c) => (c.review_count ?? 0) > 0 && c.avg_rating != null);
  const avgRating = ratedCompanies.length > 0
    ? ratedCompanies.reduce((s, c) => s + (c.avg_rating ?? 0), 0) / ratedCompanies.length
    : null;

  const filteredBookings = searchQuery
    ? data.bookings.filter((b) =>
        b.booking_ref.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.passenger_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (b.company?.name ?? '').toLowerCase().includes(searchQuery.toLowerCase())
      )
    : data.bookings;

  const tabs = [
    { key: 'overview' as const, label: t('admin.tabOverview'), icon: <BarChart3 className="h-4 w-4" /> },
    { key: 'companies' as const, label: t('nav.companies'), icon: <Building2 className="h-4 w-4" /> },
    { key: 'bookings' as const, label: t('admin.tabBookings'), icon: <Ticket className="h-4 w-4" /> },
    { key: 'cities' as const, label: t('admin.tabCities'), icon: <MapPin className="h-4 w-4" /> },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <button onClick={() => navigate({ name: 'home' })} className="mb-6 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">
        <ChevronLeft className="h-4 w-4 rtl-flip" /> {t('common.back')}
      </button>

      <div className="mb-6">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          <Shield className="h-7 w-7 text-[var(--accent)]" /> {t('admin.title')}
        </h1>
        <p className="mt-1 text-sm text-[var(--text-tertiary)]">{t('admin.subtitle')}</p>
      </div>

      {/* Tabs — B-12: the row scrolls; a fade at the overflow edge
          says so instead of a tab sliced at the screen edge. */}
      <div
        className="mb-6 flex gap-2 overflow-x-auto pb-1 no-scrollbar"
        style={{
          maskImage: `linear-gradient(to ${lang === 'en' ? 'right' : 'left'}, black 92%, transparent)`,
          WebkitMaskImage: `linear-gradient(to ${lang === 'en' ? 'right' : 'left'}, black 92%, transparent)`,
        }}
      >
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
              tab === t.key ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]' : 'border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)]'
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === 'overview' && (
        <div className="space-y-6 animate-fade-in">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { icon: <DollarSign className="h-5 w-5" />, label: t('admin.platformRevenue'), value: formatAFN(totalRevenue), color: 'text-[var(--success)]', bg: 'bg-[var(--success)]/10' },
              { icon: <Ticket className="h-5 w-5" />, label: plural('admin.totalBookings', data.bookings.length), value: data.bookings.length, color: 'text-[var(--accent)]', bg: 'bg-[var(--accent)]/10' },
              { icon: <Users className="h-5 w-5" />, label: plural('admin.passengersServed', totalPassengers), value: totalPassengers, color: 'text-[var(--accent)]', bg: 'bg-[var(--accent)]/10' },
              { icon: <Building2 className="h-5 w-5" />, label: plural('admin.companiesStat', data.companies.length), value: data.companies.length, color: 'text-[var(--accent)]', bg: 'bg-[var(--accent)]/10' },
            ].map((stat, i) => (
              <div key={i} className="card p-4 animate-fade-in" style={{ animationDelay: `calc(var(--stagger-grid) * ${Math.min(i, 6)})` }}>
                <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}>{stat.icon}</div>
                <p className="text-xl font-bold text-[var(--text-primary)]">{stat.value}</p>
                <p className="text-xs text-[var(--text-tertiary)]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Booking Status */}
            <div className="card p-5 animate-fade-in">
              <h3 className="mb-4 flex items-center gap-2 font-bold text-[var(--text-primary)]"><BarChart3 className="h-4 w-4 text-[var(--accent)]" />{t('admin.bookingStatus')}</h3>
              <div className="space-y-3">
                {[
                  { label: t('admin.confirmed'), count: activeBookings, color: 'bg-[var(--success)]' },
                  { label: t('admin.cancelled'), count: cancelledBookings, color: 'bg-[var(--error)]' },
                ].map((row, i) => (
                  <div key={i}>
                    <div className="mb-1 flex items-center justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">{row.label}</span>
                      <span className="font-semibold text-[var(--text-primary)]">{row.count}</span>
                    </div>
                    <div className="h-3 overflow-hidden rounded-full bg-[var(--bg-tertiary)]">
                      {/* B-14: a zero count draws NO bar — the old 2%
                          floor painted a red nub for an empty status. */}
                      <div className={`h-full rounded-full ${row.color} transition-all duration-500`} style={{ width: `${row.count === 0 ? 0 : Math.max((row.count / Math.max(data.bookings.length, 1)) * 100, 2)}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 border-t border-[var(--border-subtle)] pt-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-tertiary)]">{plural('admin.awaitingPayment', awaitingCount)}</span>
                  <span className="font-semibold text-amber-400">{formatAFN(awaitingPayment)}</span>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[var(--text-tertiary)]">{t('admin.cancellationRate')}</span>
                  <span className="font-semibold text-[var(--text-primary)]">{data.bookings.length > 0 ? Math.round(cancelledBookings / data.bookings.length * 100) : 0}%</span>
                </div>
              </div>
            </div>

            {/* Top Companies */}
            <div className="card p-5 animate-fade-in">
              <h3 className="mb-4 flex items-center gap-2 font-bold text-[var(--text-primary)]"><TrendingUp className="h-4 w-4 text-[var(--accent)]" />{t('admin.topCompanies')}</h3>
              <div className="space-y-3">
                {topCompanies.map(({ company: co, bookings: coCount, revenue }) => (
                    <div key={co.id} className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] p-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg text-white" style={{ backgroundColor: co.color }}>
                          <Bus className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-[var(--text-primary)]">{co.name}</p>
                          <p className="text-xs text-[var(--text-tertiary)]">{plural('admin.paidBookings', coCount)}</p>
                        </div>
                      </div>
                      <span className="text-sm font-bold text-[var(--success)]">{formatAFN(revenue)}</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Platform Metrics */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: t('admin.avgRating'), value: avgRating != null ? avgRating.toFixed(1) : '–', icon: avgRating != null ? <StarRating rating={avgRating} /> : <Star className="h-4 w-4 text-[var(--accent)]" /> },
              { label: t('admin.citiesConnected'), value: data.cities.length, icon: <MapPin className="h-4 w-4 text-[var(--accent)]" /> },
              { label: t('admin.activeTrips'), value: data.activeTrips, icon: <Bus className="h-4 w-4 text-[var(--accent)]" /> },
              { label: t('admin.totalBookings'), value: data.bookings.length, icon: <Ticket className="h-4 w-4 text-[var(--accent)]" /> },
            ].map((m, i) => (
              <div key={i} className="card p-4 text-center animate-fade-in" style={{ animationDelay: `calc(var(--stagger-grid) * ${Math.min(i, 6)})` }}>
                <div className="mb-2 flex justify-center">{m.icon}</div>
                <p className="text-lg font-bold text-[var(--text-primary)]">{m.value}</p>
                <p className="text-xs text-[var(--text-tertiary)]">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Companies Tab */}
      {tab === 'companies' && (
        <div className="animate-fade-in">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.companies.map((co, idx) => {
              const coBookings = data.bookings.filter((b) => b.company_id === co.id && b.status === 'confirmed');
              const revenue = coBookings.filter((b) => b.payment_status === 'paid').reduce((s, b) => s + b.total_amount, 0);
              return (
                <div key={co.id} className="card p-5 animate-fade-in" style={{ animationDelay: `calc(var(--stagger-grid) * ${Math.min(idx, 6)})` }}>
                  <div className="mb-3 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl text-white" style={{ backgroundColor: co.color }}>
                        <Bus className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-[var(--text-primary)]">{co.name}</h3>
                        <CompanyRating reviewCount={co.review_count} avgRating={co.avg_rating} />
                      </div>
                    </div>
                    <span className="badge bg-[var(--success)]/10 text-[var(--success)]"><CheckCircle2 className="h-3 w-3" />{t('admin.verified')}</span>
                  </div>
                  <p dir="auto" className="line-clamp-2 text-sm text-[var(--text-secondary)]">{co.description}</p>
                  <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-3 text-sm">
                    <div className="flex justify-between"><span className="text-[var(--text-tertiary)]">{t('admin.tabBookings')}</span><span className="font-medium text-[var(--text-primary)]">{coBookings.length}</span></div>
                    <div className="flex justify-between"><span className="text-[var(--text-tertiary)]">{t('admin.revenueCollected')}</span><span className="font-medium text-[var(--success)]">{formatAFN(revenue)}</span></div>
                    <div className="flex justify-between"><span className="text-[var(--text-tertiary)]">{t('admin.fleet')}</span><span className="font-medium text-[var(--text-primary)]">{co.fleet_size ?? '-'}</span></div>
                  </div>
                  <button onClick={() => navigate({ name: 'company', companyId: co.id })} className="btn-ghost mt-3 w-full text-sm">
                    {t('common.viewProfile')} <ArrowRight className="h-3.5 w-3.5 rtl-flip" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Bookings Tab */}
      {tab === 'bookings' && (
        <div className="card overflow-hidden animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] p-5">
            <h2 className="font-bold text-[var(--text-primary)]">{t('admin.allBookings', { count: data.bookings.length })}</h2>
            <div className="relative">
              <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
              <input type="text" placeholder={t('admin.searchBookings')} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="input-field !py-2 ps-10 text-sm w-full sm:w-64" />
            </div>
          </div>
          {filteredBookings.length === 0 ? (
            <p className="p-8 text-center text-sm text-[var(--text-tertiary)]">{t('admin.noBookingsFound')}</p>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)] max-h-[600px] overflow-y-auto">
              {filteredBookings.slice(0, 50).map((b, idx) => {
                const seats = b.seats?.map((s) => s.seat_number).sort((a, c) => a - c) ?? [];
                return (
                  <div key={b.id} className="flex flex-wrap items-center justify-between gap-3 p-4 transition-colors hover:bg-[var(--bg-tertiary)] animate-fade-in" style={{ animationDelay: `calc(var(--stagger-list) * ${Math.min(idx, 6)})` }}>
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg text-white" style={{ backgroundColor: b.company?.color ?? 'var(--accent)' }}>
                        <Bus className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">{b.passenger_name}</p>
                        <p className="text-xs text-[var(--text-tertiary)]">{b.company?.name} · {b.booking_ref}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="hidden text-xs text-[var(--text-tertiary)] sm:flex items-center gap-1"><Calendar className="h-3 w-3" />{b.trip ? formatDate(b.trip.departure_date) : ''}</span>
                      <span className="badge bg-[var(--accent)]/10 text-[var(--accent)]">{t('admin.seat', { seats: seatListPlain(seats) })}</span>
                      <span className="text-sm font-bold text-[var(--text-primary)]">{formatAFN(b.total_amount)}</span>
                      {b.status === 'cancelled'
                        ? <span className="badge bg-[var(--error)]/10 text-[var(--error)]"><XCircle className="h-3 w-3" />{t('admin.cancelled')}</span>
                        : <span className="badge bg-[var(--success)]/10 text-[var(--success)]"><CheckCircle2 className="h-3 w-3" />{t('admin.active')}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Cities Tab */}
      {tab === 'cities' && (
        <div className="animate-fade-in">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {data.cities.map((city, idx) => {
              const cityBookings = data.bookings.filter((b) =>
                b.trip?.route?.origin_city_id === city.id || b.trip?.route?.destination_city_id === city.id
              ).length;
              return (
                <div key={city.id} className="card p-5 animate-fade-in" style={{ animationDelay: `calc(var(--stagger-list) * ${Math.min(idx, 6)})` }}>
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <h3 className="font-bold text-[var(--text-primary)]">{cityDisplayName(city, lang)}</h3>
                  <p className="text-xs text-[var(--text-tertiary)]">{city.province}</p>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{plural('admin.cityBookings', cityBookings)}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
