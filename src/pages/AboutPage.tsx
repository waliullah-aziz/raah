import { Mail, Users, Building2 } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { FALLBACK_CITIES, cityDisplayName } from '@/lib/cities';
import { navigate } from '@/lib/router';
import { PageHero, ProseSection } from '@/components/ContentBits';
import { GirihPattern } from '@/components/GirihPattern';
import { RouteLine } from '@/components/RouteLine';

const EMAIL = 'waliullahaziz786@gmail.com';

export function AboutPage() {
  const { t, lang } = useLang();
  // The hero route line speaks the page's language (Session 6, N2 — it
  // used to print Latin "Herat → Kabul" on Dari/Pashto pages).
  const herat = FALLBACK_CITIES.find((c) => c.name === 'Herat');
  const kabul = FALLBACK_CITIES.find((c) => c.name === 'Kabul');

  return (
    <div>
      <PageHero title={t('about.title')} subtitle={t('about.subtitle')}>
        <div className="mt-8 max-w-md">
          <RouteLine from={herat ? cityDisplayName(herat, lang) : 'Herat'} to={kabul ? cityDisplayName(kabul, lang) : 'Kabul'} animated />
        </div>
      </PageHero>

      <div className="mx-auto max-w-3xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        <ProseSection fleck title={t('about.whatTitle')} body={t('about.whatBody')} />
        <ProseSection fleck title={t('about.problemTitle')} body={t('about.problemBody')} />

        <section>
          <h2 className="text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">{t('about.howTitle')}</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="card p-6">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-[var(--text-primary)]">{t('about.howPassTitle')}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{t('about.howPassBody')}</p>
            </div>
            <div className="card p-6">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <Building2 className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-[var(--text-primary)]">{t('about.howCompTitle')}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">{t('about.howCompBody')}</p>
            </div>
          </div>
        </section>

        <ProseSection fleck title={t('about.promiseTitle')} body={t('about.promiseBody')} />
        <ProseSection fleck title={t('about.aheadTitle')} body={t('about.aheadBody')} />

        <section className="relative overflow-hidden rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-tertiary)] p-8 text-center sm:p-10">
          {/* The founder's seal (girih §6.2): one two-scale decagonal seal
             stamped above the founder's line — it replaces the card's old
             full-field whisper (the hero above already whispers), so the
             card carries a seal, not a second field. Full presence stays
             the footer's printer's mark (bible §5). */}
          <div className="relative">
          <div aria-hidden="true" className="pointer-events-none mx-auto mb-5 h-20 w-20 text-[var(--text-primary)] opacity-40">
            <GirihPattern variant="seal" />
          </div>
          {/* Girih §6.4 credit line: one hedged sentence, tied to the seal
             directly above it — "girih-inspired" and "in the manner of",
             never a claim that this pattern IS a named shrine's tiles.
             text-footnote so the RTL 14px floor (§5.2) applies in fa/ps. */}
          <p className="text-footnote mx-auto mb-5 max-w-md text-[var(--text-secondary)]">{t('about.girihCredit')}</p>
          <p className="text-lg font-bold tracking-tight text-[var(--text-primary)]">{t('about.founderLine')}</p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">{t('about.contactPrompt')}</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${EMAIL}`} className="btn-accent">
              <Mail className="h-4 w-4" />
              {EMAIL}
            </a>
            <button onClick={() => navigate({ name: 'partners' })} className="rounded-full border border-[var(--border-subtle)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-300 hover:scale-[1.03]">
              {t('nav.partners')}
            </button>
          </div>
          </div>
        </section>
      </div>
    </div>
  );
}
