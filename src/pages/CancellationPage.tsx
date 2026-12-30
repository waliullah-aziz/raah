import { useLang } from '@/lib/i18n';
import { PageHero, ProseSection } from '@/components/ContentBits';

export function CancellationPage() {
  const { t } = useLang();
  return (
    <div>
      <PageHero title={t('cancellation.title')}>
        <p className="mt-3 text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">{t('content.lastUpdated')}</p>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">{t('cancellation.intro')}</p>
      </PageHero>
      <div className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        {[1, 2, 3, 4].map((n) => (
          <ProseSection key={n} title={t(`cancellation.s${n}Title`)} body={t(`cancellation.s${n}Body`)} />
        ))}
      </div>
    </div>
  );
}
