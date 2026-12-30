import { Moon, Sparkles, Sun } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { SectionsOverview, StoryIndex, openWorldHelper, useWorldMeta, worldSections } from '@/components/world/bits';
import { useTheme } from '@/lib/theme';
import { useRouter } from '@/lib/router';

/** The Sections page — the library's map (RE-DRESS BUILD 2;
 *  redress-standard §8) as amended by the OWNER CORRECTIONS
 *  (2026-11-28): the five doors + the Living Map as 4:3 photo
 *  tiles, every other destination as an image-led row under its
 *  group head (FIX 2 — every section carries its own face), a
 *  sticky jump row of text tabs. No emblems, no atlas numbers, no
 *  per-door inks, and no printed counts anywhere (LAW ZERO — the
 *  title itself is count-free now). Below the index, the two
 *  utilities the header rebuild demoted out of the chrome live as
 *  plain named rows: the AI helper and the theme toggle — one tap
 *  deeper, grouped and subordinated, never deleted (council
 *  choice-architecture recipe). */
export function SectionsPage() {
  const { lang, t } = useLang();
  const { route } = useRouter();
  const { theme, toggleTheme } = useTheme();
  const groups = worldSections(t, lang);
  useWorldMeta(`${t('world.sectionsTitle')} — ${t('world.name')}`, t('world.sectionsIntro'));

  return (
    <div className="w-full pb-24 pt-6">
      {/* COLOR SYSTEMS (hourly research run 36): the page is full-width
          now — the header stays in the content column, while the group
          sections below own full-width colour fields of their own. */}
      <header className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h1 className="wt-h1 font-display text-[var(--w-ink)]">
            {t('world.sectionsTitle')}
          </h1>
          <p className="wt-body mt-4 text-[var(--w-body)]">{t('world.sectionsIntro')}</p>
        </div>
      </header>

      <div className="mt-2">
        <SectionsOverview groups={groups} route={route} />
      </div>

      {/* The complete story index (ISSUE-AS-HOMEPAGE, run 38): the
          promise the home's comment makes — "the way onward to the
          complete index at /sections" — fulfilled here, under the
          five colour-field groups, above the footer. */}
      <StoryIndex />

      {/* The demoted utilities: named, grouped, one tap deeper than
          the header — plain rows now (RE-DRESS BUILD 2, §2): a line
          icon in ink, a name, one line; space, not boxes, separates
          them from the index. Functions unchanged. */}
      <section aria-label={t('world.helperTitle')} className="mx-auto mt-16 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            data-world-helper-trigger
            onClick={openWorldHelper}
            className="flex min-h-[44px] items-center gap-4 py-2 text-start"
          >
            <Sparkles className="h-5 w-5 shrink-0 text-[var(--w-body)]" aria-hidden />
            <span>
              <span className="wt-card block font-display text-[var(--w-ink)]">{t('world.helperTitle')}</span>
              <span className="wt-small mt-1 block text-[var(--w-body)]">{t('world.helperIntro')}</span>
            </span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex min-h-[44px] items-center gap-4 py-2 text-start"
          >
            {theme === 'dark' ? (
              <Sun className="h-5 w-5 shrink-0 text-[var(--w-body)]" aria-hidden />
            ) : (
              <Moon className="h-5 w-5 shrink-0 text-[var(--w-body)]" aria-hidden />
            )}
            <span className="wt-card block font-display text-[var(--w-ink)]">
              {t('common.toggleTheme')}
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
