import { useEffect, useState } from 'react';
import {
  Bus, Phone, Mail, MapPin, Calendar, Clock, ArrowRight, ChevronLeft,
  Armchair, Briefcase, Backpack, Navigation, Wifi, Wind, Usb, Tv,
  Lightbulb, Bed, Package, Shield, Users, Building2,
  CheckCircle2, Route as RouteIcon, Plus, Star
} from 'lucide-react';
import type { CompanyWithRoutes } from '@/lib/types';
import { fetchCompany, formatDuration, formatAFN, addReview, uiDateLocale } from '@/lib/api';
import { navigate } from '@/lib/router';
import { useAuth } from '@/lib/auth';
import { useLang, routeArrow } from '@/lib/i18n';
import { friendlyError } from '@/lib/friendlyError';
import { cityDisplayName } from '@/lib/cities';
import { todayLocal } from '@/lib/dates';
import { Ltr } from '@/components/Ltr';
import { DateEcho, LoadingSpinner, ErrorState, StarRating } from '@/components/ui';

const AMENITY_ICONS: Record<string, React.ReactNode> = {
  'Air Conditioning': <Wind className="h-4 w-4" />,
  'Wi-Fi': <Wifi className="h-4 w-4" />,
  'Reclining Seats': <Armchair className="h-4 w-4" />,
  'USB Charging': <Usb className="h-4 w-4" />,
  'Entertainment Screen': <Tv className="h-4 w-4" />,
  'Reading Lights': <Lightbulb className="h-4 w-4" />,
  'Blanket & Pillow': <Bed className="h-4 w-4" />,
  'Panoramic Windows': <Navigation className="h-4 w-4" />,
  'Sleeper Berths': <Bed className="h-4 w-4" />,
};

export function CompanyProfilePage({ companyId }: { companyId: string }) {
  const { t, plural, lang } = useLang();
  const { user } = useAuth();
  const [company, setCompany] = useState<CompanyWithRoutes | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState(todayLocal());
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  // The reviewer's name comes from their profile (full_name saved at
  // signup), never from the email address — the old default signed
  // reviews with the email's local part. Fills in when auth lands,
  // but never overwrites what was typed.
  const profileName = (user?.user_metadata?.full_name as string | undefined)?.trim() ?? '';
  const [reviewName, setReviewName] = useState(profileName);
  const [reviewNameTouched, setReviewNameTouched] = useState(false);
  useEffect(() => {
    if (!reviewNameTouched && profileName) setReviewName(profileName);
  }, [profileName, reviewNameTouched]);
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  const loadCompany = () => {
    setError(null);
    setLoading(true);
    fetchCompany(companyId)
      .then((c) => { setCompany(c); setLoading(false); })
      .catch((e) => { setError(friendlyError(e, t, 'company profile load')); setLoading(false); });
  };

  useEffect(() => {
    loadCompany();
  }, [companyId]);

  const refreshCompany = () => {
    fetchCompany(companyId).then((c) => setCompany(c)).catch(() => {});
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim() || !reviewName.trim()) return;
    setReviewSubmitting(true);
    const result = await addReview(companyId, reviewRating, reviewComment.trim(), reviewName.trim());
    setReviewSubmitting(false);
    if (result.error) return;
    setReviewComment('');
    setShowReviewForm(false);
    refreshCompany();
  };

  if (loading) return <LoadingSpinner message={t('company.loadingProfile')} />;
  if (error) return <ErrorState message={error} action={{ label: t('common.tryAgain'), onClick: loadCompany }} />;
  if (!company) return <ErrorState message={t('company.notFound')} />;

  const uniqueRoutes = company.routes ?? [];
  const reviews = company.reviews ?? [];
  // Honest ratings: null when no review rows exist — the stored `rating`
  // seed (4.0) is never shown. The hero + stat below render "New" then.
  const avgRating = company.avg_rating ?? null;

  return (
    <div>
      {/* Hero — F4: the company colour is a smoked wash over the night
          surface (~35% strength), never a full-bleed flood: white text on
          an arbitrary company colour has no contrast guarantee. Identity
          is kept by the solid-colour tile below. */}
      <div className="relative overflow-hidden bg-[var(--bg-secondary)]">
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={company.color ? { background: `linear-gradient(115deg, color-mix(in srgb, ${company.color} 38%, transparent) 0%, color-mix(in srgb, ${company.color} 14%, transparent) 55%, transparent 82%)` } : undefined}
        />
        <div className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
          <button onClick={() => navigate({ name: 'home' })} className="mb-6 flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]">
            <ChevronLeft className="h-4 w-4" /> {t('common.back')}
          </button>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center animate-fade-in">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl text-white" style={{ backgroundColor: company.color }}>
              <Bus className="h-8 w-8" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">{company.name}</h1>
                {avgRating != null ? (
                  <div className="flex items-center gap-1.5 rounded-full bg-[var(--text-primary)]/10 px-2.5 py-1 backdrop-blur-sm">
                    <StarRating rating={avgRating} />
                    <span className="text-xs font-bold text-[var(--text-primary)]">{avgRating.toFixed(1)}</span>
                  </div>
                ) : (
                  <span className="badge bg-[var(--accent)]/10 text-[var(--accent)]">{t('company.new')}</span>
                )}
              </div>
              <p dir="auto" className="mt-1 max-w-2xl text-sm text-[var(--text-secondary)]">{company.description}</p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-[var(--text-tertiary)]">
                {company.established_year && <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" />{t('company.established', { year: company.established_year })}</span>}
                {company.fleet_size && <span className="flex items-center gap-1"><Bus className="h-3.5 w-3.5" />{plural('company.busesCount', company.fleet_size)}</span>}
                <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" />{plural('company.reviewsCount', reviews.length)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { icon: <RouteIcon className="h-5 w-5" />, value: uniqueRoutes.length, label: t('company.activeRoutes'), color: 'text-[var(--accent)]' },
            { icon: <Bus className="h-5 w-5" />, value: company.fleet_size ?? '-', label: t('company.buses'), color: 'text-[var(--accent)]' },
            { icon: avgRating != null ? <StarRating rating={avgRating} size="sm" /> : <Star className="h-5 w-5" />, value: avgRating != null ? avgRating.toFixed(1) : t('company.new'), label: t('company.rating'), color: 'text-amber-400' },
            { icon: <Shield className="h-5 w-5" />, value: company.established_year ? new Date().getFullYear() - company.established_year : '-', label: t('company.yearsService'), color: 'text-[var(--accent)]' },
          ].map((stat, i) => (
            <div key={i} className="card p-4 text-center animate-fade-in" style={{ animationDelay: `calc(var(--stagger-grid) * ${Math.min(i, 6)})` }}>
              <div className={`mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--text-primary)]/5 ${stat.color}`}>{stat.icon}</div>
              <p className="text-lg font-bold text-[var(--text-primary)]">{stat.value}</p>
              <p className="text-xs text-[var(--text-tertiary)]">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main */}
          <div className="space-y-6 lg:col-span-2">
            {/* Amenities — F5: the whole section collapses when the company lists none, instead of an empty card. */}
            {(company.amenities ?? []).length > 0 && (
            <section className="card p-6 animate-fade-in">
              <h2 className="mb-4 flex items-center gap-2 font-bold text-[var(--text-primary)]"><CheckCircle2 className="h-5 w-5 text-[var(--accent)]" />{t('company.amenities')}</h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {(company.amenities ?? []).map((a) => (
                  <div key={a} className="flex items-center gap-2 rounded-2xl bg-[var(--bg-tertiary)] px-3 py-2.5">
                    <span className="text-[var(--accent)]">{AMENITY_ICONS[a] ?? <CheckCircle2 className="h-4 w-4" />}</span>
                    <span className="text-sm font-medium text-[var(--text-secondary)]">{a}</span>
                  </div>
                ))}
              </div>
            </section>
            )}

            {/* Routes */}
            <section className="card p-6 animate-fade-in">
              <h2 className="mb-4 flex items-center gap-2 font-bold text-[var(--text-primary)]"><Navigation className="h-5 w-5 text-[var(--accent)]" />{t('company.servedRoutes')}</h2>
              <div className="space-y-2">
                {uniqueRoutes.map((r) => (
                  <div key={r.id} className="flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] px-4 py-3 transition-all duration-300 hover:border-[var(--accent)]/30 hover:bg-[var(--accent)]/[0.03]">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)]/10 text-[var(--accent)]"><MapPin className="h-4 w-4" /></div>
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">{cityDisplayName(r.origin_city, lang)} <ArrowRight className="inline h-3 w-3 text-[var(--text-tertiary)] rtl-flip" /> {cityDisplayName(r.destination_city, lang)}</p>
                        <div className="flex items-center gap-3 text-xs text-[var(--text-tertiary)]">
                          <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{formatDuration(r.duration_minutes)}</span>
                          <span>{t('company.fromPrice', { price: formatAFN(r.base_fare) })}</span>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => navigate({ name: 'search', fromCityId: r.origin_city_id, toCityId: r.destination_city_id, date: selectedDate, companyId })} className="btn-secondary !px-3 !py-2 text-xs">{t('common.bookNow')} <ArrowRight className="h-3.5 w-3.5 rtl-flip" /></button>
                  </div>
                ))}
                {uniqueRoutes.length === 0 && <p className="text-sm text-[var(--text-tertiary)]">{t('company.noRoutes')}</p>}
              </div>
            </section>

            {/* Reviews */}
            <section className="card p-6 animate-fade-in">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 font-bold text-[var(--text-primary)]"><Users className="h-5 w-5 text-[var(--accent)]" />{t('company.passengerReviews')}</h2>
                <button onClick={() => setShowReviewForm(!showReviewForm)} className="btn-secondary !px-3 !py-2 text-xs">
                  <Plus className="h-3.5 w-3.5" />{t('company.writeReview')}
                </button>
              </div>

              {showReviewForm && (
                <form onSubmit={handleReviewSubmit} className="mb-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] p-4 animate-scale-in">
                  <div className="mb-3">
                    <span className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">{t('company.rating')}</span>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <button key={i} type="button" onClick={() => setReviewRating(i)} aria-label={`${t('company.rating')} ${i}`} className="p-1 transition-transform hover:scale-110">
                          <svg className={`h-6 w-6 ${i <= reviewRating ? 'text-amber-400' : 'text-white/15'}`} fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="company-review-name" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">{t('company.yourName')}</label>
                    <input id="company-review-name" type="text" required value={reviewName} onChange={(e) => { setReviewNameTouched(true); setReviewName(e.target.value); }} className="input-field" placeholder={t('company.enterName')} />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="company-review-text" className="mb-1.5 block text-sm font-medium text-[var(--text-secondary)]">{t('company.review')}</label>
                    <textarea id="company-review-text" required value={reviewComment} onChange={(e) => setReviewComment(e.target.value)} rows={3} className="input-field resize-none" placeholder={t('company.shareExperience')} />
                  </div>
                  <button type="submit" disabled={reviewSubmitting} className="btn-primary">{reviewSubmitting ? t('company.submitting') : t('company.submitReview')}</button>
                </form>
              )}

              <div className="space-y-4">
                {reviews.length === 0 ? (
                  <p className="text-sm text-[var(--text-tertiary)]">{t('company.noReviews')}</p>
                ) : (
                  reviews.slice(0, 8).map((review, idx) => (
                    <div key={review.id} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] p-4 animate-fade-in" style={{ animationDelay: `calc(var(--stagger-list) * ${Math.min(idx, 6)})` }}>
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)]/10 text-xs font-bold text-[var(--accent)]">{review.author_name[0]?.toUpperCase()}</div>
                          <div>
                            <p className="text-sm font-semibold text-[var(--text-primary)]">{review.author_name}</p>
                            <p className="text-[10px] text-[var(--text-tertiary)]">{new Date(review.created_at).toLocaleDateString(uiDateLocale(lang), { month: 'short', day: 'numeric', year: 'numeric' })}</p>
                          </div>
                        </div>
                        <StarRating rating={review.rating} />
                      </div>
                      <p dir="auto" className="text-sm text-[var(--text-secondary)] leading-relaxed">{review.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Baggage */}
            <section className="card p-6 animate-fade-in">
              <h2 className="mb-4 flex items-center gap-2 font-bold text-[var(--text-primary)]"><Briefcase className="h-5 w-5 text-[var(--accent)]" />{t('company.baggagePolicy')}</h2>
              {/* S6-20: three separate labelled facts — checked baggage,
                  cabin (hand) luggage, and the lap bag. The lap note used
                  to sit under the hand-luggage verdict, so "Not allowed"
                  read against "One small bag on your lap" as a
                  contradiction; each fact now carries its own label and
                  only the existing data fields/strings are used. The
                  cabin sentence moved from the bullet list into the hand
                  card; the bullets keep the remaining policy lines. */}
              <div className="grid gap-4 sm:grid-cols-2 mb-4">
                <div className="rounded-2xl bg-[var(--bg-tertiary)] p-4">
                  <div className="mb-1.5 flex items-center gap-2"><Package className="h-4 w-4 text-[var(--text-tertiary)]" /><span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-tertiary)]">{t('company.checkedBaggage')}</span></div>
                  <p className="text-lg font-bold text-[var(--text-primary)]">{company.baggage_weight_kg != null ? t('company.weightKg', { weight: company.baggage_weight_kg }) : '–'}</p>
                  {company.baggage_dimensions && <p className="text-xs text-[var(--text-tertiary)]">{t('company.maxDimensions', { dimensions: company.baggage_dimensions })}</p>}
                </div>
                <div className="rounded-2xl bg-[var(--bg-tertiary)] p-4">
                  <div className="mb-1.5 flex items-center gap-2"><Armchair className="h-4 w-4 text-[var(--text-tertiary)]" /><span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-tertiary)]">{t('company.handLuggage')}</span></div>
                  <p className="text-lg font-bold text-[var(--text-primary)]">{company.hand_luggage_allowed ? t('company.allowed') : t('company.notAllowed')}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">{company.hand_luggage_allowed ? t('company.handBagAllowed') : t('company.handBagNotPermitted')}</p>
                </div>
                <div className="rounded-2xl bg-[var(--bg-tertiary)] p-4 sm:col-span-2">
                  <div className="mb-1.5 flex items-center gap-2"><Backpack className="h-4 w-4 text-[var(--text-tertiary)]" /><span className="text-xs font-semibold uppercase tracking-wide text-[var(--text-tertiary)]">{t('company.lapBag')}</span></div>
                  <p className="text-sm text-[var(--text-secondary)]">{t('company.handLuggageNote')}</p>
                </div>
              </div>
              <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                {[
                  ...(company.baggage_weight_kg != null ? [t('company.baggageIncluded', { weight: company.baggage_weight_kg })] : []),
                  t('company.fragileNote'),
                  t('company.excessBaggage'),
                ].map((g, i) => (
                  <li key={i} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--success)]" />{g}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6 lg:sticky lg:top-20 lg:self-start">
            {/* TINY FIX (fresh eyes, 2026-11-21, continued): with the empty
                rows hidden, a company that entered no contact detail at all
                would leave a bare "Contact & Office" heading over nothing —
                so the whole card rests when there is nothing to show. */}
            {(company.address || company.phone || company.email) && (
            <section className="card p-6 animate-fade-in">
              <h2 className="mb-4 flex items-center gap-2 font-bold text-[var(--text-primary)]"><Building2 className="h-5 w-5 text-[var(--accent)]" />{t('company.contactOffice')}</h2>
              <div className="space-y-3">
                {/* TINY FIX (fresh eyes, 2026-11-21): the Address and Phone
                    rows rendered bare labels when the company never entered
                    them — the same "don't render a row for data never
                    entered" rule as the Session 5 baggage chip. The Email
                    row already had this guard; Address/Phone now match it. */}
                {company.address && <div className="flex items-start gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--text-primary)]/5 text-[var(--text-tertiary)]"><MapPin className="h-4 w-4" /></div><div><p className="text-xs text-[var(--text-tertiary)]">{t('company.address')}</p><p className="text-sm font-medium text-[var(--text-primary)]">{company.address}</p></div></div>}
                {company.phone && <div className="flex items-start gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--text-primary)]/5 text-[var(--text-tertiary)]"><Phone className="h-4 w-4" /></div><div><p className="text-xs text-[var(--text-tertiary)]">{t('company.phone')}</p><p className="text-sm font-medium text-[var(--text-primary)]"><Ltr>{company.phone}</Ltr></p></div></div>}
                {company.email && <div className="flex items-start gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--text-primary)]/5 text-[var(--text-tertiary)]"><Mail className="h-4 w-4" /></div><div><p className="text-xs text-[var(--text-tertiary)]">{t('company.email')}</p><p className="text-sm font-medium text-[var(--text-primary)]">{company.email}</p></div></div>}
              </div>
            </section>
            )}

            <section className="card p-6 animate-fade-in">
              <h2 className="mb-4 flex items-center gap-2 font-bold text-[var(--text-primary)]"><Users className="h-5 w-5 text-[var(--accent)]" />{t('company.driverInfo')}</h2>
              <div className="flex items-center gap-3 rounded-2xl bg-[var(--bg-tertiary)] p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-[var(--text-primary)]" style={{ backgroundColor: company.color }}>{company.driver_name?.[0] ?? 'D'}</div>
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">{company.driver_name ?? t('company.assignedAtBoarding')}</p>
                  <p className="text-xs text-[var(--text-tertiary)]">{t('company.primaryDriver')}</p>
                  {company.driver_phone && <p className="mt-1 flex items-center gap-1 text-xs text-[var(--text-tertiary)]"><Phone className="h-3 w-3" /><Ltr>{company.driver_phone}</Ltr></p>}
                </div>
              </div>
              <p className="mt-3 text-xs text-[var(--text-tertiary)]">{t('company.driverNote')}</p>
            </section>

            <section className="card p-6 text-center animate-fade-in">
              <h3 className="font-bold text-[var(--text-primary)]">{t('company.readyToTravel')}</h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{uniqueRoutes.length > 0 ? t('company.searchTripsFor', { name: company.name }) : t('company.noTripsYet', { name: company.name })}</p>
              <div className="mt-4">
                <label htmlFor="company-travel-date" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{t('company.travelDate')}</label>
                <div className="relative">
                  <Calendar className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-tertiary)]" />
                  <input id="company-travel-date" type="date" value={selectedDate} min={todayLocal()} onChange={(e) => setSelectedDate(e.target.value)} className="input-field ps-10" />
                </div>
                <DateEcho date={selectedDate} className="text-center" />
              </div>
              {uniqueRoutes.length > 0 && (
                <div className="mt-3 space-y-2">
                  {uniqueRoutes.slice(0, 3).map((r) => (
                    <button key={r.id} onClick={() => navigate({ name: 'search', fromCityId: r.origin_city_id, toCityId: r.destination_city_id, date: selectedDate, companyId })} className="flex w-full items-center justify-between rounded-2xl border border-[var(--border-subtle)] px-3 py-2.5 text-left text-sm transition-all duration-300 hover:border-[var(--accent)]/30 hover:bg-[var(--accent)]/[0.03] press">
                      <span className="font-medium text-[var(--text-primary)]">{cityDisplayName(r.origin_city, lang)} {routeArrow(lang)} {cityDisplayName(r.destination_city, lang)}</span>
                      <ArrowRight className="h-4 w-4 text-[var(--accent)] rtl:rotate-180" />
                    </button>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
