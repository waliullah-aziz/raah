import { useState } from 'react';
import { useLang } from '@/lib/i18n';
import { PendingChip, StoryCard, useWorldMeta } from '@/components/world/bits';
import { STORY_CARDS } from '@/lib/world/index';
import { THEMES, themeName } from '@/lib/world/taxonomy';
import type { ThemeId } from '@/lib/world/types';

/** By Theme (bank 49 §4.5): one page, eleven anchored sections —
 *  the same stories under their lights. Each section opens with six
 *  cards and expands in place; theme names are English until the
 *  translation teams supply the Dari/Pashto forms (the pending
 *  marker prints, nothing is composed). */
const CAP = 6;

export function ThemesPage() {
  const { lang, t } = useLang();
  const [expanded, setExpanded] = useState<Set<ThemeId>>(new Set());
  useWorldMeta(`Themes — ${t('world.name')}`);

  const sections = THEMES.map((theme) => ({
    theme,
    stories: STORY_CARDS.filter((c) => c.themes.includes(theme.id)),
  })).filter((s) => s.stories.length > 0);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-6 sm:px-6">
      {/* The hardcoded English H1 + intro stay byte-identical
          (translation-corpus matter, noted since Build 4) — only
          their type tokens change. Themes is a utility index, not
          one of the eighteen sections: no medallion, no number. */}
      <header className="max-w-2xl">
        <h1 className="wt-h1 flex flex-wrap items-center gap-3 font-display text-[var(--w-ink)]">
          Themes
          {lang !== 'en' ? <PendingChip /> : null}
        </h1>
        <p className="wt-lead mt-3 text-[var(--w-body)]">
          Every story, under its lights.
        </p>
      </header>

      {/* W-24's sticky index, on the atlas grammar (BUILD 5):
          Data-style text tabs — words only (§4.6); the counts
          live in the section heads below, where they already
          stood. Offset matches the rebuilt chrome. */}
      <nav
        aria-label="Themes"
        className="no-scrollbar sticky top-14 z-30 -mx-4 mt-6 overflow-x-auto bg-[var(--w-field)] px-4 sm:-mx-6 sm:px-6 lg:top-14"
      >
        <div className="flex gap-2 border-b border-[var(--w-rule)]">
          {sections.map(({ theme }) => (
            <a
              key={theme.id}
              href={`#theme-${theme.id}`}
              className="wt-data inline-flex min-h-[44px] shrink-0 items-center px-1 text-[var(--w-data)] w-fx hover:text-[var(--w-ink)]"
            >
              {themeName(theme.id, lang)}
            </a>
          ))}
        </div>
      </nav>

      {sections.map(({ theme, stories }) => {
        const open = expanded.has(theme.id);
        const shown = open ? stories : stories.slice(0, CAP);
        return (
          <section key={theme.id} id={`theme-${theme.id}`} aria-label={themeName(theme.id, lang)} className="mt-12 scroll-mt-48">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h2 className="wt-h2 font-display text-[var(--w-ink)]">
                {themeName(theme.id, lang)}
              </h2>
              {lang !== 'en' ? <PendingChip /> : null}
            </div>
            {/* RE-DRESS BUILD 4 (§2): the head's 2 px rule is
                deleted — type + space separate the chapters. */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((card) => (
                <StoryCard key={card.slug} card={card} />
              ))}
            </div>
            {!open && stories.length > CAP ? (
              <button
                type="button"
                onClick={() => setExpanded((prev) => new Set(prev).add(theme.id))}
                className="wt-data mt-4 inline-flex min-h-[44px] items-center text-[var(--w-lapis)] hover:underline"
              >
                {t('world.showAll')}
              </button>
            ) : null}
          </section>
        );
      })}
    </div>
  );
}
