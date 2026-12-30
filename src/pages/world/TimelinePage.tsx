import { useState } from 'react';
import { useLang } from '@/lib/i18n';
import { useRouter } from '@/lib/router';
import { ERAS } from '@/lib/world/doors';
import { TIMELINE } from '@/lib/world/timeline';
import { storyCard } from '@/lib/world/cards';
import type { EraId, StoryCardData, TimelineEntry } from '@/lib/world/types';
import { worldMedia } from '@/lib/world/config';
import { CARD_PHOTO_FACTS } from '@/lib/world/leanFacts.generated';
import {
  CoverPlate, CreditLine, L, StoryPlate, WLink, focalPosition, locDigits, storyDataLine, useWorldFocus, useWorldMeta,
} from '@/components/world/bits';
import { Reveal } from '@/components/Reveal';
import { LayoutGrid } from 'lucide-react';

const ERA_ORDER: EraId[] = ['ancient', 'greek', 'buddhist', 'golden', 'timurid', 'modern', 'living'];

/** RE-DRESS BUILD 4 (redress-standard §4): the era inks are
 *  ABOLISHED — per-era colours in chrome, rules, spines and heads
 *  are exactly what §4 deletes. Eras are named in text; the one
 *  accent on this page is lapis, spent on the jump bar's active
 *  tab. The spine and its date medallions are deleted with them
 *  (§§2/5): entries are text rows — the year as data text, then
 *  the title, then the line — separated by space. */

/** The entry's story as a plate row (§5.8): Build 2's StoryRow
 *  anatomy exactly — 96×72 plate, title, data line, hairline —
 *  with the image source chosen by corpus truth: the gallery card
 *  tier where the story's photograph is a gallery item; the
 *  story's own card image for the three orphan-photo cards whose
 *  gallery files do not exist (farrukhi-sistani,
 *  mohammad-yaqub-khan, nuristan-conversion — recorded in the
 *  build report); the designed cover/plate where the card is
 *  designed. */
function TimelinePlateRow({ card }: { card: StoryCardData }) {
  const { lang, t } = useLang();
  const item = card.photo ? CARD_PHOTO_FACTS[card.photo] : undefined;
  const src = item
    ? worldMedia(`gallery/${card.photo}-card.webp`)
    : worldMedia(`${card.slug}/card.webp`);
  return (
    <WLink
      to={{ name: 'worldStory', door: card.door, slug: card.slug }}
      className="mt-4 flex items-center gap-4 border-b border-[var(--w-rule)] pb-4 text-start"
    >
      <span className="relative block h-[72px] w-24 shrink-0 overflow-hidden rounded-lg [&>span]:h-full">
        {card.cover ? (
          <CoverPlate card={card} />
        ) : card.plate ? (
          <StoryPlate plate={card.plate} />
        ) : (
          <img
            src={src}
            alt={item ? L(item.title, lang) : L(card.title, lang)}
            loading="lazy"
            style={item ? { objectPosition: focalPosition(card.photo) } : undefined}
            className="h-full w-full object-cover"
          />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="wt-card line-clamp-2 font-display text-[var(--w-ink)]">{L(card.title, lang)}</span>
        <span className="wt-data mt-1 block text-[var(--w-data)]">
          {storyDataLine(card, lang, t)}
        </span>
      </span>
    </WLink>
  );
}

interface SegEntry {
  entry: TimelineEntry;
  index: number;
}
interface Segment {
  era: EraId;
  entries: SegEntry[];
  firstOfEra: boolean;
  key: string;
}

/**
 * The Long Story — REDESIGN BUILD 4 (Night Atlas standard §5.8 +
 * §6.9, reconciled with the timeline-visual brief; the full
 * reconciliation table lives in the build report), RE-DRESSED by
 * RE-DRESS BUILD 4 under the re-dress standard (§§2/4/5/8/10).
 *
 * The line is chronological and its era tags WEAVE at the seams
 * (a buddhist entry between golden ones; modern and living
 * alternating after 2002) — so chapters follow the line's own
 * runs: the first run of each era opens a full Era Chapter (name
 * → span → the era's chapter plate, 16:10, its story chosen by a
 * deterministic rule: the era's first entry whose story carries
 * a real photograph); a returning era resumes under a compact
 * head, with no second plate. All entries render in corpus
 * order — grouping them into pure era chapters would reorder
 * the line, and the line is the artefact. (The chapter heads'
 * computed counts are abolished by LAW ZERO, 2026-11-28; the
 * corpus order itself is now strictly chronological — audit A1,
 * gated by probe-timeline-order.)
 *
 * The re-dress deletes the atlas furniture: chapter heads are
 * type + space (no 2 px era rule); entries are text rows in one
 * field at every width — the year as data text, the title, the
 * line, and the story, where the corpus links one, as a plate
 * row. The spine, its era segments and the date medallions are
 * gone; space separates the entries.
 *
 * The sticky bar is jump furniture: Data-style text tabs (words
 * only) that jump to era chapters; the active tab carries the
 * one lapis accent. The old
 * filter, which hid chapters and broke the sweep, stays retired.
 * Entry ids `timeline-${i}` and the first-chapter ids
 * `era-${era}` keep the deep-link contract.
 */
export function TimelinePage() {
  const { lang, t } = useLang();
  const { route } = useRouter();
  const focus = route.name === 'worldTimeline' ? route.focus : undefined;
  const [activeTab, setActiveTab] = useState<EraId | null>(null);
  useWorldMeta(`${t('world.timelineTitle')} — ${t('world.name')}`, t('world.timelineIntro'));
  useWorldFocus(focus);

  /* LAW ZERO (2026-11-28): the depth line keeps only the SPAN —
   * the first and last dates on the line are world facts. The
   * entry count that led the line is abolished. */
  const depthLine = `${L(TIMELINE[0].when, lang)} – ${L(TIMELINE[TIMELINE.length - 1].when, lang)}`;

  const eraSpan = (era: EraId) => {
    const rows = TIMELINE.filter((e) => e.era === era);
    return `${L(rows[0].when, lang)} – ${L(rows[rows.length - 1].when, lang)}`;
  };
  /** The era's chapter plate story: the era's FIRST entry (corpus
   *  order) whose story carries a real photograph — deterministic,
   *  never a matter of taste, never an invented image. */
  const chapterOf = (era: EraId): { card: StoryCardData } | null => {
    for (const e of TIMELINE) {
      if (e.era !== era || !e.storySlug) continue;
      const c = storyCard(e.storySlug);
      if (c && !c.cover && !c.plate && c.photo && CARD_PHOTO_FACTS[c.photo]) return { card: c };
    }
    return null;
  };

  /* The line's own runs, in corpus order. */
  const segments: Segment[] = [];
  TIMELINE.forEach((entry, index) => {
    const last = segments[segments.length - 1];
    if (last && last.era === entry.era) {
      last.entries.push({ entry, index });
    } else {
      segments.push({
        era: entry.era,
        entries: [{ entry, index }],
        firstOfEra: !segments.some((s) => s.era === entry.era),
        key: `${entry.era}-${index}`,
      });
    }
  });

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const tabCls = (active: boolean) =>
    `wt-data flex min-h-[44px] shrink-0 items-center whitespace-nowrap px-2 w-fx ${
      active ? '' : 'text-[var(--w-body)] hover:text-[var(--w-ink)]'
    }`;
  /* The active tab carries the ONE accent (redress-standard §4):
     lapis text + its underline, for every tab alike. */
  const tabStyle = (active: boolean) =>
    active ? { color: 'var(--w-lapis)', boxShadow: 'inset 0 -2px 0 var(--w-lapis)' } : undefined;

  return (
    <div className="mx-auto max-w-6xl overflow-x-clip px-4 pt-6 sm:px-6">
      {/* Page head (RE-DRESS BUILD 4; redress-standard §§3/6):
          H1 + the intro as the Lead + the depth as computed data.
          The medallion and the atlas number are deleted (§§5/8). */}
      <header>
        <h1 className="wt-h1 font-display text-[var(--w-ink)]">{t('world.timelineTitle')}</h1>
        <p className="wt-lead mt-4 max-w-2xl text-[var(--w-body)]">{t('world.timelineIntro')}</p>
        <p className="wt-data mt-3 text-[var(--w-data)]">{locDigits(depthLine, lang)}</p>
      </header>

      {/* ONE sticky jump bar: era tabs as Data-style text — words
          only; active = the one lapis accent + its underline.
          The Themes door rides the bar's end, as before. */}
      <div className="no-scrollbar sticky top-14 z-30 -mx-4 mt-6 overflow-x-auto bg-[var(--w-field)] px-4 sm:-mx-6 sm:px-6 lg:top-14">
        <div className="flex gap-2 border-b border-[var(--w-rule)]" role="group" aria-label={t('world.timelineTitle')}>
          <button
            type="button"
            onClick={() => {
              setActiveTab(null);
              jump('timeline-top');
            }}
            aria-pressed={activeTab === null}
            className={tabCls(activeTab === null)}
            style={tabStyle(activeTab === null)}
          >
            {t('world.allFilter')}
          </button>
          {ERA_ORDER.map((era) => (
            <button
              key={era}
              type="button"
              onClick={() => {
                setActiveTab(era);
                jump(`era-${era}`);
              }}
              aria-pressed={activeTab === era}
              className={tabCls(activeTab === era)}
              style={tabStyle(activeTab === era)}
            >
              {L(ERAS[era], lang)}
            </button>
          ))}
          <WLink
            to={{ name: 'worldThemes' }}
            className="wt-data flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap px-2 text-[var(--w-body)] w-fx hover:text-[var(--w-ink)]"
          >
            <LayoutGrid className="h-3.5 w-3.5" aria-hidden />
            Themes
          </WLink>
        </div>
      </div>

      <div id="timeline-top" className="scroll-mt-40">
        {segments.map((seg, segPos) => {
          const chapter = seg.firstOfEra ? chapterOf(seg.era) : null;
          const chapterItem = chapter?.card.photo ? CARD_PHOTO_FACTS[chapter.card.photo] : undefined;
          const runSpan = `${L(seg.entries[0].entry.when, lang)} – ${L(seg.entries[seg.entries.length - 1].entry.when, lang)}`;
          return (
            <section key={seg.key} className={segPos === 0 ? 'mt-12' : seg.firstOfEra ? 'mt-16' : 'mt-12'}>
              {seg.firstOfEra ? (
                /* The Era Chapter head (§§2/8/10): type + space —
                   name, the span as a data line, then the chapter
                   plate. The 2 px era rule is deleted.
                   BIG CHANGE WAVE B4 (2026-11-28): the name + span
                   block is STICKY — it rides under the jump bar
                   (56px chrome + the bar's own 45px) for the whole
                   length of its era, so a reader deep in a long era
                   always knows which age they are standing in. The
                   chapter plate scrolls away beneath it. */
                <div id={`era-${seg.era}`} className="scroll-mt-40">
                  <div className="sticky top-[101px] z-20 -mx-4 bg-[var(--w-field)] px-4 py-2 sm:-mx-6 sm:px-6">
                    <h2 className="wt-h2 font-display text-[var(--w-ink)]">{L(ERAS[seg.era], lang)}</h2>
                    <p className="wt-data mt-1 text-[var(--w-data)]">{eraSpan(seg.era)}</p>
                  </div>
                  {chapter && chapterItem ? (
                    <figure className="mt-6">
                      <WLink
                        to={{ name: 'worldStory', door: chapter.card.door, slug: chapter.card.slug }}
                        className="block"
                      >
                        <img
                          src={worldMedia(`gallery/${chapter.card.photo}-hero.webp`)}
                          alt={L(chapterItem.title, lang)}
                          loading="lazy"
                          style={{ objectPosition: focalPosition(chapter.card.photo) }}
                          className="aspect-[16/10] w-full rounded-lg object-cover"
                        />
                      </WLink>
                      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pt-2">
                        <span className="wt-small min-w-0 text-[var(--w-body)]">{L(chapterItem.title, lang)}</span>
                        <CreditLine credit={chapter.card.photoCredit} />
                      </figcaption>
                    </figure>
                  ) : null}
                </div>
              ) : (
                /* A returning era resumes under a compact head —
                   the era named in data text, the run's span
                   beside it; no rule, no second count (§8). B4:
                   the resume head sticks too, in the same slot
                   under the jump bar. */
                <div id={`era-${seg.era}-resume-${segPos}`} className="scroll-mt-40">
                  <div className="sticky top-[101px] z-20 -mx-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 bg-[var(--w-field)] px-4 py-2 sm:-mx-6 sm:px-6">
                    <span className="wt-data text-[var(--w-ink)]" style={{ fontWeight: 700 }}>
                      {L(ERAS[seg.era], lang)}
                    </span>
                    <span className="wt-data text-[var(--w-data)]">{runSpan}</span>
                  </div>
                </div>
              )}

              {/* The entries (§8): text rows in one field — the
                  year as data text, the title, the line, and the
                  linked story as a plate row. Space separates
                  them; the spine and its medallions are deleted. */}
              <ol className="mt-8 max-w-3xl space-y-8">
                {seg.entries.map(({ entry, index }) => {
                  const card = entry.storySlug ? storyCard(entry.storySlug) : undefined;
                  return (
                    <li key={index}>
                      <Reveal>
                        <div id={`timeline-${index}`} className="scroll-mt-40">
                          <p className="wt-data tabular-nums text-[var(--w-data)]">{L(entry.when, lang)}</p>
                          <h3 className="wt-card mt-1.5 font-display text-[var(--w-ink)]">{L(entry.title, lang)}</h3>
                          <p className="wt-body mt-2 text-[var(--w-body)]">{L(entry.line, lang)}</p>
                          {card ? <TimelinePlateRow card={card} /> : null}
                        </div>
                      </Reveal>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
