import { Mail, HelpCircle, Building2, MessageSquareHeart, MapPin } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { PageHero } from '@/components/ContentBits';

const EMAIL = 'waliullahaziz786@gmail.com';

export function ContactPage() {
  const { t } = useLang();

  const cards = [
    { icon: <HelpCircle className="h-5 w-5" />, title: t('contact.card1Title'), body: t('contact.card1Body') },
    { icon: <Building2 className="h-5 w-5" />, title: t('contact.card2Title'), body: t('contact.card2Body') },
    { icon: <MessageSquareHeart className="h-5 w-5" />, title: t('contact.card3Title'), body: t('contact.card3Body') },
  ];

  return (
    <div>
      <PageHero title={t('contact.title')} subtitle={t('contact.subtitle')} />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {cards.map((card, i) => (
            <div key={i} className="card flex flex-col p-6 animate-fade-in" style={{ animationDelay: `calc(var(--stagger-grid) * ${Math.min(i, 6)})` }}>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                {card.icon}
              </div>
              <h2 className="mt-4 font-semibold text-[var(--text-primary)]">{card.title}</h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">{card.body}</p>
              <a href={`mailto:${EMAIL}`} className="btn-accent mt-5 justify-center">
                <Mail className="h-4 w-4" />
                {t('contact.emailButton')}
              </a>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-[15px] font-medium text-[var(--text-primary)]">{t('contact.promise')}</p>
        <p className="tabular mt-2 text-center text-sm text-[var(--accent)]">{EMAIL}</p>

        <div className="mx-auto mt-10 flex max-w-sm items-center justify-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] px-5 py-4 text-sm">
          <MapPin className="h-4 w-4 text-[var(--accent)]" />
          <span className="text-[var(--text-tertiary)]">{t('contact.baseLabel')}:</span>
          <strong className="text-[var(--text-primary)]">{t('contact.baseValue')}</strong>
        </div>
      </div>
    </div>
  );
}
