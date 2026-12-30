import { Mail, Store, Layers, ShieldCheck, ClipboardList, ListPlus, HandCoins, Banknote } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { PageHero, SectionTitle } from '@/components/ContentBits';

const EMAIL = 'waliullahaziz786@gmail.com';

export function ForCompaniesPage() {
  const { t } = useLang();

  const why = [
    { icon: <Store className="h-5 w-5" />, title: t('partners.why1Title'), body: t('partners.why1Body') },
    { icon: <Layers className="h-5 w-5" />, title: t('partners.why2Title'), body: t('partners.why2Body') },
    { icon: <ShieldCheck className="h-5 w-5" />, title: t('partners.why3Title'), body: t('partners.why3Body') },
    { icon: <ClipboardList className="h-5 w-5" />, title: t('partners.why4Title'), body: t('partners.why4Body') },
  ];
  const how = [
    { icon: <ListPlus className="h-5 w-5" />, title: t('partners.how1Title'), body: t('partners.how1Body'), num: '01' },
    { icon: <Banknote className="h-5 w-5" />, title: t('partners.how2Title'), body: t('partners.how2Body'), num: '02' },
    { icon: <HandCoins className="h-5 w-5" />, title: t('partners.how3Title'), body: t('partners.how3Body'), num: '03' },
  ];

  return (
    <div>
      <PageHero title={t('partners.title')} subtitle={t('partners.subtitle')}>
        <a href={`mailto:${EMAIL}`} className="btn-accent mt-8">
          <Mail className="h-4 w-4" />
          {t('partners.ctaButton')}
        </a>
      </PageHero>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <section>
          <SectionTitle>{t('partners.whyTitle')}</SectionTitle>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {why.map((item, i) => (
              <div key={i} className="card p-6 animate-fade-in" style={{ animationDelay: `calc(var(--stagger-grid) * ${Math.min(i, 6)})` }}>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-semibold text-[var(--text-primary)]">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <SectionTitle>{t('partners.howTitle')}</SectionTitle>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {how.map((step, i) => (
              <div key={i} className="text-center">
                <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
                  {step.icon}
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--text-primary)] text-[10px] font-bold text-[var(--bg-primary)]">{step.num}</span>
                </div>
                <h3 className="font-semibold text-[var(--text-primary)]">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{step.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] p-8 sm:p-10">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">{t('partners.pilotTitle')}</h2>
          <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">{t('partners.pilotBody')}</p>
        </section>

        <section className="mt-10 text-center">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">{t('partners.ctaTitle')}</h2>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{t('partners.ctaBody')}</p>
          <a href={`mailto:${EMAIL}`} className="btn-accent mt-5">
            <Mail className="h-4 w-4" />
            {EMAIL}
          </a>
        </section>
      </div>
    </div>
  );
}
