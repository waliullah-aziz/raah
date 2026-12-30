import { Mail, Search, Armchair, Banknote, Clock, IdCard, Snowflake, MoonStar, Wallet, Download, Shirt, CalendarDays } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { PageHero, SectionTitle, FaqList } from '@/components/ContentBits';

const EMAIL = 'waliullahaziz786@gmail.com';

/* The travel tips' stones (A4 fold, 2026-11-28): the eight tips
   keep their icons and their order — only their room changed. */
const TIP_ICONS = [
  <Clock className="h-5 w-5" />,
  <IdCard className="h-5 w-5" />,
  <Snowflake className="h-5 w-5" />,
  <MoonStar className="h-5 w-5" />,
  <Wallet className="h-5 w-5" />,
  <Download className="h-5 w-5" />,
  <Shirt className="h-5 w-5" />,
  <CalendarDays className="h-5 w-5" />,
];

export function HelpPage() {
  const { t } = useLang();

  const steps = [
    { icon: <Search className="h-6 w-6" />, title: t('help.step1Title'), body: t('help.step1Body'), num: '01' },
    { icon: <Armchair className="h-6 w-6" />, title: t('help.step2Title'), body: t('help.step2Body'), num: '02' },
    { icon: <Banknote className="h-6 w-6" />, title: t('help.step3Title'), body: t('help.step3Body'), num: '03' },
  ];

  const faqs = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ q: t(`help.faq${n}q`), a: t(`help.faq${n}a`) }));

  const tips = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({
    title: t(`tips.tip${n}Title`),
    body: t(`tips.tip${n}Body`),
    icon: TIP_ICONS[n - 1],
  }));

  return (
    <div>
      <PageHero roadThread title={t('help.title')} subtitle={t('help.subtitle')} />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <section>
          <SectionTitle>{t('help.stepsTitle')}</SectionTitle>
          <div className="relative mt-8">
          {/* The three steps are stations on one road: a drawn thread
             joins them on desktop (hidden on phones, where the numbered
             badges already carry the journey). Static — no loop, no paint. */}
          <div aria-hidden className="absolute left-[16.666%] right-[16.666%] top-7 hidden h-[2px] rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-strong)] rtl:bg-gradient-to-l sm:block" />
          <div className="relative grid gap-8 sm:grid-cols-3">
            {steps.map((step, i) => (
              <div key={i} className="text-center animate-fade-in" style={{ animationDelay: `calc(var(--stagger-grid) * ${Math.min(i, 6)})` }}>
                <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
                  {step.icon}
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--text-primary)] text-[10px] font-bold text-[var(--bg-primary)]">{step.num}</span>
                </div>
                <h3 className="font-semibold text-[var(--text-primary)]">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{step.body}</p>
              </div>
            ))}
          </div>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-3xl">
          <SectionTitle>{t('help.faqTitle')}</SectionTitle>
          <div className="mt-6">
            <FaqList items={faqs} />
          </div>
        </section>

        {/* A4 (2026-11-28): the Travel Tips page folds into Help —
            its eight stones stand here as their own section, under
            their own title, in their own order. /travel-tips keeps
            working: it serves this page. */}
        <section className="mt-16">
          <SectionTitle>{t('tips.title')}</SectionTitle>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">{t('tips.subtitle')}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {tips.map((tip, i) => (
              <article key={i} className="card p-6 animate-fade-in" style={{ animationDelay: `${Math.min(i, 7) * 60}ms` }}>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                    {tip.icon}
                  </div>
                  <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/40 text-[11px] font-bold tabular text-[var(--accent)]">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-4 font-semibold text-[var(--text-primary)]">{tip.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{tip.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] p-8 text-center">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">{t('help.contactTitle')}</h2>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{t('help.contactBody')}</p>
          <a href={`mailto:${EMAIL}`} className="btn-accent mt-5">
            <Mail className="h-4 w-4" />
            {EMAIL}
          </a>
        </section>
      </div>
    </div>
  );
}
