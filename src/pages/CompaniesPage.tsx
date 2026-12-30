import { useEffect, useState } from 'react';
import { Building2, Bus, ArrowRight } from 'lucide-react';
import { fetchCompanies } from '@/lib/api';
import { navigate } from '@/lib/router';
import { useLang } from '@/lib/i18n';
import { friendlyError } from '@/lib/friendlyError';
import type { Company } from '@/lib/types';
import { ErrorState, EmptyState, CompanyRating } from '@/components/ui';

/**
 * Loading skeleton (design5, 2026-11-05): the companies grid is a
 * known, repeated layout, so it waits as a skeleton in its own shape
 * (title, subtitle, card grid with icon tile + name + body + link
 * row) instead of the bare lamp — the same .shimmer system as the
 * search skeleton, appearing only if the wait is real (.loader-appear).
 */
function CompaniesSkeleton() {
  return (
    <div className="companies-skeleton loader-appear mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="shimmer mb-3 h-8 w-56 max-w-full rounded-lg" />
      <div className="shimmer mb-8 h-4 w-80 max-w-full rounded-md" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="card p-6">
            <div className="mb-3 flex items-center gap-3">
              <div className="shimmer h-12 w-12 shrink-0 rounded-2xl" />
              <div className="min-w-0 flex-1">
                <div className="shimmer mb-2 h-4 w-2/3 rounded" />
                <div className="shimmer h-3 w-1/3 rounded" />
              </div>
            </div>
            <div className="shimmer mb-4 h-16 rounded-lg" />
            <div className="shimmer h-4 w-28 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function CompaniesPage() {
  const { t } = useLang();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    setError(null);
    setLoading(true);
    fetchCompanies()
      .then((data) => { setCompanies(data); setLoading(false); })
      .catch((e) => { setError(friendlyError(e, t, 'companies load')); setLoading(false); });
  };

  useEffect(() => {
    load();
  }, []);

  if (loading) return <CompaniesSkeleton />;
  if (error) return <ErrorState message={error} action={{ label: t('common.tryAgain'), onClick: load }} />;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">{t('companies.title')}</h1>
      <p className="mb-8 text-sm text-[var(--text-secondary)]">{t('companies.subtitle')}</p>

      {companies.length === 0 ? (
        <EmptyState icon={<Building2 className="h-10 w-10" />} title={t('companies.emptyTitle')} message={t('companies.emptyMessage')} />
      ) : (
        <div className="cv-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((co) => (
            <button
              key={co.id}
              onClick={() => navigate({ name: 'company', companyId: co.id })}
              className="card spot group p-6 text-left transition-all hover:border-[var(--accent)]/40 press"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: `${co.color}22`, color: co.color }}>
                  <Bus className="h-6 w-6" />
                </div>
                <div>
                  {/* B-11: the rating / "New" badge shares the name
                      row (as the results card already does it) —
                      never a lone badge on its own line. */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h2 className="font-semibold text-[var(--text-primary)]">{co.name}</h2>
                    <CompanyRating reviewCount={co.review_count} avgRating={co.avg_rating} showNumber={false} />
                  </div>
                </div>
              </div>
              {/* F5: collapse empty zones — a company with no description/services yet gets no hollow body. */}
              {co.description ? (
                <p dir="auto" className="mb-4 line-clamp-3 text-sm text-[var(--text-secondary)]">{co.description}</p>
              ) : null}
              {(co.amenities ?? []).length > 0 && (
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {(co.amenities ?? []).slice(0, 3).map((a) => (
                    <span key={a} className="rounded-full bg-[var(--bg-tertiary)] px-2.5 py-1 text-xs text-[var(--text-secondary)]">{a}</span>
                  ))}
                </div>
              )}
              <span className="flex items-center gap-1 text-sm font-medium text-[var(--accent)]">
                {t('companies.viewRoutes')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
