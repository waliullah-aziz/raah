import { Mail } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { PageHero, ProseSection } from '@/components/ContentBits';

const EMAIL = 'waliullahaziz786@gmail.com';

export function SecurityPage() {
  const { t } = useLang();
  return (
    <div>
      <PageHero title={t('security.title')}>
        <p className="mt-3 text-xs font-medium uppercase tracking-wider text-[var(--text-tertiary)]">{t('content.lastUpdated')}</p>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">{t('security.intro')}</p>
      </PageHero>
      <div className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        {[1, 2, 3, 4, 5].map((n) => (
          <ProseSection key={n} title={t(`security.s${n}Title`)} body={t(`security.s${n}Body`)} />
        ))}
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] p-6 text-center">
          <a href={`mailto:${EMAIL}`} className="btn-accent">
            <Mail className="h-4 w-4" />
            {EMAIL}
          </a>
        </div>
      </div>
    </div>
  );
}
