import { useLang, routeArrow } from '@/lib/i18n';
import { navigate } from '@/lib/router';
import { PageHero, ProseSection } from '@/components/ContentBits';

export function TermsPage() {
  const { t, lang } = useLang();
  return (
    <div>
      <PageHero title={t('terms.title')}>
        <p className="mt-3 text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">{t('content.lastUpdated')}</p>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">{t('terms.intro')}</p>
      </PageHero>
      <div className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <ProseSection key={n} title={t(`terms.s${n}Title`)} body={t(`terms.s${n}Body`)} />
        ))}
        <p className="text-sm text-[var(--text-secondary)]">
          <button onClick={() => navigate({ name: 'cancellation' })} className="font-semibold text-[var(--accent)] hover:opacity-80">
            {t('cancellation.title')} {routeArrow(lang)}
          </button>
        </p>
      </div>
    </div>
  );
}
