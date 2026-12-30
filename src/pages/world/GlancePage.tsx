import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLang, routeArrow } from '@/lib/i18n';
import { useRouter } from '@/lib/router';
import { DOORS } from '@/lib/world/doors';
import { GLANCE, storyOfTheDay } from '@/lib/world/cards';
import { CreditLine, L, SectionHeading, WLink, locDigits, useWorldFocus, useWorldMeta } from '@/components/world/bits';
import { Reveal } from '@/components/Reveal';

/**
 * Door 1 — At a Glance (architecture §3.2): the country in numbers,
 * every number carrying its source on its face. Population is a
 * labelled range of estimates, and the no-census-since-1979 line is
 * printed as a row of its own — honesty is the exhibit.
 *
 * The page also hosts the Start Here block (org file 05): the
 * Sections page's Start Here card lands here, on the three steps.
 */
export function GlancePage() {
  const { lang, t } = useLang();
  const { route } = useRouter();
  useWorldFocus(route.name === 'worldGlance' ? route.focus : undefined);
  useWorldMeta(`${t('world.glanceTitle')} — ${t('world.name')}`, t('world.glanceIntro'));
  const sotd = storyOfTheDay();
  const steps: { text: string; to?: Parameters<typeof WLink>[0]['to'] }[] = [
    { text: t('world.start1') },
    { text: t('world.start2'), to: { name: 'worldStory', door: sotd.door, slug: sotd.slug } },
    { text: t('world.start3'), to: { name: 'worldSections' } },
  ];
  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 sm:px-6">
      {/* The page head (RE-DRESS BUILD 4; redress-standard
          §§3/5/6): H1 + the intro as the Lead — medallion, atlas
          number and ink deleted. */}
      <header>
        <h1 className="wt-h1 font-display text-[var(--w-ink)]">{t('world.glanceTitle')}</h1>
        <p className="wt-lead mt-4 max-w-2xl text-[var(--w-body)]">{t('world.glanceIntro')}</p>
      </header>

      {/* Start Here — the three steps (bank 49: kept; the Sections
          card worldGlance#start-here lands on this block). */}
      <section id="start-here" aria-label={t('world.startTitle')} className="mt-12 scroll-mt-28">
        <SectionHeading>{t('world.startTitle')}</SectionHeading>
        {/* W-11's compact rows, re-dressed (RE-DRESS BUILD 4,
            §§2/5): the step's number as quiet data text beside
            its line — the numeral medallion and the top hairline
            are deleted; the grid's space separates the steps. */}
        <ol className="mt-4 grid gap-6 sm:grid-cols-3">
          {steps.map((step, i) => {
            const body = (
              <span className="flex items-baseline gap-3">
                <span className="wt-data shrink-0 tabular-nums text-[var(--w-data)]">
                  {locDigits(i + 1, lang)}
                </span>
                <span className="wt-small text-[var(--w-body)]">{step.text}</span>
              </span>
            );
            return (
              <li key={i}>
                {step.to ? (
                  <WLink to={step.to} className="block">
                    {body}
                  </WLink>
                ) : (
                  body
                )}
              </li>
            );
          })}
        </ol>
      </section>
      {/* The land itself before the numbers (bank 53/54): the CIA
          physical map — the door's own image, at reading width. */}
      {(() => {
        const door = DOORS.find((d) => d.id === 'glance');
        if (!door) return null;
        return (
          <figure className="mt-8 max-w-xl">
            <img
              src={door.image}
              alt={L(door.name, lang)}
              loading="lazy"
              className="aspect-[4/3] w-full rounded-lg object-cover"
            />
            <figcaption className="mt-2 flex justify-end">
              <CreditLine credit={door.imageCredit} />
            </figcaption>
          </figure>
        );
      })()}
      {/* The facts table: divided rows, no box, no zebra — label
          in Small, the value at Card (RE-DRESS BUILD 4, §3:
          numbers in copy are body size), the source as Credit. */}
      <div className="mt-8 divide-y divide-[var(--w-rule)]">
        {GLANCE.map((row, i) => (
          <Reveal key={i}>
            <div className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-4">
              <div className="wt-small text-[var(--w-ink)]" style={{ fontWeight: 600 }}>{L(row.label, lang)}</div>
              <div>
                <div className="wt-card text-[var(--w-ink)]">{L(row.value, lang)}</div>
                <div className="wt-credit mt-1 text-[var(--w-credit)]">
                  {t('world.sourceLabel')}: {row.source}
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* The record books live one door over from the numbers —
          a door row (RE-DRESS BUILD 4, §2: space, not the
          border-y frame), the TravelThereCard grammar. */}
      <WLink
        to={{ name: 'worldRecords' }}
        className="group mt-8 flex w-full flex-wrap items-center justify-between gap-3 py-6 text-start"
      >
        <span>
          <span className="wt-h3 block text-[var(--w-ink)]">{t('world.recordsTitle')}</span>
          <span className="wt-small mt-1.5 block max-w-2xl text-[var(--w-body)]">{t('world.recordsIntro')}</span>
        </span>
        <span className="wt-data inline-flex items-center gap-1 text-[var(--w-lapis)]">
          {t('world.recordsCta')}
          {routeArrow(lang) === '→' ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
        </span>
      </WLink>
    </div>
  );
}
