import { startTransition, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import {
  ArrowRight, ArrowLeft, Clapperboard, Disc3, ExternalLink, Eye, EyeOff, Newspaper, Pause, Play, RefreshCw,
} from 'lucide-react';
import { useLang, routeArrow, type Language } from '@/lib/i18n';
import { navigate, routeToUrl, type RouteState } from '@/lib/router';
import { cityBySlug, cityDisplayName } from '@/lib/cities';
import { todayLocal } from '@/lib/dates';
import { Ltr } from '@/components/Ltr';
import type { AudioTrack, GalleryItem, L3, PhotoCredit, PhotoFact, StoryBody, StoryCardData } from '@/lib/world/types';
import { worldMedia } from '@/lib/world/config';
import { DOORS } from '@/lib/world/doors';
import { CONTENTS_DOORS } from '@/lib/world/contentsPicks';
import type { SearchEntry } from '@/lib/world/searchIndex';
import { SECTION_CARDS, SECTION_GROUPS } from '@/lib/world/sections';
/* PERFORMANCE PASS (2026-11-27): bits renders FROM the corpus but
 * never imports it — every photo fact it needs is computed at
 * build time into the generated lean-facts module
 * (scripts/world-stats.mjs, Gate G4), so the shared UI chunk
 * carries a few KB of facts instead of the whole library. The
 * corpus itself loads with the surfaces that render it. (The
 * count facts it once read are gone with LAW ZERO, 2026-11-28:
 * no surface prints an inventory count.) */
import { CARD_PHOTO_FACTS, PHOTO_FRAME, STORY_HERO_TIERS } from '@/lib/world/leanFacts.generated';
import { audioEngine, useAudioEngine } from './AudioEngine';
import { useOneEngineVideo } from './VideoEngine';
import { GirihPattern } from '@/components/GirihPattern';
import { GirihStar } from './GirihStar';

/** Pick the current language out of an L3 content string. */
export const L = (s: L3, lang: Language): string => s[lang] ?? s.en;

/** A REAL link inside the world (user-eye S2-1): an <a href> with the
 *  page's true URL — shareable, open-in-new-tab-able, crawlable —
 *  whose plain click is intercepted into the SPA router so the world
 *  keeps its no-reload feel. Modified clicks (cmd/ctrl/shift/middle)
 *  fall through to the browser untouched. */
export function WLink({
  to,
  className,
  children,
  ariaLabel,
  current = false,
  onNavigate,
}: {
  to: RouteState;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  current?: boolean;
  onNavigate?: () => void;
}) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onNavigate?.();
    navigate(to);
  };
  return (
    <a href={routeToUrl(to)} onClick={onClick} aria-label={ariaLabel} aria-current={current ? 'page' : undefined} className={className}>
      {children}
    </a>
  );
}

/** The world's destination model — bank 49 §3.3 as reorganized by org
 *  file 06: five groups, eighteen destinations, shared by the Sections
 *  page, the grouped footer, the home map band and the world 404 page
 *  so they can never drift apart. The DATA lives in
 *  `src/lib/world/sections.ts`; this builder only localizes it. */
export interface WorldSectionItem {
  key: string;
  label: string;
  line: string;
  /** Chip / top-rule accent — never a text colour (org file 06 §2). */
  accent: string;
  /** The card's photograph: /world/sections/<image>.webp. */
  image: string;
  to: RouteState;
  isCurrent: (route: RouteState) => boolean;
}

export interface WorldSectionGroup {
  key: string;
  title: string;
  items: WorldSectionItem[];
}

type TFn = ReturnType<typeof useLang>['t'];

export function worldSections(t: TFn, lang: Language): WorldSectionGroup[] {
  const itemOf = (def: (typeof SECTION_CARDS)[number]): WorldSectionItem => {
    const label = def.doorName
      ? L(DOORS.find((d) => d.id === def.doorName)!.name, lang)
      : def.nameKey
        ? t(def.nameKey)
        : def.name![lang] || def.name!.en;
    const line = def.hook[lang] || def.hook.en;
    return {
      key: def.id,
      label,
      line,
      accent: def.accent,
      image: def.image,
      to: def.to,
      isCurrent: (r) => {
        if (def.currentDoor) {
          return (
            (r.name === 'worldDoor' || r.name === 'worldShelf' || r.name === 'worldStory') &&
            r.door === def.currentDoor
          );
        }
        if (def.id === 'by-province') return r.name === 'worldProvinces' || r.name === 'worldProvince';
        return r.name === def.currentName;
      },
    };
  };
  return SECTION_GROUPS.map((g) => ({
    key: g.id,
    title: g.name[lang] || g.name.en,
    items: SECTION_CARDS.filter((c) => c.group === g.id).map(itemOf),
  }));
}

/** The full model IS the Sections page's card list now — kept as a
 *  named alias so the Sections page and the header pill read from
 *  ONE list. */
export function worldSectionsFull(t: TFn, lang: Language): WorldSectionGroup[] {
  return worldSections(t, lang);
}

/** The FOOTER's list (BIG CHANGE WAVE B2, 2026-11-28): the index
 *  cards plus Credits, which left the index to live here — appended
 *  to the Collections group, where it always stood in the footer.
 *  The footer's closing line names it: «Built from the sources
 *  listed in Credits». */
export function worldFooterSections(t: TFn, lang: Language): WorldSectionGroup[] {
  const groups = worldSections(t, lang);
  const credits: WorldSectionItem = {
    key: 'credits',
    label: t('world.creditsPageTitle'),
    line: '',
    accent: '#7A828E',
    image: 'credits',
    to: { name: 'worldCredits' },
    isCurrent: (r) => r.name === 'worldCredits',
  };
  return groups.map((g) => (g.key === 'collections' ? { ...g, items: [...g.items, credits] } : g));
}

/** How many destinations the Sections page renders — counted from the
 *  model itself, never typed from memory (Gate G4). INTERNAL ONLY
 *  since LAW ZERO (owner order 2026-11-28): the number feeds the
 *  helper's grounding and the probes; no surface prints it. */
export const worldSectionsCount = (t: TFn, lang: Language): number =>
  worldSectionsFull(t, lang).reduce((n, g) => n + g.items.length, 0);

/* OWNER CORRECTIONS (2026-11-28), LAW ZERO: the computed count
 * lines that stood here (sectionCountFor / sectionLineFor — the
 * per-section "N stories · N photographs" strings) are abolished
 * with every other printed inventory count. Section cards and
 * rows now carry the section's own hook line, and the PS gallery
 * hook's old {photos} token went with them. */

/** RE-DRESS BUILD 2 (§7): the crop is a per-photo decision. Where
 *  the gallery data carries a focal point (faces, statues, portraits,
 *  single objects — the measured census in the build report), the
 *  frame centres on the subject; scenes and landscapes default to
 *  the middle of the frame. */
export function focalPosition(photo: string): string {
  const f = PHOTO_FRAME[photo];
  return f ? `${f.x}% ${f.y}%` : '50% 50%';
}

/** PERFORMANCE PASS (2026-11-27), MID TIER (hourly research run 4,
 *  2026-11-30): the responsive candidate list for a hero-tier
 *  photograph — the card tier for small slots, the hero tier for
 *  large ones, widths MEASURED from the hosted files by the
 *  build-time generator. Before this, every phone downloaded the
 *  ~143 KB desktop hero even for a 390 px slot; an entry phone at
 *  DPR 1 now takes the ~35 KB card tier, and nothing else about
 *  the image changes. The MID tier closes the gap the two-tier
 *  list left: a 390 px DPR-2 phone needs 780 px, so it fetched
 *  the 1080w hero (~143 KB); it now takes the 800w mid tier
 *  (~70–80 KB). 3 tiers is web.dev's common count (3–5 sizes);
 *  Gemini's council seat agreed 800w is the right middle here.
 *  Returns undefined where a photograph has no larger hero tier,
 *  leaving the plain src exactly as before. */
export function heroSrcSet(slug: string, fact?: Omit<PhotoFact, 'slug'>): string | undefined {
  if (!fact || !(fact.heroW > fact.cardW)) return undefined;
  const mid = fact.midW && fact.midW > fact.cardW && fact.midW < fact.heroW
    ? `, ${worldMedia(`gallery/${slug}-mid.webp`)} ${fact.midW}w`
    : '';
  return `${worldMedia(`gallery/${slug}-card.webp`)} ${fact.cardW}w${mid}, ${worldMedia(`gallery/${slug}-hero.webp`)} ${fact.heroW}w`;
}

/** The same law for a story's own hero files
 *  (public/world/<slug>/{card,mid,hero}.webp — the 1080w hero runs
 *  ~143 KB; the 480w card tier 17–55 KB; the 800w mid tier
 *  ~70–80 KB for DPR-2 phones): the story page's hero srcset,
 *  widths measured per story by the generator. */
export function storyHeroSrcSet(slug: string): string | undefined {
  const tiers = STORY_HERO_TIERS[slug];
  if (!tiers || !(tiers.heroW > tiers.cardW)) return undefined;
  const mid = tiers.midW && tiers.midW > tiers.cardW && tiers.midW < tiers.heroW
    ? `, ${worldMedia(`${slug}/mid.webp`)} ${tiers.midW}w`
    : '';
  return `${worldMedia(`${slug}/card.webp`)} ${tiers.cardW}w${mid}, ${worldMedia(`${slug}/hero.webp`)} ${tiers.heroW}w`;
}

/** The six sections the indexes lead with as large photo tiles
 *  (§8); the rest run as image-led rows at the same 4:3 ratio.
 *  Shared by the home index and the Sections page so the two can
 *  never drift apart. */
export const FEATURED_SECTION_KEYS = new Set([
  'story',
  'places',
  'land',
  'people',
  'hands',
  'living-map',
]);

/**
 * The sections OVERVIEW (RE-DRESS BUILD 2; redress-standard §8) as
 * amended by the OWNER CORRECTIONS (2026-11-28): LAW ZERO — no
 * printed inventory counts anywhere, so no count line survives on
 * any card or row; and FIX 2 — every section carries ITS OWN FACE.
 * FEATURED — the five doors + the Living Map as photo tiles at one
 * ratio (4:3, gutter 12px), each label the same fixed shape (name
 * on one line, its hook line under it). THE REST — every other
 * destination as an image-led row under its group head: its own
 * SECTION_CARDS photograph at the same 4:3 ratio (96px thumb), the
 * name + its hook beside it; no two sections read as identical
 * bare rows. Group heads are quiet text — name only. Rows separate
 * by space, not lines. (The sticky jump row that once sat under the
 * header was REMOVED on the owner's screenshot ruling, 2026-11-30:
 * on his phone it read as a second, unprofessional header glued
 * under the real one. One header only; the page's own group heads
 * carry the wayfinding.)
 * Each destination appears exactly once (dedup law).
 */
export function SectionsOverview({
  groups,
  route,
}: {
  groups: WorldSectionGroup[];
  route: RouteState;
}) {
  const all = groups.flatMap((g) => g.items);
  const featured = all.filter((i) => FEATURED_SECTION_KEYS.has(i.key));
  const rest = groups
    .map((g) => ({ ...g, items: g.items.filter((i) => !FEATURED_SECTION_KEYS.has(i.key)) }))
    .filter((g) => g.items.length > 0);

  /* The jump row + scrollspy that lived here were removed with it
     (owner ruling, 2026-11-30 — see the header note above). */


  /* COLOR SYSTEMS (hourly research run 36, 2026-12-01; sweep #2
     brief item 1): the five groups take turns owning a whole colour
     field — lapis / paper / night in a fixed rotation — instead of
     five identical rows on one ground. The fields are full-width
     bands (direct children of the page, inner content re-contained)
     so no viewport-width trick is ever needed; the colour change is
     the separator, so the bands touch. */
  const SECTION_FIELDS = ['w-secfield-lapis', 'w-secfield-paper', 'w-secfield-night'] as const;

  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {featured.map((item) => (
            <WLink key={item.key} to={item.to} current={item.isCurrent(route)} className="w-card-fx w-zoom block text-start">
              <WImg
                src={worldMedia(`sections/${item.image}.webp`)}
                alt=""
                className="block w-full overflow-hidden rounded-lg"
                imgClassName="aspect-[4/3] w-full object-cover"
              />
              <span className="block pt-3">
                <span className="wt-card block truncate font-display text-[var(--w-ink)]">{item.label}</span>
                {/* The hook rides the label's data-line slot (the
                    register the count line held): the opener's type
                    register stays at four sizes (redress §3). */}
                <span className="wt-data mt-1 block truncate text-[var(--w-data)]">{item.line}</span>
              </span>
            </WLink>
          ))}
        </div>
      </div>
      {rest.map((group, gi) => (
        <section
          key={group.key}
          id={`sec-group-${group.key}`}
          aria-label={group.title}
          className={`w-secfield scroll-mt-24 ${SECTION_FIELDS[gi % SECTION_FIELDS.length]}`}
        >
          <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
            <h2 className="wt-h2 font-display text-[var(--w-ink)]">{group.title}</h2>
            <ul className="mt-2">
              {group.items.map((item) => (
                <li key={item.key}>
                  <WLink
                    to={item.to}
                    current={item.isCurrent(route)}
                    className="flex min-h-[52px] items-center gap-3 py-3 text-start"
                  >
                    <WImg
                      src={worldMedia(`sections/${item.image}.webp`)}
                      alt=""
                      className="block w-24 shrink-0 overflow-hidden rounded-md"
                      imgClassName="aspect-[4/3] w-24 object-cover"
                    />
                    <span className="min-w-0">
                      <span className="wt-body block truncate text-[var(--w-ink)]">{item.label}</span>
                      <span className="wt-small mt-0.5 block truncate text-[var(--w-body)]">{item.line}</span>
                    </span>
                  </WLink>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}

/** The story index band (ISSUE-AS-HOMEPAGE, hourly research run 38,
 *  2026-12-01; editorial sweep #6 item 2): the complete story list
 *  the home's comment promises at /sections. Text-led rows — no
 *  photographs (302 image rows would explode the weight; the
 *  portfolio sweep's text-only index lesson) — each row its door's
 *  field colour as an inline-start tick (the run-36 colour fields
 *  give each door its field: lapis / paper / night in fixed
 *  rotation by door order). At rest the rows group under the five
 *  door heads; while a query runs they flatten into matches (the
 *  Reading page's proven grammar). The filter matches title / hook /
 *  place / era+theme alias through normalizeSearchText — the same
 *  fold the finder uses — so a search for an era or a theme finds
 *  that era's / theme's own stories.
 *
 *  Data — the load-bearing decision (council, run 37): rows render
 *  from the EXISTING SEARCH_INDEX story entries (searchIndex.ts —
 *  everything a row needs, no second data copy), mounted by dynamic
 *  import of that module on first scroll-into-view
 *  (IntersectionObserver, once, 400px root margin) — the SAME lazy
 *  chunk the search overlay already loads, so the sections chunk
 *  carries no corpus. While the chunk loads, the band shows its
 *  heads + a reserved-height skeleton (rows at the real row height)
 *  — no layout shift, no layout jump when the rows arrive. No
 *  Reveal on the band and no row animation: a 300-row list must not
 *  animate in. No counts anywhere (LAW ZERO). */
const INDEX_FIELDS = [
  { bg: 'var(--w-lapis-fill)', ink: '#ffffff' },
  { bg: 'var(--w-sec-paper)', ink: 'var(--w-ink)' },
  { bg: 'var(--w-sec-night)', ink: '#ffffff' },
] as const;

function StoryIndexRow({ entry, field }: { entry: SearchEntry; field: (typeof INDEX_FIELDS)[number] }) {
  const { lang } = useLang();
  return (
    <li>
      <WLink
        to={entry.route}
        className="flex min-h-[52px] items-center gap-3 py-3 text-start"
      >
        {/* The door's field colour as an inline-start tick. The
            hairline keeps the pale paper tick readable on a light
            ground; on lapis / night it is invisible. */}
        <span
          aria-hidden
          className="w-1 shrink-0 self-stretch rounded-full"
          style={{ background: field.bg, boxShadow: 'inset 0 0 0 1px var(--w-rule)' }}
        />
        <span className="min-w-0">
          <span dir="auto" className="wt-body block truncate text-[var(--w-ink)]">
            {L(entry.title, lang)}
          </span>
          <span className="wt-small mt-0.5 block truncate text-[var(--w-body)]">
            {L(entry.sub, lang)}
          </span>
        </span>
      </WLink>
    </li>
  );
}

function StoryIndexSkeleton() {
  return (
    <div aria-hidden className="mt-8">
      {CONTENTS_DOORS.map((door) => {
        const doorDef = DOORS.find((d) => d.id === door);
        return (
          <div key={door} className="mt-8 first:mt-0">
            <div className="h-7 w-40 rounded" style={{ background: 'var(--w-rule)', opacity: 0.35 }} />
            <ul className="mt-2">
              {[0, 1, 2, 3].map((i) => (
                <li key={i} className="flex min-h-[52px] items-center gap-3 py-3">
                  <span className="w-1 shrink-0 self-stretch rounded-full" style={{ background: 'var(--w-rule)', opacity: 0.35 }} />
                  <span className="h-4 flex-1 rounded" style={{ background: 'var(--w-rule)', opacity: 0.25 }} />
                </li>
              ))}
            </ul>
            <span className="sr-only">{doorDef ? doorDef.name.en : door}</span>
          </div>
        );
      })}
    </div>
  );
}

export function StoryIndex() {
  const { lang, t } = useLang();
  const [loaded, setLoaded] = useState<{
    entries: SearchEntry[];
    normalize: (s: string) => string;
  } | null>(null);
  const [query, setQuery] = useState('');
  const [door, setDoor] = useState<'all' | (typeof CONTENTS_DOORS)[number]>('all');
  const bandRef = useRef<HTMLElement>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = bandRef.current;
    if (!el || startedRef.current) return;
    const load = async () => {
      const mod = await import('@/lib/world/searchIndex');
      const entries = mod.SEARCH_INDEX.filter((e) => e.type === 'story');
      // Council (run 38): the 300-row setState rides startTransition
      // so the main thread stays unblocked while the rows render.
      startTransition(() => setLoaded({ entries, normalize: mod.normalizeSearchText }));
    };
    if (typeof IntersectionObserver === 'undefined') {
      startedRef.current = true;
      void load();
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          startedRef.current = true;
          io.disconnect();
          void load();
        }
      },
      { rootMargin: '400px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const qWords = loaded ? loaded.normalize(query.trim()).split(/\s+/).filter(Boolean) : [];
  const matchEntry = (e: SearchEntry): boolean => {
    if (!loaded) return false;
    if (door !== 'all' && e.route.name === 'worldStory' && e.route.door !== door) return false;
    if (qWords.length === 0) return true;
    // Cross-language, like the finder itself (searchIndex.ts: "A hit in
    // ANY language's title, sub or body counts"): a Latin query in the
    // Dari UI still finds the Minaret of Jam through its English title.
    // The AND is over the union of the three languages' folded text.
    const hay = (['en', 'fa', 'ps'] as const)
      .map((l) =>
        loaded.normalize(
          [
            e.title[l],
            e.sub[l],
            e.place ? e.place[l] : '',
            e.alias ? e.alias[l] : '',
          ].join(' '),
        ),
      )
      .join(' ');
    return qWords.every((w) => hay.includes(w));
  };
  const rows = loaded ? loaded.entries.filter(matchEntry) : [];
  const filtering = qWords.length > 0;
  const chipField = (d: (typeof CONTENTS_DOORS)[number]) =>
    INDEX_FIELDS[CONTENTS_DOORS.indexOf(d) % INDEX_FIELDS.length];

  return (
    <section aria-label={t('world.indexTitle')} ref={bandRef} className="mx-auto w-full max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
      <h2 className="wt-h2 font-display text-[var(--w-ink)]">{t('world.indexTitle')}</h2>
      <p className="wt-body mt-2 max-w-2xl text-[var(--w-body)]">{t('world.indexIntro')}</p>

      <div className="mt-6">
        <label className="sr-only" htmlFor="w-index-filter">
          {t('world.indexFilter')}
        </label>
        <input
          id="w-index-filter"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('world.indexFilter')}
          className="wt-body min-h-[44px] w-full rounded-lg border border-[var(--w-rule)] bg-transparent px-3 text-[var(--w-ink)] placeholder:text-[var(--w-data)]"
        />
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={t('world.indexTitle')}>
          <button
            type="button"
            aria-pressed={door === 'all'}
            onClick={() => setDoor('all')}
            className="wt-data min-h-[44px] rounded-full border px-4"
            style={
              door === 'all'
                ? { background: 'var(--w-lapis-fill)', color: '#ffffff', borderColor: 'transparent' }
                : { borderColor: 'var(--w-rule)', color: 'var(--w-body)', background: 'transparent' }
            }
          >
            {t('world.indexAll')}
          </button>
          {CONTENTS_DOORS.map((d) => {
            const def = DOORS.find((x) => x.id === d);
            const field = chipField(d);
            const active = door === d;
            return (
              <button
                key={d}
                type="button"
                aria-pressed={active}
                onClick={() => setDoor(active ? 'all' : d)}
                className="wt-data min-h-[44px] rounded-full border px-4"
                style={
                  active
                    ? { background: field.bg, color: field.ink, borderColor: 'transparent' }
                    : { borderColor: 'var(--w-rule)', color: 'var(--w-body)', background: 'transparent' }
                }
              >
                {def ? L(def.name, lang) : d}
              </button>
            );
          })}
        </div>
      </div>

      {!loaded ? (
        <StoryIndexSkeleton />
      ) : rows.length === 0 ? (
        <p className="wt-body mt-8 text-[var(--w-body)]">{t('world.indexEmpty')}</p>
      ) : filtering ? (
        <ul className="mt-8">
          {rows.map((e) => (
            <StoryIndexRow
              key={e.id}
              entry={e}
              field={e.route.name === 'worldStory' ? chipField(e.route.door as (typeof CONTENTS_DOORS)[number]) : INDEX_FIELDS[0]}
            />
          ))}
        </ul>
      ) : (
        <div className="mt-8">
          {CONTENTS_DOORS.map((d, di) => {
            const def = DOORS.find((x) => x.id === d);
            const groupRows = rows.filter((e) => e.route.name === 'worldStory' && e.route.door === d);
            if (groupRows.length === 0) return null;
            return (
              <div key={d} className={di === 0 ? '' : 'mt-10'}>
                <h3 className="wt-h3 font-display text-[var(--w-ink)]">{def ? L(def.name, lang) : d}</h3>
                <ul className="mt-2">
                  {groupRows.map((e) => (
                    <StoryIndexRow key={e.id} entry={e} field={INDEX_FIELDS[di % INDEX_FIELDS.length]} />
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

/** Organization build (org file 05): the deep-link contract. A focus is
 *  a search id ('photo:jam-tower'); its DOM id is the same string with
 *  ':' → '-'. */
export const focusDomId = (focus: string): string => focus.replace(/:/g, '-');

/** Scroll the focused element into view and flash a transient ring.
 *  Returns false when the element is not on the page (yet). */
export function scrollToFocus(focus: string): boolean {
  const el = document.getElementById(focusDomId(focus));
  if (!el) return false;
  el.scrollIntoView({ block: 'center', behavior: 'auto' });
  const prev = el.style.outline;
  el.style.outline = '2px solid var(--w-lapis, #2E7CF6)';
  el.style.outlineOffset = '3px';
  window.setTimeout(() => { el.style.outline = prev; el.style.outlineOffset = ''; }, 2400);
  return true;
}

/** Run the focus landing once the page has rendered. Pages call this
 *  with the route's focus; gallery/music pages layer their own
 *  behaviour (lightbox, no autoplay) on top. */
export function useWorldFocus(focus: string | undefined, ready = true) {
  useEffect(() => {
    if (!focus || !ready) return;
    const raf = requestAnimationFrame(() => { scrollToFocus(focus); });
    return () => cancelAnimationFrame(raf);
  }, [focus, ready]);
}

/** Open the header finder prefilled with a query (organization
 *  build: a province page's search door). WorldLayout owns the
 *  overlay and listens for this event. */
export function openWorldSearch(query: string) {
  window.dispatchEvent(new CustomEvent<string>('raah:world-search', { detail: query }));
}

/** Open the world helper panel (SECTIONS FIX Part D: the helper left
 *  the header under the choice-architecture recipe and is opened from
 *  its named card on the Sections page). WorldLayout owns the panel
 *  and listens for this event. */
export function openWorldHelper() {
  window.dispatchEvent(new CustomEvent('raah:world-helper'));
}

/** The honest marker for content whose Dari/Pashto form is still with
 *  the translation teams: the English form prints, and this chip says
 *  so — WAITING is printed, never laundered (parent ruling 6). */
export function PendingChip() {
  const { t } = useLang();
  return (
    <span className="wt-micro inline-flex items-center rounded-full border border-[var(--w-rule)] px-2 py-0.5 text-[var(--w-data)]">
      {t('world.registerPending')}
    </span>
  );
}

/* WorldSkeleton moved to ./WorldSkeleton (PERFORMANCE PASS,
 *  2026-11-27): App paints it from the booking shell, so it must
 *  not ride in this module's import graph. */

export function useWorldMeta(title: string, description?: string) {
  useEffect(() => {
    const prevTitle = document.title;
    const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const prevDesc = desc?.getAttribute('content') ?? null;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    const prevOgTitle = ogTitle?.getAttribute('content') ?? null;
    const ogImage = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    const prevOgImage = ogImage?.getAttribute('content') ?? null;
    document.title = title;
    if (desc && description) desc.setAttribute('content', description);
    if (ogTitle) ogTitle.setAttribute('content', title);
    // The world's share identity (architecture §6.3): world pages share
    // with the world's own plate, never RAAH's booking cover. Restored
    // on unmount so the booking app keeps its own identity.
    if (ogImage) ogImage.setAttribute('content', '/world/og-world.jpg');
    return () => {
      document.title = prevTitle;
      if (desc && prevDesc !== null) desc.setAttribute('content', prevDesc);
      if (ogTitle && prevOgTitle !== null) ogTitle.setAttribute('content', prevOgTitle);
      if (ogImage && prevOgImage !== null) ogImage.setAttribute('content', prevOgImage);
    };
  }, [title, description]);
}

/** "Photo: author · licence" — the credit microcopy used everywhere.
 *  The owner's commissioned illustrations carry the marker credit
 *  (author "Illustration for this page", no Commons page): they are
 *  artwork, not photographs, and their line says exactly that, in the
 *  reader's language, with no "Photo:" prefix in any language. */
export const isIllustrationCredit = (credit: PhotoCredit) =>
  credit.page === '' && credit.author === 'Illustration for this page';

export function CreditLine({ credit, className = '' }: { credit: PhotoCredit; className?: string }) {
  /* The credit line is ENGLISH IN EVERY LANGUAGE (owner order
     2026-11-28 15:39: «انگلیسی، خیلی ریز، خاکستری‌تر — مثل خط
     policy اپل»): tiny, quiet grey, never occupying the page.
     The localized world.photoBy strings remain in the
     dictionaries for surfaces that quote a credit in prose. */
  return (
    <p className={`wt-photo-credit ${className}`}>
      {isIllustrationCredit(credit)
        ? 'Illustration for this page · Nano Banana Pro'
        : `Photo: ${credit.author} · ${credit.license}`}
    </p>
  );
}

/** The world image (MOTION + LUXURY §6 + supplement A5, 2026-11-29):
 *  a fixed-shape frame, a 20px-blurred underlay of the same frame
 *  (a static filter — never animated), and the sharp image fading
 *  in on load, opacity only, 420ms on --ease-lux. The underlay is
 *  the SAME url (no second asset, no placeholder service): until
 *  the bytes land it paints nothing; once they land the blur reads
 *  as the LQIP and the crossfade settles it. */
export function WImg({
  src,
  srcSet,
  sizes,
  alt,
  className = '',
  imgClassName = '',
  imgStyle,
  eager = false,
  fetchPriority,
}: {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  imgStyle?: React.CSSProperties;
  eager?: boolean;
  /** First-story-weight step 2: the story hero passes 'high'. React 18
   *  has no fetchPriority prop (React 19 only), so the lowercase
   *  attribute is passed through to the DOM instead — both council
   *  seats agreed this is the correct React 18 route, and the
   *  typecheck + DOM probe gate it. The cast keeps TS quiet. */
  fetchPriority?: 'high' | 'low' | 'auto';
}) {
  const [loaded, setLoaded] = useState(false);
  const priorityProps = fetchPriority
    ? ({ fetchpriority: fetchPriority } as React.HTMLAttributes<HTMLImageElement>)
    : {};
  return (
    <span className={`w-img ${className}`}>
      <span aria-hidden className="w-img-lqip" style={{ backgroundImage: `url("${src}")` }} />
      <img
        {...priorityProps}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        onLoad={() => setLoaded(true)}
        style={imgStyle}
        className={`w-img-main ${loaded ? 'is-loaded' : ''} ${imgClassName}`}
      />
    </span>
  );
}

export function PhotoFigure({
  src,
  alt,
  credit,
  caption,
  eager = false,
}: {
  src: string;
  alt: string;
  credit: PhotoCredit;
  caption?: string;
  eager?: boolean;
}) {
  return (
    <figure>
      <WImg
        src={src}
        alt={alt}
        eager={eager}
        className="w-full rounded-lg"
        imgClassName="w-full rounded-lg object-cover"
      />
      <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        {caption ? <span className="wt-small text-[var(--w-body)]">{caption}</span> : <span />}
        <CreditLine credit={credit} />
      </figcaption>
    </figure>
  );
}

/**
 * locDigits — a number in the reader's own digits (placement pass, W-18):
 * fa/ps surfaces print Eastern Arabic digits, en keeps Latin. World-scoped
 * on purpose: the i18n core's counted phrases are byte-frozen, so world
 * surfaces that compose their own counts route them through here.
 */
export function locDigits(value: number | string, lang: Language): string {
  const s = String(value);
  if (lang === 'en') return s;
  return s.replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

/** The story's DATA LINE (REDESIGN BUILD 2; standard §4.6 + §5.0):
 *  place · era · reading minutes as one quiet line, items joined by
 *  '·'. In mixed shelves the door is named first (§5.2); UNESCO is
 *  data in the line, never a chip on the photograph (ruling C4).
 *  skipPlaceEra: the story page's kicker already prints door ·
 *  place · era above the H1, so its meta line carries only what the
 *  kicker doesn't — reading minutes + UNESCO. Cards and the
 *  timeline keep the full line: there it is the only place the
 *  facts appear. */
export function storyDataLine(
  card: StoryCardData,
  lang: Language,
  t: TFn,
  doorName?: string,
  skipPlaceEra = false,
): string {
  const parts: string[] = [];
  if (doorName) parts.push(doorName);
  if (!skipPlaceEra) {
    parts.push(L(card.place, lang));
    parts.push(L(card.era, lang));
  }
  parts.push(t('world.readTime', { count: card.minutes }));
  if (card.unesco) parts.push(`UNESCO · ${locDigits(card.unesco, lang)}`);
  return parts.join(' · ');
}

/** The Story Card (RE-DRESS BUILD 2; redress-standard §7) — the ONE
 *  story card every door, shelf and related rail uses: a tile (4:3,
 *  radius 8, no border, nothing on the photograph — ruling C4) and
 *  beneath it, on the field, the museum label in ONE fixed shape —
 *  title clamped to two lines with the two-line height RESERVED
 *  (min-height in lh units, so each script's own leading reserves
 *  exactly two lines), then ONE data line, then the credit line.
 *  Every label in a grid is therefore the same height and baselines
 *  cannot drift (the grids study's fixed-shape law). The hook has
 *  left the standard card — it lives on the story page; the large
 *  variant is the door's lead (§7's hero/lead slot): 16:10 tile,
 *  H3 title, and the hook kept, both heights reserved. Designed
 *  covers/plates keep their reserved credit slot empty so their
 *  labels match the grid too. The crop follows the photo's focal
 *  point where the data carries one (§7). The whole card is the
 *  link; there is no further element and no "read" furniture. */
export function StoryCard({
  card,
  large = false,
  doorName,
}: {
  card: StoryCardData;
  large?: boolean;
  doorName?: string;
}) {
  const { lang, t } = useLang();
  const fact = CARD_PHOTO_FACTS[card.photo];
  const src = large
    ? worldMedia(`gallery/${card.photo}-hero.webp`)
    : worldMedia(`gallery/${card.photo}-card.webp`);
  const designed = Boolean(card.cover || card.plate);
  /* Supplement A1 (Wellcome rule): the format chip — the card's
     door — prints BEFORE the title, so a shelf identifies itself
     while scanning. Latin small-caps styling on EN only: the §8
     RTL bans (no uppercase) hold on FA/PS surfaces. The chip rides
     the wt-data register (12.5px), NOT wt-micro: at 11px it added
     a fifth type size to door openers and broke the ≤4-sizes
     opener census (probe-redress-2, motion-final fix 2026-11-29);
     chip and data line now share the one quiet-label size and are
     told apart by colour, case and position. */
  const chipDoor = DOORS.find((d) => d.id === card.door);
  const chip = doorName ?? (chipDoor ? L(chipDoor.name, lang) : '');
  return (
    <WLink
      to={{ name: 'worldStory', door: card.door, slug: card.slug }}
      className="w-card-fx w-zoom group flex h-full w-full min-w-0 flex-col text-start"
    >
      <span
        className={`relative block w-full min-w-0 overflow-hidden rounded-lg [&>span]:h-full ${
          large ? 'aspect-[16/10]' : ''
        }`}
      >
        {card.cover ? (
          <CoverPlate card={card} large={large} />
        ) : card.plate ? (
          <StoryPlate plate={card.plate} large={large} />
        ) : (
          <WImg
            src={src}
            srcSet={large ? heroSrcSet(card.photo, fact) : undefined}
            sizes={large ? '(max-width: 1024px) 100vw, 1152px' : undefined}
            alt={fact ? L(fact.title, lang) : L(card.title, lang)}
            imgStyle={{ objectPosition: focalPosition(card.photo) }}
            className="block h-full w-full"
            imgClassName={`w-full object-cover ${large ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}
          />
        )}
      </span>
      {/* min-w-0 chain (bug fix 2026-11-28, owner screenshot 15:00):
          without it a card whose photo's natural width exceeds the
          grid column (the Herat Great Mosque card, a 499px image in a
          358px column) forces the column — and the whole document —
          wide, and the page sits sideways on the phone. The card,
          its image frame and its text column all shrink-wrap now. */}
      <span className="flex min-w-0 flex-1 flex-col pt-4">
        {chip ? (
          <span
            className={`wt-data mb-1.5 block min-h-[1lh] truncate text-[var(--w-lapis)] ${
              lang === 'en' ? 'uppercase tracking-[0.08em]' : ''
            }`}
          >
            {chip}
          </span>
        ) : null}
        {/* A9 (owner corrections 2026-11-28): dir="auto" isolates
            the title bidi-wise — a title whose script runs against
            the UI direction (a Latin book/film/story title inside
            an RTL card) keeps its trailing punctuation on its own
            side. Applied to card titles across the world. */}
        <span
          dir="auto"
          className={`line-clamp-2 min-h-[2lh] font-display text-[var(--w-ink)] ${large ? 'wt-h3' : 'wt-card'}`}
        >
          {L(card.title, lang)}
        </span>
        {large ? (
          <span className="wt-lead mt-2 line-clamp-2 min-h-[2lh] text-[var(--w-body)]">
            {L(card.hook, lang)}
          </span>
        ) : null}
        <span className="wt-data mt-3 block min-h-[1lh] truncate text-[var(--w-data)]">
          {/* The door moved to the A1 chip above the title; the
              data line keeps place · era · minutes · UNESCO. */}
          {storyDataLine(card, lang, t)}
        </span>
        {!designed ? (
          <CreditLine credit={card.photoCredit} className="mt-1 min-h-[1lh] truncate" />
        ) : (
          <span aria-hidden className="wt-photo-credit mt-1 block min-h-[1lh]" />
        )}
      </span>
    </WLink>
  );
}

/** The Photo Tile (RE-DRESS BUILD 3; redress-standard §7) — the ONE
 *  photo-grid anatomy, shared by the gallery and the province photo
 *  shelf so the two can never drift apart: a 4:3 tile (radius 8,
 *  nothing on the photograph — ruling C4) and beneath it the label
 *  in ONE fixed shape — the title clamped to two lines with the
 *  two-line height RESERVED, then ONE data line (its slot reserved
 *  even when a photograph carries no datum), then the credit, FULL
 *  and never truncated (honesty law), its slot reserved at the
 *  height the corpus needs (3 lines at the phone column — measured
 *  on all 519 credits × 3 languages, Build 3 report). Every label
 *  in a grid therefore has the same total height. The crop follows
 *  the photo's focal point (the §7 census in the data); a `whole`
 *  photograph prints CONTAIN on the surface tint — the tile never
 *  varies, the photograph is never severed. */
/** What a PhotoTile renders from — the full gallery item on the
 *  Gallery page, or its generated tile facts (photoFacts) on the
 *  shelves; the tile reads only these fields either way. */
export type PhotoTileItem = Pick<GalleryItem, 'slug' | 'title' | 'credit' | 'focal' | 'whole'>;

export function PhotoTile({ item, dataLine }: { item: PhotoTileItem; dataLine?: string | null }) {
  const { lang } = useLang();
  return (
    <>
      <span className="relative block aspect-[4/3] w-full overflow-hidden rounded-lg bg-[var(--w-plate)]">
        <WImg
          src={worldMedia(`gallery/${item.slug}-card.webp`)}
          alt={L(item.title, lang)}
          imgStyle={item.whole ? undefined : { objectPosition: focalPosition(item.slug) }}
          className="block h-full w-full"
          imgClassName={`h-full w-full ${item.whole ? 'object-contain' : 'object-cover'}`}
        />
      </span>
      <span className="block pt-2">
        <span dir="auto" className="wt-small line-clamp-2 min-h-[2lh] text-[var(--w-ink)]" style={{ fontWeight: 600 }}>
          {L(item.title, lang)}
        </span>
        <span className="wt-data mt-1 block min-h-[1lh] truncate text-[var(--w-data)]">{dataLine ?? ''}</span>
        <CreditLine credit={item.credit} className="mt-1 min-h-[3lh]" />
      </span>
    </>
  );
}

/** The shelf-row variant (REDESIGN BUILD 2; standard §5.2): the same
 *  story at list density — a 96×72 plate at the inline-start, title
 *  and data line beside it, a hairline under. No hook: deeper shelves
 *  are for finding, not for reading. Used by door pages below their
 *  first shelf. */
export function StoryRow({ card, doorName }: { card: StoryCardData; doorName?: string }) {
  const { lang, t } = useLang();
  const fact = CARD_PHOTO_FACTS[card.photo];
  return (
    <WLink
      to={{ name: 'worldStory', door: card.door, slug: card.slug }}
      className="flex items-center gap-4 border-b border-[var(--wc-hairline)] py-4 text-start"
    >
      <span className="relative block h-[72px] w-24 shrink-0 overflow-hidden rounded-lg [&>span]:h-full">
        {card.cover ? (
          <CoverPlate card={card} />
        ) : card.plate ? (
          <StoryPlate plate={card.plate} />
        ) : (
          <WImg
            src={worldMedia(`gallery/${card.photo}-card.webp`)}
            alt={fact ? L(fact.title, lang) : L(card.title, lang)}
            imgStyle={{ objectPosition: focalPosition(card.photo) }}
            className="block h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span dir="auto" className="wt-card line-clamp-2 font-display text-[var(--w-ink)]">{L(card.title, lang)}</span>
        <span className="wt-data mt-1 block text-[var(--w-data)]">
          {storyDataLine(card, lang, t, doorName)}
        </span>
      </span>
    </WLink>
  );
}

/** The credits block — the story's photo/media credit lines and
 *  recording rights. RE-DRESS BUILD 2 (§2): the rules are gone —
 *  the block is separated by the space its caller gives it.
 *  STORY SOURCES build (audit G11/L07): the source list no longer
 *  rides inside this block under a joint heading with a count
 *  line — it prints in its own Sources block below (SourcesBlock),
 *  and this heading is credits alone. */
export function CreditsBlock({ body }: { body: StoryBody }) {
  const { t } = useLang();
  return (
    <section aria-label={t('world.creditsTitle')}>
      <h2 className="wt-h3 font-display text-[var(--w-ink)]">{t('world.creditsTitle')}</h2>
      <ul className="wt-small mt-4 space-y-1.5 text-[var(--w-body)]">
        {body.credits.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
        {body.audio?.map((track) => (
          <li key={track.slug}>
            {track.title.en} — {track.rights}
          </li>
        ))}
        {body.video ? <li>{body.video.rights}</li> : null}
      </ul>
    </section>
  );
}

/** The Sources block (STORY SOURCES build, audit G11/L07): the
 *  story's recorded source list, printed EXACTLY as recorded in
 *  its data — the publisher/work name, linked when the record
 *  holds a URL, plain when it does not. The record is the list its
 *  builders took from the harvest banks (library-research/) when
 *  the story was built; scripts/story-sources.mjs extracts it into
 *  storySources.generated.ts and probe-sources gates this block
 *  against that registry. Quiet by design — the footnote register
 *  of the photo-credit line: the page's evidence, not its
 *  furniture. No count line (LAW ZERO). A story with no recorded
 *  sources renders nothing at all — an absent block is honest;
 *  the skeleton law (a story with empty sources does not ship)
 *  is enforced by the generator's structural gate. */
export function SourcesBlock({ body }: { body: StoryBody }) {
  const { t } = useLang();
  if (!body.sources || body.sources.length === 0) return null;
  return (
    <section aria-label={t('world.sourcesTitle')}>
      <h2 className="wt-credit font-semibold text-[var(--w-body)]">{t('world.sourcesTitle')}</h2>
      <ul className="mt-2 space-y-1">
        {body.sources.map((s) => (
          <li key={`${s.label}|${s.url ?? ''}`} className="wt-photo-credit">
            {s.url ? (
              <a
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-baseline gap-1 underline-offset-2 hover:underline"
              >
                {s.label}
                <ExternalLink className="h-[10px] w-[10px] shrink-0 translate-y-[1px] rtl:-scale-x-100" aria-hidden />
              </a>
            ) : (
              s.label
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Travel-there (architecture §5.1): the bridge back to booking.
 *  Nearest-city honesty: a story whose place has no RAAH city names
 *  the nearest served city as exactly that — never a fake route. */
export function TravelThereCard({ card }: { card: StoryCardData }) {
  const { lang, t } = useLang();
  if (!card.travel) return null;
  const city = cityBySlug(card.travel.citySlug);
  if (!city) return null;
  const kabul = cityBySlug('kabul');
  const herat = cityBySlug('herat');
  const origin = city.id === kabul?.id ? herat : kabul;
  if (!origin) return null;
  const cityName = cityDisplayName(city, lang);
  return (
    <section className="flex flex-wrap items-center gap-x-4 gap-y-3 py-2">
      <img src="/logo-mark.webp" alt="" className="h-10 w-10 shrink-0" aria-hidden />
      <div className="min-w-0 flex-1 basis-48">
        <h2 className="wt-h3 font-display text-[var(--w-ink)]">{t('world.travelTitle')}</h2>
        {card.travel.nearest ? (
          <p className="wt-small mt-1 text-[var(--w-body)]">{t('world.travelNearest', { city: cityName })}</p>
        ) : null}
      </div>
      <button
        onClick={() =>
          navigate({ name: 'search', fromCityId: origin.id, toCityId: city.id, date: todayLocal() })
        }
        className="wt-data inline-flex min-h-[44px] shrink-0 items-center gap-1.5 text-[var(--w-lapis)] hover:underline"
      >
        {t('world.travelBuses', { city: cityName })}
        {routeArrow(lang) === '→' ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
      </button>
    </section>
  );
}

const fmtDur = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/** A designed plate for a story whose photograph may not be hosted:
 *  the girih ground, one quiet icon, no borrowed image. Used by the
 *  World's Eyes stories (© press photographs) and Ahmad Zahir. */
export function StoryPlate({ plate, large = false }: { plate: NonNullable<StoryCardData['plate']>; large?: boolean }) {
  const Icon = plate === 'eye' ? Eye : plate === 'news' ? Newspaper : plate === 'none' ? EyeOff : Disc3;
  return (
    <span
      aria-hidden
      className={`relative flex w-full items-center justify-center overflow-hidden bg-[var(--bg-primary)] ${large ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}
    >
      <GirihPattern variant="field" className="absolute inset-0 h-full w-full opacity-40" />
      <span className="relative flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <Icon className="h-7 w-7 text-[var(--accent)]" />
      </span>
    </span>
  );
}

/** The magazine-cover plate (World's Eyes pair): a cover designed by
 *  us, in the world's own night-and-lapis language — a double-rule
 *  frame, the magazine's name as masthead (a proper noun, Latin in
 *  every language), the issue's date as a cover date line, the
 *  story's title as the main cover line, one teaser line. It evokes
 *  holding the cover; it copies neither the magazines' trade dress
 *  (no yellow border, no red border) nor their photographs, which
 *  are never hosted. Decorative by design — the story's title and
 *  hook are printed in full right below it — so it is aria-hidden,
 *  exactly like the plate it replaces. */
export function CoverPlate({ card, large = false }: { card: StoryCardData; large?: boolean }) {
  const { lang } = useLang();
  const cover = card.cover;
  if (!cover) return null;
  return (
    <span
      aria-hidden
      className={`relative flex w-full overflow-hidden bg-[var(--bg-primary)] ${large ? 'aspect-[4/3] sm:aspect-[16/9]' : 'aspect-[4/3]'}`}
    >
      <GirihPattern variant="field" className="absolute inset-0 h-full w-full opacity-30" />
      {/* The double-rule cover frame: an outer lapis rule and a
          quieter inner one, inset so the rounded crop never bites.
          Colours are inline color-mix — Tailwind cannot put an alpha
          slash on a var() colour, and an unbuilt class silently falls
          back to the default border grey. */}
      <span
        className="pointer-events-none absolute inset-2 rounded-md border"
        style={{ borderColor: 'color-mix(in srgb, var(--accent) 55%, transparent)' }}
      />
      <span
        className="pointer-events-none absolute inset-[13px] rounded-md border"
        style={{ borderColor: 'color-mix(in srgb, var(--accent) 25%, transparent)' }}
      />
      <span
        className={`relative flex w-full flex-col items-center justify-between text-center ${
          large ? 'px-7 py-3.5 sm:px-12 sm:py-7' : 'px-6 py-4'
        }`}
      >
        {/* Masthead + cover date line */}
        <span className="flex shrink-0 flex-col items-center">
          <span
            dir="ltr"
            className={`font-display font-extrabold leading-none text-[var(--text-primary)] ${
              large ? 'text-2xl sm:text-4xl' : 'text-xl'
            }`}
          >
            {cover.masthead}
          </span>
          <span className={`wt-data relative mt-1.5 flex items-center gap-2.5 text-[var(--accent)]`}>
            {/* Clean ground for the date line: a tile star of the field
                pattern lands centred behind this row and its outline
                crosses the glyphs and the flanking hairlines, so the row
                carries the shared plate scrim (detail C7 — .world-scrim
                in index.css) and the hairlines run uninterrupted. */}
            <span className="world-scrim pointer-events-none absolute -inset-x-7 -inset-y-2.5" />
            <span className="relative h-px w-7 sm:w-9" style={{ backgroundColor: 'color-mix(in srgb, var(--accent) 45%, transparent)' }} />
            <span className="relative">{L(cover.date, lang)}</span>
            <span className="relative h-px w-7 sm:w-9" style={{ backgroundColor: 'color-mix(in srgb, var(--accent) 45%, transparent)' }} />
          </span>
        </span>
        {/* The main cover line: the story's own title, under the star.
            It carries the same shared scrim (C7) — a future plate
            inherits clean ground behind its text by construction. */}
        <span className="relative flex shrink-0 flex-col items-center px-1">
          <span className="world-scrim pointer-events-none absolute -inset-x-6 -inset-y-3" />
          <GirihStar size={large ? 22 : 20} className="relative text-[var(--accent)] opacity-80" />
          <span
            className={`relative mt-1.5 font-display font-extrabold leading-snug text-[var(--text-primary)] ${
              large ? 'text-lg sm:text-3xl' : 'text-base'
            }`}
          >
            {L(card.title, lang)}
          </span>
        </span>
        {/* One teaser cover line (the large plate only — the card
            body below a small plate already carries the hook). Its
            box is guaranteed two full line-heights (detail T4): the
            flex column may never squeeze it into a sliver again. */}
        {large ? (
          <span className="wt-small line-clamp-2 min-h-[52px] max-w-md shrink-0 text-[var(--text-secondary)]">
            {L(cover.line, lang)}
          </span>
        ) : (
          <span className="h-px w-10 shrink-0" style={{ backgroundColor: 'color-mix(in srgb, var(--accent) 40%, transparent)' }} />
        )}
      </span>
    </span>
  );
}

/** A listen card on the world's ONE shared audio engine (wave 2):
 *  custom controls only — play/pause, a seek bar wired to
 *  currentTime, current/total time — and a clear playing state.
 *  Starting this track stops any other, by construction. The
 *  trilingual text twin stays beside the player (media law, §4). */
export function AudioBlock({ track, framed = true }: { track: AudioTrack; framed?: boolean }) {
  const { lang, t } = useLang();
  const engine = useAudioEngine();
  const active = engine.slug === track.slug;
  const total = active && engine.duration > 0 ? engine.duration : track.duration;
  const current = active ? engine.current : 0;
  const frac = total > 0 ? Math.min(current / total, 1) : 0;
  return (
    <div
      className={
        framed
          ? `border-b py-4 w-fx ${
              active ? 'border-[var(--w-lapis)]' : 'border-[var(--w-rule)]'
            }`
          : ''
      }
    >
      {/* §5.10 anatomy: play disc 44px, title, data line
          (performer · duration) — a ruled row, not a box. */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => audioEngine.toggle(track)}
          aria-label={`${active && engine.playing ? t('world.pause') : t('world.play')}: ${L(track.title, lang)}`}
          aria-pressed={active && engine.playing}
          className="w-press flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--w-lapis-fill)] text-white"
        >
          {active && engine.playing ? (
            <Pause className="h-5 w-5 fill-current" aria-hidden />
          ) : (
            <Play className="h-5 w-5 fill-current" aria-hidden />
          )}
        </button>
        <div className="min-w-0 flex-1">
          <h3 dir="auto" className="wt-card font-display text-[var(--w-ink)]">{L(track.title, lang)}</h3>
          <p className="wt-data mt-0.5 text-[var(--w-data)]">
            {L(track.performer, lang)} · <Ltr>{fmtDur(track.duration)}</Ltr>
          </p>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-4 ps-14" dir="ltr">
        <input
          type="range"
          min={0}
          max={1000}
          value={Math.round(frac * 1000)}
          onChange={(e) => {
            if (!active) audioEngine.play(track);
            audioEngine.seekFraction(Number(e.target.value) / 1000);
          }}
          aria-label={`${t('world.seek')}: ${L(track.title, lang)}`}
          className="h-1.5 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-[var(--border-subtle)] accent-[var(--accent-strong)]"
        />
        <span className="wt-data shrink-0 tabular-nums text-[var(--w-data)]">
          <Ltr>{fmtDur(current)}</Ltr> / <Ltr>{fmtDur(total)}</Ltr>
        </span>
      </div>
      <p className="wt-small mt-3 text-[var(--w-body)]">{L(track.twin, lang)}</p>
    </div>
  );
}

/** The video facade: a poster and a play button until the reader
 *  chooses the film — no bytes move before the click (media law). */
/** The calm dead-player replacement (video-fix, 2026-11-26): when a
 * film cannot load, the visitor gets one plain sentence in their own
 * language and a way back — never the browser's bare broken glyph. */
export function FilmErrorPanel({ onRetry }: { onRetry: () => void }) {
  const { t } = useLang();
  return (
    <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-lg bg-black px-6 text-center">
      <Clapperboard className="h-8 w-8 text-white/50" aria-hidden />
      <p className="text-sm font-medium text-white/85">{t('world.filmLoadError')}</p>
      <button
        onClick={onRetry}
        className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-sm font-semibold text-white w-fx hover:bg-white/10"
      >
        <RefreshCw className="h-4 w-4" aria-hidden />
        {t('world.filmRetry')}
      </button>
    </div>
  );
}

export function VideoFacade({ video }: { video: NonNullable<StoryBody['video']> }) {
  const { lang, t } = useLang();
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  useOneEngineVideo(videoRef, attempt);
  return (
    <figure>
      {playing ? (
        failed ? (
          <FilmErrorPanel
            onRetry={() => {
              setFailed(false);
              setAttempt((a) => a + 1);
            }}
          />
        ) : (
          <video
            key={attempt}
            ref={videoRef}
            controls
            autoPlay
            src={video.src}
            poster={video.poster}
            onError={() => setFailed(true)}
            className="aspect-video w-full rounded-lg bg-black object-cover"
          />
        )
      ) : (
        <button
          onClick={() => setPlaying(true)}
          aria-label={t('world.watchFilm')}
          className="group relative block w-full overflow-hidden rounded-lg"
        >
          <img src={video.poster} alt={L(video.caption, lang)} className="aspect-video w-full object-cover" loading="lazy" />
          <span className="absolute inset-0 flex items-center justify-center bg-black/25 w-fx group-hover:bg-black/35">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-black shadow-[var(--w-shadow)] transition-transform duration-[200ms] [transition-timing-function:var(--ease-lux)] group-hover:scale-105">
              <Play className="h-7 w-7 fill-current" aria-hidden />
            </span>
          </span>
        </button>
      )}
      {/* C4 CLOSED (REDESIGN BUILD 5): the duration chip that sat ON
          the poster is gone — the duration is a datum in the label
          beneath, between the caption and the credit. The centred
          play disc + scrim stay: a functional affordance (§5.10),
          carrying no data. */}
      <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <span className="wt-small text-[var(--w-body)]">{L(video.caption, lang)}</span>
        <span className="wt-data text-[var(--w-data)]">
          <Ltr>{fmtDur(video.duration)}</Ltr>
        </span>
        <CreditLine credit={video.credit} />
      </figcaption>
      <p className="wt-small mt-2 text-[var(--w-body)]">{L(video.twin, lang)}</p>
    </figure>
  );
}

export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="wt-h2 font-display text-[var(--w-ink)]">{children}</h2>
  );
}
