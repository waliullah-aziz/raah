import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import {
  ensureBodyIndex,
  searchWorld,
  searchWorldTokens,
  suggestDidYouMean,
  andTokens,
  fuzzyTarget,
  normalizeSearchText,
  SEARCH_LIMIT_PER_TYPE,
  type SearchEntry,
  type SearchEntryType,
} from '@/lib/world/searchIndex';
import { captureGap } from '@/lib/world/gapLog';
import { L, WLink } from './bits';
import { storyCard, storyOfTheDay } from '@/lib/world/cards';
import { provinceImage } from '@/lib/world/provinces';
import { BOOKS, SHELF } from '@/lib/world/reading';
import { FILMS } from '@/lib/world/films';
import { worldMedia } from '@/lib/world/config';

/**
 * A result's thumbnail (placement pass, W-30): derived from the
 * entry's own id — the photograph itself for photos, the story's
 * photograph for stories, the province's face for provinces, the
 * book's cover / the shelf item's subject banner, the film's
 * poster. RE-DRESS BUILD 4 (§7): kinds with no photograph
 * (records, timeline rows, music, register names) render NO
 * thumbnail at all — the designed girih plate is abolished, and
 * the result is a plain text row; never a stock image, never a
 * fake. Group heads likewise drop their per-kind icons (§5) —
 * the head is data text, the row carries the answer.
 */
function thumbFor(entry: SearchEntry): string | null {
  const key = entry.id.slice(entry.id.indexOf(':') + 1);
  switch (entry.type) {
    case 'photo':
      return worldMedia(`gallery/${key}-card.webp`);
    case 'story': {
      const card = storyCard(key);
      return card && !card.cover && !card.plate ? worldMedia(`gallery/${card.photo}-card.webp`) : null;
    }
    case 'province': {
      const face = provinceImage(key);
      return face ? worldMedia(`gallery/${face}-card.webp`) : null;
    }
    case 'book': {
      const book = BOOKS.find((b) => b.slug === key);
      if (book) return book.cover ? worldMedia(book.cover) : null;
      const shelf = SHELF.find((s) => s.slug === key);
      return shelf ? worldMedia(`gallery/${shelf.banner}-card.webp`) : null;
    }
    case 'film': {
      const film = FILMS.find((f) => f.slug === key);
      return film ? worldMedia(film.parts[0].poster) : null;
    }
    default:
      return null;
  }
}

function ResultThumb({ entry }: { entry: SearchEntry }) {
  const src = thumbFor(entry);
  if (!src) return null;
  return <img src={src} alt="" loading="lazy" className="h-12 w-12 shrink-0 rounded-lg object-cover" />;
}

/**
 * Match-term highlight (finder brief run 42, fix 4; built run
 * 48): token-level marking ONLY. A printed token is marked when
 * its folded form equals a query AND-token or that token's fuzzy
 * target (fuzzyTarget reads the row's own token as the field, so
 * the mark is always a match this row really holds). Substring
 * spans across the fold boundary (ZWNJ stripped, yeh folded,
 * digits folded) cannot be mapped back to printed offsets
 * without an index map, and a wrong span is worse than no span —
 * so this stays token-level. The mark is the .w-mark class
 * (lapis fill at low alpha, ink text) in index.css.
 */
function HighlightedText({ text, tokens }: { text: string; tokens: string[] }) {
  if (tokens.length === 0) return <>{text}</>;
  const parts = text.split(/([\p{L}\p{N}]+)/u);
  return (
    <>
      {parts.map((part, i) => {
        if (!/[\p{L}\p{N}]/u.test(part)) return <span key={i}>{part}</span>;
        const folded = normalizeSearchText(part);
        const hit = tokens.includes(folded) || tokens.some((qt) => fuzzyTarget(qt, [folded]) === folded);
        return hit ? (
          <mark key={i} className="w-mark">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        );
      })}
    </>
  );
}

// The finder's own recents (finder brief run 42, fix 5; built
// run 48): the visitor's followed searches, kept on this device
// only — same name-keyed pattern as the booking home recents
// (HomePage.tsx), a separate key because a library search is not
// a road search. A recent is recorded only when a search is RUN
// and the visitor OPENS a result (a typed-and-abandoned query is
// not a recent — the booking home pattern records searches, the
// finder records followed searches). Never synced, never sent.
const WORLD_RECENT_KEY = 'raah-world-recent-searches';
const WORLD_RECENT_MAX = 5;
function loadWorldRecents(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(WORLD_RECENT_KEY) ?? '[]');
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((q): q is string => typeof q === 'string').slice(0, WORLD_RECENT_MAX);
  } catch {
    return [];
  }
}
function saveWorldRecent(query: string): string[] {
  try {
    const rest = loadWorldRecents().filter((q) => q !== query);
    const next = [query, ...rest].slice(0, WORLD_RECENT_MAX);
    localStorage.setItem(WORLD_RECENT_KEY, JSON.stringify(next));
    return next;
  } catch {
    /* storage unavailable (private mode) — recents are a
       convenience, never a blocker */
    return loadWorldRecents();
  }
}
function clearWorldRecents() {
  try {
    localStorage.removeItem(WORLD_RECENT_KEY);
  } catch {
    /* storage unavailable — nothing to clear */
  }
}

/**
 * The world search (owner, 2026-11-25 evening): he hunted ten
 * minutes for one thing; a new visitor gives a site ten seconds.
 * One field that searches everything — stories, photographs,
 * records, timeline, books, recordings — in all three languages at
 * once, standing on the shared index in lib/world/searchIndex.ts
 * (the same index the AI helper will remember the world by).
 * Placed in the home hero — the first screen a visitor lands on —
 * and in the header's search overlay, which opens it from any page
 * however deep the reader has scrolled (finder fix, 2026-11-25
 * evening, the owner's placement order). Mounting it also warms
 * the index's body layer once, so body-text hits join the results
 * as soon as the layer lands.
 *
 * FINDER BUILD (hourly run 48, brief run 42): did-you-mean on
 * zero results, per-type show-more past the cap of 6, APG 1.2
 * combobox keyboard navigation, match-term highlighting, and the
 * empty-query start shelf (recents + Story of the Day).
 */
export function WorldSearch({
  autoFocus = false,
  onNavigate,
  initialQuery = '',
  variant = 'box',
}: {
  autoFocus?: boolean;
  /** Called when a result (or the browse-map door) is chosen —
   *  the header overlay uses it to close itself. */
  onNavigate?: () => void;
  /** A prefilled query (organization build: a province page's search
   *  door opens the finder already holding the province's name). */
  initialQuery?: string;
  /** 'box' (default) is the finder's sheet dress in the header
   *  overlay. 'line' (REDESIGN BUILD 1, standard §6.1) is the home
   *  cover's search LINE: a full-width ruled row — magnifier,
   *  placeholder, a lapis underline on focus — a line in the atlas,
   *  not a box in a box. Same behaviour, two dresses. */
  variant?: 'box' | 'line';
} = {}) {
  const line = variant === 'line';
  const { lang, t, plural } = useLang();
  const [query, setQuery] = useState(initialQuery);
  const [dismissed, setDismissed] = useState(false);
  const [bodyTick, setBodyTick] = useState(0);
  const [bodyReady, setBodyReady] = useState(false);
  const [focused, setFocused] = useState(false);
  const [expandedTypes, setExpandedTypes] = useState<ReadonlySet<SearchEntryType>>(new Set<SearchEntryType>());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [liveCount, setLiveCount] = useState<number | null>(null);
  const [recents, setRecents] = useState<string[]>(loadWorldRecents);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const listboxId = useId();

  // Warm the body layer once; when it lands, re-run the current
  // query so body-rank hits appear without another keystroke.
  useEffect(() => {
    let live = true;
    void ensureBodyIndex().then(() => {
      if (live) {
        setBodyTick((n) => n + 1);
        setBodyReady(true);
      }
    });
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const trimmed = query.trim();
  // The suggestion pass scans the whole vocabulary (tens of ms
  // even warm) — it runs only once the query has RESTED 400 ms,
  // never on every keystroke while the visitor is still typing
  // toward a zero result. (This effect must sit below `trimmed`:
  // its dependency array is read during render.)
  const [settledQuery, setSettledQuery] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => setSettledQuery(trimmed), 400);
    return () => clearTimeout(timer);
  }, [trimmed]);
  // The full ranked list, uncapped: the ranking is computed once
  // and the per-type cap of 6 is a DISPLAY slice below, so
  // show-more lifts the slice instead of re-ranking (council,
  // run 48 — Gemini + Nemotron agree: re-running the pipeline
  // on a cheap phone risks dropped frames; the slice is O(1)).
  const groups = useMemo(
    () => (trimmed ? searchWorld(trimmed, Number.POSITIVE_INFINITY) : []),
    // bodyTick: results re-derive when the body layer lands.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [trimmed, bodyTick],
  );
  const showResults = trimmed.length > 0 && !dismissed;
  const hasResults = groups.length > 0;

  /* Supplement A2 (Smithsonian facet rule): facets ride the
     results' REAL metadata — the entry types actually present,
     plus "with photos" (an entry either carries a photograph or
     it does not; thumbFor is the ground truth). No facet is ever
     offered for a set it would empty by construction. */
  const [facet, setFacet] = useState<SearchEntryType | 'all'>('all');
  const [photosOnly, setPhotosOnly] = useState(false);
  const facetActive = facet !== 'all' || photosOnly;

  /* BIG CHANGE WAVE B9 (2026-11-28): as the reader types, the
     THREE top suggestions stand inline first — one glance, one
     tap — and the full grouped sheet follows beneath with those
     three lifted out (never duplicated, never lost). The
     zero-result (missing-shelf) behaviour below is unchanged. */
  const topSuggestions = useMemo(() => groups.flatMap((g) => g.entries).slice(0, 3), [groups]);
  const topIds = useMemo(() => new Set(topSuggestions.map((e) => e.id)), [topSuggestions]);

  /* FINDER fix 2 (run 48): the grouped sheet below the top-3,
     sliced to the cap's shape — 6 per type INCLUDING the lifted
     rows, so the sheet shows the rest up to the cap — with a
     "Show all <group>" row when the type's full ranked list was
     cut. Expanding lifts the slice to the full list; the ranking
     is never re-run. LAW ZERO binds: the row carries NO number.
     Facets keep working: expanding inside a faceted view expands
     that type only; the photos-only toggle still filters the
     expanded list (the cut is measured after the photo filter).
     NOTE (pre-existing, kept): in a faceted view the top-3 are
     neither in the inline list nor the sheet — the lift-out
     predates this build and the brief keeps B9 as-is. */
  const shownGroups = useMemo(() => {
    let gs = facet === 'all' ? groups : groups.filter((g) => g.type === facet);
    if (photosOnly) {
      gs = gs
        .map((g) => ({ ...g, entries: g.entries.filter((e) => thumbFor(e) != null) }))
        .filter((g) => g.entries.length > 0);
    }
    return gs
      .map((g) => {
        const rest = g.entries.filter((e) => !topIds.has(e.id));
        const lifted = g.entries.length - rest.length;
        const defaultLimit = Math.max(0, SEARCH_LIMIT_PER_TYPE - lifted);
        const expanded = expandedTypes.has(g.type);
        return {
          type: g.type,
          shown: expanded ? rest : rest.slice(0, defaultLimit),
          wasCut: rest.length > defaultLimit,
          expanded,
        };
      })
      .filter((g) => g.shown.length > 0);
  }, [groups, topIds, facet, photosOnly, expandedTypes]);

  // The missing shelf's felt half (expansion rule 3, 2026-11-26):
  // when the whole-phrase search holds nothing, the word-by-word
  // pass offers the nearest things the library DOES hold, so the
  // empty state is a doorway, not a wall.
  const nearest = useMemo(
    () =>
      trimmed && !hasResults
        ? searchWorldTokens(trimmed)
            .flatMap((g) => g.entries)
            .slice(0, 4)
        : [],
    // bodyTick: the loose pass reads the same body layer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [trimmed, hasResults, bodyTick],
  );

  // FINDER fix 1 (run 48): did-you-mean — the suggestion is
  // the best entry the corrected query would find; the
  // visitor's query always stands until they tap. It reads the
  // SETTLED query (see above), so the vocabulary scan never
  // runs mid-keystroke. WHEN it shows is the entry gate below,
  // not a zero-results gate: "Bamayn" returns eleven results
  // and none of them is the Bamiyan story, so the suggestion
  // must be able to appear beside results (see the engine
  // comment — the brief's §5 "zero groups only" wording is
  // corrected here by its own §7b case).
  const suggestion = useMemo(
    () => (trimmed && trimmed === settledQuery ? suggestDidYouMean(trimmed) : null),
    // bodyTick: the suggestion's verification run reads the body layer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [trimmed, settledQuery, bodyTick],
  );

  // The suggestion shows when its entry is NOT among the
  // returned results — zero results, or a missing topic beside
  // other results. When the topic IS already a result
  // ("Heratt" → the Herat story is among its results), no line
  // appears. The check reads the FULL ranked list, not the
  // visible slice: an entry below the cap is still a result,
  // reachable through Show all.
  const suggestionVisible = useMemo(
    () =>
      suggestion !== null &&
      !groups.flatMap((g) => g.entries).some((e) => e.id === suggestion.entry.id),
    [suggestion, groups],
  );

  const renderSuggestionLine = (className: string) =>
    suggestion !== null && suggestionVisible ? (
      <button
        type="button"
        data-did-you-mean
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => {
          setQuery(L(suggestion.entry.title, lang));
          setDismissed(false);
          setActiveId(null);
          inputRef.current?.focus();
        }}
        className={className}
      >
        {t('world.searchDidYouMean', { suggestion: L(suggestion.entry.title, lang) })}
      </button>
    ) : null;

  // FINDER fix 4 (run 48): the query's content words, folded —
  // the rows mark a printed token when its folded form equals
  // one of these or that token's fuzzy target.
  const qTokens = useMemo(() => (trimmed ? andTokens(normalizeSearchText(trimmed)) : []), [trimmed]);

  // FINDER fix 3 (run 48): the VISIBLE order for arrow movement
  // — top-3 first, then the grouped rows in display order,
  // skipping rows hidden by an active facet. Show-more rows,
  // facet buttons and the zero-state are never options.
  const visibleOptions = useMemo(() => {
    if (!hasResults) return [];
    const opts = facetActive ? [] : [...topSuggestions];
    for (const g of shownGroups) opts.push(...g.shown);
    return opts;
  }, [hasResults, facetActive, topSuggestions, shownGroups]);

  // A new query collapses every expansion and clears the active
  // option — a stale descendant pointing at a filtered-out row
  // is the APG pitfall.
  useEffect(() => {
    setExpandedTypes(new Set<SearchEntryType>());
    setActiveId(null);
  }, [trimmed]);

  // …and the active option is cleared whenever the visible list
  // no longer holds it (facet change, photo filter, new body
  // layer) — same pitfall, same guard.
  useEffect(() => {
    if (activeId !== null && !visibleOptions.some((o) => o.id === activeId)) setActiveId(null);
  }, [visibleOptions, activeId]);

  // The active option scrolls into view on every move (APG:
  // browsers do not manage visibility of aria-activedescendant
  // targets).
  useEffect(() => {
    if (activeId === null) return;
    document.getElementById(`ws-opt-${activeId}`)?.scrollIntoView({ block: 'nearest' });
  }, [activeId]);

  // The live region (finder fix 3, run 48): a visually-hidden
  // aria-live="polite" node announcing STATE changes only — the
  // result count, 300 ms after the set settles, so fast typing
  // coalesces into one announcement. It NEVER announces the
  // active option on arrow moves: TalkBack already announces
  // aria-activedescendant changes, and a live region carrying
  // the same text races it into a stutter/double-read on cheap
  // Android (council, run 48 — both seats agree; the APG
  // combobox relies on activedescendant for movement). LAW ZERO
  // governs printed text, not AT announcements.
  const totalResults = groups.reduce((n, g) => n + g.entries.length, 0);
  useEffect(() => {
    if (!showResults || !hasResults) {
      setLiveCount(null);
      return;
    }
    const timer = setTimeout(() => setLiveCount(totalResults), 300);
    return () => clearTimeout(timer);
  }, [showResults, hasResults, totalResults]);

  // …and its collected half: once the search has SETTLED — the
  // body layer has landed and the query has rested a breath — a
  // still-empty result is a genuine gap, and the gap is noted to
  // the shelf (gapLog dedupes per session, so re-renders and the
  // second finder instance never double-count it).
  useEffect(() => {
    if (!showResults || hasResults || !bodyReady || trimmed.length < 2) return;
    const timer = setTimeout(() => captureGap('world_search_missing', trimmed, lang), 900);
    return () => clearTimeout(timer);
  }, [showResults, hasResults, bodyReady, trimmed, lang]);

  const groupLabel = (type: SearchEntryType): string => {
    switch (type) {
      case 'story':
        return t('world.shelfStories');
      case 'photo':
        return t('world.galleryTitle');
      case 'record':
        return t('world.searchRecords');
      case 'timeline':
        return t('world.searchTimeline');
      case 'book':
        return t('world.readingTitle');
      case 'music':
        return t('world.musicTitle');
      case 'film':
        return t('world.filmsTitle');
      case 'site':
        return t('world.creditsTitle');
      case 'province':
        return t('world.searchProvinces');
      case 'city':
        return t('nav.cities');
      case 'register':
        return t('world.searchRegister');
      case 'section':
        return t('world.allSections');
    }
  };

  // Opening a result records the followed search (recents are
  // followed searches, never typed-and-abandoned ones) and
  // closes the finder; the header overlay uses onNavigate to
  // close itself.
  const handleResultOpen = () => {
    if (trimmed) setRecents(saveWorldRecent(trimmed));
    setQuery('');
    setActiveId(null);
    onNavigate?.();
  };

  const clear = () => {
    setQuery('');
    setDismissed(false);
    inputRef.current?.focus();
  };

  // FINDER fix 5 (run 48): the start shelf — what the finder
  // shows instead of blank space on an empty query. The 'box'
  // dress lives only inside the open overlay, so its shelf shows
  // whenever the query is empty; the 'line' dress sits in the
  // home hero, so its shelf shows only while the line is focused
  // (the home must not permanently gain a shelf). Recents, then
  // the Story of the Day as a single row — the SAME SOTD the
  // home plate shows (storyOfTheDay), never a second, competing
  // "today" pick; the dedup law stands.
  const sotd = useMemo(() => storyOfTheDay(), []);
  const showShelf = !trimmed && !dismissed && (line ? focused : true);

  const rowClass = (entry: SearchEntry) =>
    `flex gap-3 rounded-xl px-2 py-2.5 w-fx hover:bg-[var(--text-primary)]/5${
      activeId === entry.id ? ' bg-[var(--text-primary)]/5 outline outline-2 outline-[var(--accent)] outline-offset-2' : ''
    }`;

  const renderRow = (entry: SearchEntry) => (
    <>
      <ResultThumb entry={entry} />
      <span className="min-w-0 flex-1">
        <span className="wt-card block text-[var(--w-ink)]">
          <HighlightedText text={L(entry.title, lang)} tokens={qTokens} />
        </span>
        <span className="wt-small mt-0.5 line-clamp-2 text-[var(--w-body)]">
          <HighlightedText text={L(entry.sub, lang)} tokens={qTokens} />
        </span>
      </span>
    </>
  );

  return (
    <div>
      <label
        htmlFor={inputId}
        className={
          line
            ? 'sr-only'
            : 'wt-data text-[var(--w-data)]'
        }
      >
        {t('world.searchLabel')}
      </label>
      <div className={`relative ${line ? '' : 'mt-2'}`}>
        <Search
          className={`pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 ${
            line ? 'start-1 text-[var(--w-data)]' : 'start-4 text-[var(--text-tertiary)]'
          }`}
          aria-hidden
        />
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          inputMode="search"
          autoComplete="off"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setDismissed(false);
            setActiveId(null);
            setFacet('all');
            setPhotosOnly(false);
          }}
          onFocus={() => {
            setFocused(true);
            setDismissed(false);
          }}
          onBlur={() => setFocused(false)}
          onKeyDown={(e) => {
            // FINDER fix 3 (run 48): APG 1.2 combobox keyboard.
            // Focus NEVER leaves the input (the activedescendant
            // model — focus-managed selection is the wrong model
            // here because the visitor must keep typing).
            if (e.key === 'Escape') {
              // First press clears the active option, second
              // dismisses the sheet.
              if (activeId !== null) {
                setActiveId(null);
              } else {
                setDismissed(true);
                setActiveId(null);
              }
              return;
            }
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Home' || e.key === 'End') {
              if (!trimmed || visibleOptions.length === 0) return;
              e.preventDefault();
              // Down opens a dismissed sheet, then moves.
              if (dismissed) setDismissed(false);
              const idx = activeId !== null ? visibleOptions.findIndex((o) => o.id === activeId) : -1;
              let next: number;
              if (e.key === 'ArrowDown') next = idx < 0 ? 0 : (idx + 1) % visibleOptions.length;
              else if (e.key === 'ArrowUp') next = idx < 0 ? visibleOptions.length - 1 : (idx - 1 + visibleOptions.length) % visibleOptions.length;
              else if (e.key === 'Home') next = 0;
              else next = visibleOptions.length - 1;
              setActiveId(visibleOptions[next].id);
              return;
            }
            if (e.key === 'Enter') {
              if (!showResults || visibleOptions.length === 0) return;
              e.preventDefault();
              // The active result, or the first one when none is
              // active (Enter-to-open-first). Clicking the real
              // row navigates exactly as a tap does, including
              // closing the overlay via onNavigate.
              const target =
                activeId !== null
                  ? (visibleOptions.find((o) => o.id === activeId) ?? visibleOptions[0])
                  : visibleOptions[0];
              document.getElementById(`ws-opt-${target.id}`)?.querySelector('a')?.click();
              return;
            }
          }}
          role="combobox"
          aria-expanded={showResults || showShelf}
          aria-controls={hasResults && showResults ? listboxId : undefined}
          aria-autocomplete="list"
          aria-activedescendant={activeId !== null ? `ws-opt-${activeId}` : undefined}
          placeholder={t('world.searchPlaceholder')}
          className={
            line
              ? 'wt-body w-full rounded-none border-0 border-b border-[var(--w-rule-strong)] bg-transparent py-3 pe-10 ps-10 text-[var(--w-ink)] placeholder:text-[var(--w-data)] focus:border-[var(--w-lapis)] focus:shadow-[inset_0_-1px_0_0_var(--w-lapis)] focus:outline-none'
              : 'wt-body w-full rounded-full border border-[var(--w-rule-strong)] bg-[var(--w-plate)] py-3 pe-12 ps-12 text-[var(--w-ink)] placeholder:text-[var(--w-data)] focus:border-[var(--w-lapis)] focus:outline-none'
          }
        />
        {query ? (
          <button
            type="button"
            onClick={clear}
            aria-label={t('world.searchClear')}
            className={`absolute top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-[var(--text-secondary)] w-fx hover:bg-[var(--text-primary)]/5 hover:text-[var(--text-primary)] ${
              line ? 'end-0' : 'end-2'
            }`}
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        ) : null}
      </div>

      {/* The live region: state changes only (see the effect
          above) — never the active option on arrow moves. */}
      <div aria-live="polite" className="sr-only">
        {liveCount !== null && hasResults ? plural('world.searchResultsCount', liveCount) : ''}
      </div>

      {showShelf ? (
        <div data-finder-shelf className="mt-4" role="region" aria-label={t('world.searchLabel')}>
          {recents.length > 0 ? (
            <section aria-label={t('world.searchRecent')}>
              <h3 className="wt-data text-[var(--w-data)]">{t('world.searchRecent')}</h3>
              <ul className="mt-2 divide-y divide-[var(--w-rule)]">
                {recents.map((q) => (
                  <li key={q}>
                    <button
                      type="button"
                      data-recent-query={q}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        setQuery(q);
                        setDismissed(false);
                        inputRef.current?.focus();
                      }}
                      className="flex w-full gap-3 rounded-xl px-2 py-2.5 text-start w-fx hover:bg-[var(--text-primary)]/5"
                    >
                      <Search className="mt-1 h-4 w-4 shrink-0 text-[var(--w-data)]" aria-hidden />
                      <span className="wt-card block min-w-0 flex-1 truncate text-[var(--w-ink)]">{q}</span>
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  clearWorldRecents();
                  setRecents([]);
                }}
                className="wt-data mt-1 px-2 py-1.5 text-[var(--w-data)] hover:text-[var(--w-ink)]"
              >
                {t('world.searchClearRecent')}
              </button>
            </section>
          ) : null}
          <section aria-label={t('world.storyOfDay')} className={recents.length > 0 ? 'mt-5' : ''}>
            <h3 className="wt-data text-[var(--w-data)]">{t('world.storyOfDay')}</h3>
            <ul className="mt-2 divide-y divide-[var(--w-rule)]">
              <li data-sotd-row>
                <WLink
                  to={{ name: 'worldStory', door: sotd.door, slug: sotd.slug }}
                  onNavigate={handleResultOpen}
                  className="flex gap-3 rounded-xl px-2 py-2.5 w-fx hover:bg-[var(--text-primary)]/5"
                >
                  {!sotd.cover && !sotd.plate ? (
                    <img
                      src={worldMedia(`gallery/${sotd.photo}-card.webp`)}
                      alt=""
                      loading="lazy"
                      className="h-12 w-12 shrink-0 rounded-lg object-cover"
                    />
                  ) : null}
                  <span className="min-w-0 flex-1">
                    <span className="wt-card block text-[var(--w-ink)]">{L(sotd.title, lang)}</span>
                    <span className="wt-small mt-0.5 line-clamp-1 text-[var(--w-body)]">{L(sotd.hook, lang)}</span>
                  </span>
                </WLink>
              </li>
            </ul>
          </section>
        </div>
      ) : null}

      {showResults ? (
        <div className="mt-4" role="region" aria-label={t('world.searchLabel')}>
          {hasResults ? (
            <>
            {renderSuggestionLine('wt-small mb-3 block text-start text-[var(--w-lapis)] hover:underline')}
            {/* A2: the facet row — All, the types present in THIS
                result set, and the photos toggle. */}
            <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
              {(['all', ...groups.map((g) => g.type)] as const).map((type) => {
                const on = facet === type;
                return (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFacet(type)}
                    className={`w-press wt-data shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 ${
                      on
                        ? 'border-transparent bg-[var(--w-lapis-fill)] text-white'
                        : 'border-[var(--w-rule)] bg-[var(--w-plate)] text-[var(--w-body)]'
                    }`}
                  >
                    {type === 'all' ? t('world.facetAll') : groupLabel(type)}
                  </button>
                );
              })}
              <button
                type="button"
                aria-pressed={photosOnly}
                onClick={() => setPhotosOnly((v) => !v)}
                className={`w-press wt-data shrink-0 whitespace-nowrap rounded-full border px-3 py-1.5 ${
                  photosOnly
                    ? 'border-transparent bg-[var(--w-lapis-fill)] text-white'
                    : 'border-[var(--w-rule)] bg-[var(--w-plate)] text-[var(--w-body)]'
                }`}
              >
                {t('world.facetPhotos')}
              </button>
            </div>
            <div role="listbox" id={listboxId} aria-label={t('world.searchLabel')}>
            {/* B9: the inline suggestions — the top three, first.
                Faceted views skip them: the facet IS the filter. */}
            {!facetActive ? (
            <ul data-inline-suggestions role="presentation" className="divide-y divide-[var(--w-rule)]">
              {topSuggestions.map((entry) => (
                <li key={entry.id} id={`ws-opt-${entry.id}`} role="option" aria-selected={activeId === entry.id}>
                  <WLink
                    to={entry.route}
                    onNavigate={handleResultOpen}
                    className={rowClass(entry)}
                  >
                    {renderRow(entry)}
                  </WLink>
                </li>
              ))}
            </ul>
            ) : null}
            {facetActive && shownGroups.length === 0 ? (
              <p className="wt-small py-4 text-[var(--w-body)]">
                {t('world.searchNoResults', { query: trimmed })}
              </p>
            ) : null}
            {shownGroups.map((group) => (
              <section key={group.type} role="group" aria-label={groupLabel(group.type)} className="mt-5 first:mt-0">
                <h3 className="wt-data text-[var(--w-data)]">{groupLabel(group.type)}</h3>
                <ul role="presentation" className="mt-2 divide-y divide-[var(--w-rule)]">
                  {group.shown.map((entry) => (
                    <li key={entry.id} id={`ws-opt-${entry.id}`} role="option" aria-selected={activeId === entry.id}>
                      <WLink
                        to={entry.route}
                        onNavigate={handleResultOpen}
                        className={rowClass(entry)}
                      >
                        {renderRow(entry)}
                      </WLink>
                    </li>
                  ))}
                  {group.wasCut && !group.expanded ? (
                    <li>
                      <button
                        type="button"
                        data-show-more={group.type}
                        onClick={() => setExpandedTypes((prev) => new Set(prev).add(group.type))}
                        className="wt-data block w-full px-2 py-2.5 text-start text-[var(--w-lapis)] hover:underline"
                      >
                        {t('world.searchShowAll', { group: groupLabel(group.type) })}
                      </button>
                    </li>
                  ) : null}
                </ul>
              </section>
            ))}
            </div>
            </>
          ) : (
            <div className="py-4">
              <p className="wt-small text-[var(--w-body)]">
                {t('world.searchNoResults', { query: trimmed })}
              </p>
              {renderSuggestionLine('wt-small mt-1.5 block text-start text-[var(--w-lapis)] hover:underline')}
              <p className="wt-small mt-1.5 text-[var(--w-body)]">
                {t('world.searchNoted')}
              </p>
              {nearest.length > 0 ? (
                <section aria-label={t('world.searchClosest')} className="mt-4">
                  <h3 className="wt-data text-[var(--w-data)]">
                    {t('world.searchClosest')}
                  </h3>
                  <ul className="mt-2 divide-y divide-[var(--w-rule)]">
                    {nearest.map((entry) => (
                      <li key={entry.id}>
                        <WLink
                          to={entry.route}
                          onNavigate={handleResultOpen}
                          className="flex gap-3 rounded-xl px-2 py-2.5 w-fx hover:bg-[var(--text-primary)]/5"
                        >
                          {renderRow(entry)}
                        </WLink>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
              <WLink
                to={{ name: 'worldSections' }}
                onNavigate={() => {
                  setQuery('');
                  onNavigate?.();
                }}
                className="wt-data mt-3 inline-block text-[var(--w-lapis)] hover:underline"
              >
                {t('world.searchBrowseMap')}
              </WLink>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
