// «About Afghanistan» — the finder: one search index over everything
// in the world, derived from the content data itself (never a second
// hand-typed list, so it can never drift from the pages it points
// at). The AI helper's memory will stand on this same module.
//
// Sources: the story cards (title + hook), the gallery (title +
// honest note), the record books (who + the honour), the timeline
// (title + when + line), the Reading Room (title + author + why) and
// the Music page's recordings (title + performer + the text twin).
//
// Matching runs in three ranks — title, then sub, then the page's
// full BODY text (finder fix, 2026-11-25 evening — the owner
// searched "taliban", a word four stories carry in their bodies,
// and the title-only finder showed him almost nothing) — plus an
// AND pass inside each rank (finder fix, 2026-11-30: "minaret jam"
// returned ZERO although the title is "The Minaret of Jam", because
// the words sit in the title with "of" between them), plus a FUZZY
// pass inside the title and sub ranks (finder fix, 2026-11-30:
// variant spellings and one-letter typos — "Bamyan", "Heratt",
// "Qandahar" — returned zero or the wrong top, although every one
// sits one Damerau edit from its target). The body layer is drawn
// through fullText.ts — the same plumbing the AI helper grounds
// on — folded once when it is built, never per keystroke, and
// ranked last so a headline hit is never pushed out by a passing
// mention.
import type { RouteState } from '@/lib/router';
import type { L3 } from './types';
import { STORY_CARDS, TIMELINE } from './index';
import { GALLERY } from './gallery';
import { RECORDS } from './records';
import { BOOKS, SHELF } from './reading';
import { ATTAN_CLIP, MUSIC_ANTHEMS, QASIM_TRACKS } from './media';
import { FILMS } from './films';
import { PROVINCES, provinceDisplayEn, regionName, roleName, themeName } from './taxonomy';
import { DOORS, ERAS } from './doors';
import { SECTION_CARDS } from './sections';
import { SECTION_NAMES } from './sectionNames.generated';
import { REGISTER_ROWS } from './register';
import { provinceDisplayName, FALLBACK_CITIES, cityDisplayName, citySlug } from '@/lib/cities';
import { getFullText } from './fullText';

export type SearchEntryType = 'story' | 'photo' | 'record' | 'timeline' | 'book' | 'music' | 'film' | 'site' | 'province' | 'register' | 'city' | 'section';

export interface SearchEntry {
  /** Stable key for lists and for the helper: `<type>:<slug or index>`. */
  id: string;
  type: SearchEntryType;
  route: RouteState;
  title: L3;
  sub: L3;
  /** Stories only: the card's place line. Never displayed from the
   *  index — it is folded into the sub rank when matching, so a
   *  search for a province or city surfaces that place's own stories
   *  above pages that merely mention the name in passing (gap wave,
   *  2026-11-26: "غور" ranked a saffron story above the Minaret of
   *  Jam, whose own province the query named). */
  place?: L3;
  /** Stories only: the era + theme names (finder completeness,
   *  2026-11-29). Never displayed — folded into the sub rank when
   *  matching, so a search for an era ("The Golden Age") or a theme
   *  ("Rulers & Power") surfaces that era's / theme's own stories
   *  instead of the passing mentions the bare words happen to match.
   *  Same standing as `place`: story metadata, not story text. */
  alias?: L3;
}

const L3SAME = (s: string): L3 => ({ en: s, fa: s, ps: s });
const joinL3 = (a: L3, sep: string, b: L3): L3 => ({
  en: `${a.en}${sep}${b.en}`,
  fa: `${a.fa}${sep}${b.fa}`,
  ps: `${a.ps}${sep}${b.ps}`,
});

function buildIndex(): SearchEntry[] {
  const entries: SearchEntry[] = [];

  for (const card of STORY_CARDS) {
    entries.push({
      id: `story:${card.slug}`,
      type: 'story',
      route: { name: 'worldStory', door: card.door, slug: card.slug },
      title: card.title,
      sub: card.hook,
      place: card.place,
      alias: {
        en: [ERAS[card.eraId].en, ...card.themes.map((t) => themeName(t, 'en')), ...(card.aka ? [card.aka.en] : [])].join(' · '),
        fa: [ERAS[card.eraId].fa, ...card.themes.map((t) => themeName(t, 'fa')), ...(card.aka ? [card.aka.fa] : [])].join(' · '),
        ps: [ERAS[card.eraId].ps, ...card.themes.map((t) => themeName(t, 'ps')), ...(card.aka ? [card.aka.ps] : [])].join(' · '),
      },
    });
  }

  for (const item of GALLERY) {
    entries.push({
      id: `photo:${item.slug}`,
      type: 'photo',
      route: { name: 'worldGallery', focus: `photo:${item.slug}` },
      title: item.title,
      sub: item.note,
    });
  }

  RECORDS.forEach((row, i) => {
    entries.push({
      id: `record:${i}`,
      type: 'record',
      route: { name: 'worldRecords', focus: `record:${i}` },
      title: row.who,
      sub: {
        en: `${row.honour.en} · ${row.giver}, ${row.year}`,
        fa: `${row.honour.fa} · ${row.giver}, ${row.year}`,
        ps: `${row.honour.ps} · ${row.giver}, ${row.year}`,
      },
    });
  });

  TIMELINE.forEach((entry, i) => {
    entries.push({
      id: `timeline:${i}`,
      type: 'timeline',
      route: { name: 'worldTimeline', focus: `timeline:${i}` },
      title: entry.title,
      sub: joinL3(entry.when, ' — ', entry.line),
    });
  });

  for (const book of BOOKS) {
    entries.push({
      id: `book:${book.slug}`,
      type: 'book',
      route: { name: 'worldReading', focus: `book:${book.slug}` },
      title: L3SAME(book.title),
      sub: {
        en: `${book.author} (${book.year}) — ${book.why.en}`,
        fa: `${book.author} (${book.year}) — ${book.why.fa}`,
        ps: `${book.author} (${book.year}) — ${book.why.ps}`,
      },
    });
  }

  for (const track of [...MUSIC_ANTHEMS, ...QASIM_TRACKS, ATTAN_CLIP]) {
    entries.push({
      id: `music:${track.slug}`,
      type: 'music',
      route: { name: 'worldShelf', door: 'hands', shelf: 'listen', focus: `music:${track.slug}` },
      title: track.title,
      sub: joinL3(track.performer, ' — ', track.twin),
    });
  }

  for (const film of FILMS) {
    entries.push({
      id: `film:${film.slug}`,
      type: 'film',
      route: { name: 'worldFilms', focus: `film:${film.slug}` },
      title: film.title,
      sub: {
        en: `${film.maker} (${film.year}) — ${film.twin.en}`,
        fa: `${film.maker} (${film.year}) — ${film.twin.fa}`,
        ps: `${film.maker} (${film.year}) — ${film.twin.ps}`,
      },
    });
  }

  // The Magazine Shelf joins the index as book entries (org file 05
  // §2): until now the seven shelf pieces were the one collection the
  // finder could not see. Their anchor is the shelf card itself.
  for (const item of SHELF) {
    entries.push({
      id: `book:${item.slug}`,
      type: 'book',
      route: { name: 'worldReading', focus: `book:${item.slug}` },
      title: L3SAME(item.title),
      sub: item.line,
    });
  }

  // By Province (bank 49 §4.2): one entry per province, deep by route.
  // The sub is the region name — English until the translation teams
  // supply the region names (taxonomy.ts carries the pending rule).
  for (const p of PROVINCES) {
    entries.push({
      id: `province:${p.id}`,
      type: 'province',
      route: { name: 'worldProvince', province: p.id },
      title: {
        en: provinceDisplayEn(p.id),
        fa: provinceDisplayName(p.id, 'fa'),
        ps: provinceDisplayName(p.id, 'ps'),
      },
      sub: L3SAME(regionName(p.region, 'en')),
    });
  }

  // The Register (bank 49 §4.4): tranche-1 rows, deep-linked to their
  // letter group. EN-only rows print their English name in every
  // language — the WAITING pattern, never a composed translation.
  for (const row of REGISTER_ROWS) {
    entries.push({
      id: `register:${row.slug}`,
      type: 'register',
      route: { name: 'worldRegister', focus: `register:${row.slug}` },
      title: {
        en: row.name.en,
        fa: row.name.fa || row.name.en,
        ps: row.name.ps || row.name.en,
      },
      sub: L3SAME(`${roleName(row.role, 'en')} · ${row.years}`),
    });
  }

  // The 42 cities (finder completeness, 2026-11-29): one entry per
  // city, deep-linked to its own guide. Seven cities — the border
  // towns and Taloqan — carry no story, photo or body mention
  // anywhere in the library, so without an entry their printed name
  // returns zero; the guide itself is a real page, so the entry is
  // honest, not padding. The sub is the province name (the same
  // shape as the province entries' region line).
  for (const city of FALLBACK_CITIES) {
    entries.push({
      id: `city:${citySlug(city.name)}`,
      type: 'city',
      route: { name: 'city', cityId: city.id },
      title: {
        en: cityDisplayName(city, 'en'),
        fa: cityDisplayName(city, 'fa'),
        ps: cityDisplayName(city, 'ps'),
      },
      sub: {
        en: provinceDisplayName(city.province, 'en'),
        fa: provinceDisplayName(city.province, 'fa'),
        ps: provinceDisplayName(city.province, 'ps'),
      },
    });
  }

  // The sections (finder completeness, 2026-11-29): one entry per
  // destination on the Sections page, deep-linked to its own page.
  // The title is the PRINTED label, resolved exactly as the Sections
  // page resolves it (bits.tsx worldSections): the door's own name,
  // the page title from the dictionaries (sectionNames.generated.ts,
  // re-extracted on prebuild), or the card's literal L3 name.
  // The sub is the card's own hook — already the page's line, never
  // composed here. 38 of the 48 printed names returned zero before
  // these entries existed.
  for (const card of SECTION_CARDS) {
    const title: L3 = card.doorName
      ? DOORS.find((d) => d.id === card.doorName)!.name
      : card.nameKey
        ? SECTION_NAMES[card.nameKey]
        : card.name!;
    entries.push({
      id: `section:${card.id}`,
      type: 'section',
      route: card.to,
      title,
      sub: card.hook,
    });
  }

  return entries;
}

/** The whole index, built once from the content data at module load. */
export const SEARCH_INDEX: SearchEntry[] = buildIndex();

/**
 * Fold a string into its search form, so one query finds its thing in
 * any of the world's three scripts:
 * - Latin: lowercase, accents stripped (NFKD + combining marks).
 * - Arabic script: the two yehs and two kafs folded together
 *   (ي U+064A → ی U+06CC, ك U+0643 → ک U+06A9 — the world's Pashto
 *   mixes both), teh marbuta folded to heh (ة → ه), harakat and
 *   tatweel stripped, ZWNJ stripped so a word typed without it
 *   still matches the joined spelling.
 * - Eastern digits (Arabic-Indic and Persian) folded to Latin 0–9,
 *   so "1194" finds «۱۱۹۴».
 */
export function normalizeSearchText(s: string): string {
  const folded = s
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/ة/g, 'ه')
    .replace(/[\u064B-\u0652\u0670\u06D6-\u06ED]/g, '') // Arabic diacritics (harakat)
    .replace(/\u0640/g, '') // tatweel
    .replace(/\u200C/g, '') // ZWNJ
    .replace(/['’‘ʼʿʾ]/g, '') // apostrophes — typed ' and printed ’ are the same name (Mas'ud = Mas’ud)
    .replace(/ترهکی/g, 'ترکی') // search-only fold: printed تره‌کی (bank 51) = typed ترکی, the spelling users know
    .replace(/نورمحمد/g, 'نور محمد') // search-only fold: printed نورمحمد (one word) = typed نور محمد (two words)
    .replace(/شیرعلی/g, 'شیر علی') // search-only fold: printed شیرعلی (one word, the Sher Ali story's own spelling) = typed شیر علی (two words)
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x6f0))
    .normalize('NFKD')
    .replace(/[\u0300-\u036F]/g, '') // combining marks (Latin accents)
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
  // Transliteration fold (Latin-only; symmetric — query AND index fold
  // identically, so a folded query meets folded index text): q → k, and
  // per token of ≥ 5 letters BEFORE the fold, oo → u. Measured
  // 2026-11-30 (hourly run 19, measure-fold-run19.mjs): q→k costs one
  // collision, qabuli/kabuli — the same dish in two spellings; the ≥ 5
  // gate keeps 6 good oo→u merges (roomi/rumi, mahmood/mahmud,
  // hindoo/hindu, koosh/kush, yaqoob/yaqub, cabool/cabul) while
  // blocking both bad ones (took/tuk, pool/pul — 4-letter words never
  // fold, so "took the pool" is untouched; "noor" stays "noor" and
  // still matches its own exact token). Broader folds (ee→i, aa→a,
  // ou→u) measured 22 collisions incl. ship/sheep and stay out. The
  // fold sits after toLowerCase so a capital Q folds too, and splits
  // per token so a short word inside a longer query stays unfolded.
  return folded
    .replace(/q/g, 'k')
    .split(' ')
    .map((t) => (t.length >= 5 ? t.replace(/oo/g, 'u') : t))
    .join(' ');
}

interface IndexedEntry {
  entry: SearchEntry;
  nTitle: string;
  nSub: string;
  /** The title folded per language — the edge tiebreak (below) reads
   *  positions, which are meaningless across the joined nTitle. */
  nTitles: string[];
  /** The title and sub as whole folded tokens, split once at index
   *  build — the fuzzy pass (below) matches whole tokens, never
   *  substrings, so it reads these instead of re-splitting per query. */
  nTitleTokens: string[];
  nSubTokens: string[];
}

/** Split a folded text into its whole-word tokens. */
const splitTokens = (s: string): string[] => s.split(/[^\p{L}\p{N}]+/u).filter(Boolean);

let indexedCache: IndexedEntry[] | null = null;
function indexed(): IndexedEntry[] {
  if (!indexedCache) {
    indexedCache = SEARCH_INDEX.map((entry) => {
      const nTitle = normalizeSearchText([entry.title.en, entry.title.fa, entry.title.ps].join('\n'));
      const nSub = normalizeSearchText(
        [entry.sub.en, entry.sub.fa, entry.sub.ps, entry.place?.en ?? '', entry.place?.fa ?? '', entry.place?.ps ?? '', entry.alias?.en ?? '', entry.alias?.fa ?? '', entry.alias?.ps ?? ''].join('\n'),
      );
      return {
        entry,
        nTitle,
        nTitles: [entry.title.en, entry.title.fa, entry.title.ps].map((s) => normalizeSearchText(s)),
        nTitleTokens: splitTokens(nTitle),
        nSub,
        nSubTokens: splitTokens(nSub),
      };
    });
  }
  return indexedCache;
}

/**
 * The folded body text of every entry, keyed by entry id — built
 * ONCE by ensureBodyIndex() from getFullText (all three languages,
 * the same folding as titles), then only read. Story bodies load
 * per door on demand, so the layer builds asynchronously; until an
 * entry's body lands, that entry simply has no body rank yet.
 */
const bodyTexts = new Map<string, string>();
let bodyBuild: Promise<void> | null = null;

/** Build the body layer (idempotent — later calls share the first
 *  build). A body that fails to load leaves its entry unindexed at
 *  body rank; title and sub search never depend on this layer. */
export function ensureBodyIndex(): Promise<void> {
  if (!bodyBuild) {
    bodyBuild = (async () => {
      await Promise.all(
        SEARCH_INDEX.map(async (entry) => {
          try {
            const texts = await Promise.all(
              (['en', 'fa', 'ps'] as const).map((lang) => getFullText(entry, lang)),
            );
            bodyTexts.set(entry.id, normalizeSearchText(texts.join('\n')));
          } catch {
            // This entry keeps title/sub ranks only.
          }
        }),
      );
    })();
  }
  return bodyBuild;
}

/** True once at least one entry's body text has landed. */
export function bodyIndexReady(): boolean {
  return bodyTexts.size > 0;
}

export interface SearchGroup {
  type: SearchEntryType;
  entries: SearchEntry[];
}

/** Display order of the groups on the results list. */
export const SEARCH_TYPE_ORDER: SearchEntryType[] = ['story', 'music', 'film', 'photo', 'record', 'timeline', 'book', 'province', 'city', 'register', 'section'];

export const SEARCH_LIMIT_PER_TYPE = 6;

/**
 * Match a query against the whole world. A hit in ANY language's
 * title, sub or body counts (cross-language: "rubab" typed in the
 * English UI finds the رباب story). Ordering, in one sort key —
 * (1) a WHOLE-WORD hit outranks a glued one WHATEVER the rank: a
 * passing mention glued inside a longer word ("Mas'ud I" inside
 * "Mas'ud III", "غور" inside «غوره») is a weaker signal than a
 * whole-word hit at any rank, and rank must not let the weak
 * signal win (finder completeness, 2026-11-29: the palace of a
 * different Mas'ud answered for Mas'ud I on title rank alone);
 * (2) rank stands field-first, phrase-before-AND-before-FUZZY
 * inside the field: phrase-title 0, AND-title 1, FUZZY-title 2,
 * phrase-sub 3, AND-sub 4, FUZZY-sub 5, phrase-body 6, AND-body 7.
 * A title that holds ALL the query's words outranks a body that
 * holds the exact phrase — the topic of a title sits in the title,
 * a passing mention sits in a body (Elasticsearch multi_match
 * best_fields + operator AND, and MiniSearch combineWith AND: all
 * terms must be present in a SINGLE field; finder fix, 2026-11-30:
 * "minaret jam" returned zero although the title is "The Minaret
 * of Jam", and "bamiyan buddhas" ranked a body mention above the
 * Bamiyan story itself). The fuzzy tier sits third inside its
 * field for the same reason the AND tier sits second: a title that
 * holds the query's words — even one letter off — is the topic,
 * and a passing mention in a lower field is not (finder fix,
 * 2026-11-30: "Bamyan" returned fourteen results and the Bamiyan
 * story itself was not among them; "Heratt", "Qandahar" and
 * twenty more variant spellings and one-letter typos returned
 * zero). A fuzzy hit is an estimated match, so it never demotes
 * an exact or AND hit in its own field — it only fills the ranks
 * those left empty, and it never touches the body (long text,
 * noisy, slow). Distance is one Damerau edit, whole tokens only,
 * both sides at least 4 characters, title + sub only — the
 * Elasticsearch AUTO band for short terms and the MiniSearch
 * fractional rule (0.2 of the term length) both land on one edit
 * here, and every measured variant spelling and typo in the
 * library is one edit from its target: the two apparent
 * exceptions were closed by the FOLDS, not the fuzzy pass —
 * "Roomi" folds to "rumi" (oo→u) and "Qaraqul" folds to
 * "karakul" (q→k), so both answer exactly (finder fix, hourly
 * run 42, proven by executing normalizeSearchText against the
 * real function — the old "known gap" comment was stale and is
 * corrected here). The remaining 2-edit gap is typos no fold
 * rescues (e.g. "Bamayn" for "Bamiyan"); those are answered as
 * SUGGESTIONS by suggestDidYouMean, never as results — a 2-edit
 * match in ranking would promote near-misses over exact sub hits; (3) within
 * the same rank and whole-ness, a title the query OPENS or CLOSES
 * sorts first — the topic of a title sits at its edges ("Bamiyan
 * — the Buddhas…", "The Citadel of Herat"), while a name buried
 * mid-title is a modifier, not the subject ("The Palace of
 * Mas'ud III…"), so bare «مسعود» is the Massoud story and not
 * the palace of a different Mas'ud; (4) source order stands last.
 * The per-type cap is applied AFTER ranking, so body-only hits
 * fill only the room the higher ranks leave. Results come back
 * grouped by type. Body hits appear once ensureBodyIndex() has
 * built that layer.
 */
const WORD_CHAR = /[\p{L}\p{N}]/u;

/**
 * How a folded text holds the query: 2 when the query stands as its
 * own word (letters/digits do not touch it on either side), 1 when
 * it appears only glued inside a longer word, 0 when absent. The
 * glued case is a real failure mode in Arabic script — «غور» (Ghor)
 * hides inside «غوره» ("best") and «غورځول» ("toppled"), and those
 * passing accidents once outranked the province's own pages on
 * source order alone (gap wave, 2026-11-26). searchWorld sorts
 * whole-word hits before glued ones across ALL ranks, so a glued
 * title hit can no longer outrank a whole-word body hit
 * (finder completeness, 2026-11-29: "Mas'ud I" inside "Mas'ud III").
 */
function matchQuality(text: string, q: string): 0 | 1 | 2 {
  let i = text.indexOf(q);
  if (i < 0) return 0;
  while (i >= 0) {
    const before = i === 0 ? '' : text[i - 1];
    const after = i + q.length >= text.length ? '' : text[i + q.length];
    if (!WORD_CHAR.test(before) && !WORD_CHAR.test(after)) return 2;
    i = text.indexOf(q, i + 1);
  }
  return 1;
}

/** True when the needle stands as a whole word at the very start or
 *  very end of the text — the topic tiebreak (see searchWorld). */
function edgeHit(text: string, needle: string): boolean {
  let at = text.indexOf(needle);
  while (at >= 0) {
    const before = at === 0 ? '' : text[at - 1];
    const after = at + needle.length >= text.length ? '' : text[at + needle.length];
    if (!WORD_CHAR.test(before) && !WORD_CHAR.test(after) && (at === 0 || at + needle.length === text.length)) return true;
    at = text.indexOf(needle, at + 1);
  }
  return false;
}

/**
 * True when two folded tokens are at most one Damerau edit apart —
 * one substitution, insertion, deletion, or transposition of two
 * adjacent characters (the Elasticsearch fuzzy default, which counts
 * transpositions as a single edit). O(n) with early exits: a length
 * gap over 1 can never be one edit. Code-point arrays, so astral
 * characters count once. This is the whole fuzzy engine — no
 * dependency, no score, one boolean, exactly like the AND pass.
 */
function withinOneEdit(a: string, b: string): boolean {
  if (a === b) return true;
  const A = [...a];
  const B = [...b];
  const n = A.length;
  const m = B.length;
  if (Math.abs(n - m) > 1) return false;
  if (n === m) {
    const diffs: number[] = [];
    for (let i = 0; i < n; i++) if (A[i] !== B[i]) diffs.push(i);
    if (diffs.length === 1) return true;
    if (diffs.length === 2) {
      const [i, j] = diffs;
      return j === i + 1 && A[i] === B[j] && A[j] === B[i];
    }
    return false;
  }
  const [short, long] = n < m ? [A, B] : [B, A];
  let i = 0;
  let j = 0;
  let skipped = false;
  while (i < short.length && j < long.length) {
    if (short[i] === long[j]) { i++; j++; }
    else if (!skipped) { skipped = true; j++; }
    else return false;
  }
  return true;
}

/** Every whole folded token the library prints in a title or a sub
 *  (hook + place + alias) — built once from the same index the
 *  matcher reads. The nisba guard below reads it, so the guard and
 *  the matcher can never disagree about what counts as a word. */
let vocabCache: Set<string> | null = null;
function titleSubVocab(): Set<string> {
  if (!vocabCache) {
    vocabCache = new Set<string>();
    for (const { nTitleTokens, nSubTokens } of indexed()) {
      for (const t of nTitleTokens) vocabCache.add(t);
      for (const t of nSubTokens) vocabCache.add(t);
    }
  }
  return vocabCache;
}

/**
 * The fuzzy match for one query token against a field's whole
 * tokens: the first field token the query token equals exactly, or
 * sits one Damerau edit from — or null. Whole-token only, never a
 * substring ("balk" never matches inside "balkhistan"), and both
 * sides must be at least 4 folded characters: at 3 letters the
 * corpus's short names (Ghor, Sher, Arg) would mutate into other
 * entities (Elasticsearch AUTO likewise gives zero edits to terms
 * of 1–2 characters and one edit only from 3 up; this library's
 * floor is 4, both council seats' verdict, measured: the shortest
 * real case is "balk" at 4).
 *
 * The nisba guard: a query token ending in "i" whose stem is the
 * very token it would fuzzy-match — "kabuli" against "kabul" — is
 * the Persian -i adjective ("of Kabul"), a different word, not a
 * typo of its place. It is skipped, but only when the adjective is
 * itself a word the library prints (in the title+sub vocabulary):
 * "kabuli" prints (a timeline sub, two story bodies), so it keeps
 * its own exact hits; "panjshiri" prints nowhere, so it still
 * fuzzy-matches its place instead of returning zero. Without the
 * vocabulary condition the guard would also block the variant
 * spellings it must not touch — "bamyan" prints as a title word,
 * and it is a variant spelling, not an adjective.
 */
export function fuzzyTarget(qTok: string, fieldTokens: string[]): string | null {
  for (const t of fieldTokens) {
    if (t === qTok) return t;
    if (qTok.length < 4 || t.length < 4) continue;
    if (qTok.endsWith('i') && qTok.slice(0, -1) === t && titleSubVocab().has(qTok)) continue;
    if (withinOneEdit(qTok, t)) return t;
  }
  return null;
}

/** Every whole folded token the library prints in a TITLE only —
 *  the suggestion tiebreak prefers a topic word over a word that
 *  only ever appears in a sub (see correctToken). */
let titleVocabCache: Set<string> | null = null;
function titleVocab(): Set<string> {
  if (!titleVocabCache) {
    titleVocabCache = new Set<string>();
    for (const { nTitleTokens } of indexed()) {
      for (const t of nTitleTokens) titleVocabCache.add(t);
    }
  }
  return titleVocabCache;
}

/**
 * The Damerau distance between two folded tokens (optimal string
 * alignment: one substitution, insertion, deletion, or
 * transposition of two adjacent characters counts as one edit —
 * the same edit model as withinOneEdit, extended past one).
 * Code-point arrays, so astral characters count once. Tokens are
 * short; the full matrix is cheap and keeps the transposition
 * rule exact.
 */
function damerauDistance(a: string, b: string): number {
  const A = [...a];
  const B = [...b];
  const n = A.length;
  const m = B.length;
  const d: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0));
  for (let i = 0; i <= n; i++) d[i][0] = i;
  for (let j = 0; j <= m; j++) d[0][j] = j;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const cost = A[i - 1] === B[j - 1] ? 0 : 1;
      let v = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
      if (i > 1 && j > 1 && A[i - 1] === B[j - 2] && A[i - 2] === B[j - 1]) v = Math.min(v, d[i - 2][j - 2] + 1);
      d[i][j] = v;
    }
  }
  return d[n][m];
}

/**
 * The closest printed word to one query token — the token itself
 * when the library prints it, else the nearest title+sub token
 * within the suggestion distance. Distance 1 always; distance 2
 * only for query tokens of 10+ folded letters (MiniSearch's
 * 0.2×len rule: 0.2×10 = 2 — a 2-edit match on a short name is
 * noise). Ties break toward a title word (the topic) over a
 * sub-only word. The nisba guard needs no separate clause here:
 * an adjective that prints ("kabuli") IS in the vocabulary, so
 * it returns itself and is never "corrected" to its stem — the
 * same outcome the fuzzy pass reaches by skipping it; an
 * adjective that prints nowhere ("panjshiri") still corrects to
 * its place, exactly as the fuzzy pass allows. Returns null when
 * no printed word is close enough.
 *
 * Measured 2026-12-02 (hourly run 48): "bamayn" sits 2 edits
 * from "bamiyan" but 1 edit (one transposition) from "bamyan",
 * which the library prints (a story place + a title word) — so
 * the distance-1 path already answers the brief's "Bamayn"
 * probe case, and the ≥10 gate stands as written.
 */
function correctToken(qTok: string): string | null {
  const vocab = titleSubVocab();
  if (vocab.has(qTok)) return qTok;
  if (qTok.length < 4) return null;
  const maxDist = qTok.length >= 10 ? 2 : 1;
  const titles = titleVocab();
  let best: string | null = null;
  let bestDist = Infinity;
  let bestTitle = false;
  for (const v of vocab) {
    if (v.length < 4) continue;
    if (Math.abs(v.length - qTok.length) > maxDist) continue;
    const dist = damerauDistance(qTok, v);
    if (dist > maxDist) continue;
    const inTitle = titles.has(v);
    if (dist < bestDist || (dist === bestDist && inTitle && !bestTitle)) {
      best = v;
      bestDist = dist;
      bestTitle = inTitle;
    }
  }
  return best;
}

/**
 * "Did you mean" — the suggestion pass (finder brief run 42,
 * fix 1; CirrusSearch CompletionSuggester's rule: up to two
 * typos in the suggestion layer, never in ranking; MiniSearch's
 * autoSuggest: suggestions are a SEPARATE engine from results,
 * ranked by the documents they would return). It never
 * auto-corrects: it returns the best entry the corrected query
 * would find, so the visitor's words always stand until they tap.
 * WHEN IT SHOWS is the caller's gate, and the gate is the
 * entry, not the result count (corrected run 48, against the
 * brief's §5 wording "ONLY when searchWorld returns zero
 * groups"): "Bamayn" returns eleven results yet the Bamiyan
 * story is in NONE of them — the fuzzy pass rescues the variant
 * spelling "bamyan" printed elsewhere, while the story itself
 * prints "Bamiyan" everywhere (2 edits away) — so a zero-only
 * gate would never offer the story the visitor meant, and the
 * brief's own §7b case ("Bamayn suggests Bamiyan") would fail.
 * The gate is therefore: show the suggestion when its entry is
 * NOT among the returned results — zero results is the common
 * case, a missing topic beside other results is the other one.
 * "Heratt" stays hidden the same way: the Herat story IS among
 * its results. Rules, in order: (a) a dropped meaningful word
 * (a roman numeral, an initial — "Mas'ud I") blocks the pass
 * exactly as it blocks the fuzzy pass, so a suggestion can never
 * resurrect a match the guards deliberately blocked; (b) EVERY
 * content token must correct, or there is no suggestion (all
 * tokens corrected, or none); (c) a query that needs no
 * correction returns null — its words are spelled as printed
 * and simply are not held; (d) the corrected query must actually
 * return results, verified by running it — a suggestion that
 * leads nowhere is worse than none.
 */
export interface DidYouMeanSuggestion {
  /** The entry the corrected query finds first — the suggestion
   *  is printed as this entry's own title, in the visitor's
   *  language, never as a composed string. */
  entry: SearchEntry;
  /** The corrected query (folded) — what runs when the visitor
   *  taps the suggestion. */
  correctedQuery: string;
}

export function suggestDidYouMean(query: string): DidYouMeanSuggestion | null {
  const q = normalizeSearchText(query);
  if (!q) return null;
  if (hasDroppedMeaningful(q)) return null;
  const tokens = andTokens(q);
  if (tokens.length === 0) return null;
  const corrected = new Map<string, string>();
  for (const t of tokens) {
    const c = correctToken(t);
    if (c === null) return null;
    corrected.set(t, c);
  }
  if (tokens.every((t) => corrected.get(t) === t)) return null;
  const correctedQuery = q
    .split(/([^\p{L}\p{N}]+)/u)
    .map((part) => corrected.get(part) ?? part)
    .join('');
  const groups = searchWorld(correctedQuery);
  if (groups.length === 0) return null;
  const flat = groups.flatMap((g) => g.entries);
  // The suggestion names the TOPIC the visitor meant, not merely
  // the first rank the corrected query returns: the corrected
  // word is often itself a printed word, and the title that
  // literally holds it can outrank the title that IS it
  // ("bamayn" corrects to "bamyan", which the Hajigak title
  // holds exactly — "the Iron Mountain of Bamyan" — while the
  // Bamiyan story, the topic, opens on "bamiyan"). So the first
  // result whose title OPENS on the corrected word (or its near
  // spelling) wins; only then the first whose title CLOSES on
  // it; only then the plain first result. Opening beats closing
  // because a title that opens on the name IS the name's story,
  // while a title that closes on it is a story OF something in
  // that place.
  const correctedTokens = [...corrected.values()];
  const topic =
    flat.find((e) => titleEdgeFor(e, correctedTokens, 'open')) ??
    flat.find((e) => titleEdgeFor(e, correctedTokens, 'close'));
  return { entry: topic ?? flat[0], correctedQuery };
}

/** The indexed entry for an id, cached — the suggestion pass
 *  looks several entries up by id. */
let indexedByIdCache: Map<string, IndexedEntry> | null = null;
function indexedById(): Map<string, IndexedEntry> {
  if (!indexedByIdCache) {
    indexedByIdCache = new Map(indexed().map((x) => [x.entry.id, x]));
  }
  return indexedByIdCache;
}

/**
 * Where a whole word stands in a folded title: 'open' (the very
 * first word), 'close' (the very last word), 'both' (the whole
 * title is the word), or null (absent, or only mid-title).
 */
function wordEdge(text: string, word: string): 'open' | 'close' | 'both' | null {
  let at = text.indexOf(word);
  while (at >= 0) {
    const before = at === 0 ? '' : text[at - 1];
    const after = at + word.length >= text.length ? '' : text[at + word.length];
    if (!WORD_CHAR.test(before) && !WORD_CHAR.test(after)) {
      if (at === 0 && at + word.length === text.length) return 'both';
      if (at === 0) return 'open';
      if (at + word.length === text.length) return 'close';
    }
    at = text.indexOf(word, at + 1);
  }
  return null;
}

/**
 * True when one of the given tokens — or a near spelling of it —
 * stands as a whole word at the OPEN or CLOSE edge of the
 * entry's title in some language. The near-spelling bridge is
 * distance ≤ 2 (both sides ≥ 4 letters): the corrected word and
 * the title word are often two spellings of one name — "bamyan"
 * corrects the query, "bamiyan" is the title's word, 2 edits
 * apart — and the edge is what makes it the topic. The check
 * only reorders entries the corrected query already returned,
 * so a near miss can never invent a suggestion.
 */
function titleEdgeFor(entry: SearchEntry, tokens: string[], side: 'open' | 'close'): boolean {
  const ix = indexedById().get(entry.id);
  if (!ix) return false;
  for (const langTitle of ix.nTitles) {
    for (const tt of splitTokens(langTitle)) {
      if (tt.length < 4) continue;
      if (!tokens.some((ct) => ct.length >= 4 && (ct === tt || damerauDistance(ct, tt) <= 2))) continue;
      const edge = wordEdge(langTitle, tt);
      if (edge === 'both' || edge === side) return true;
    }
  }
  return false;
}

export function searchWorld(query: string, limitPerType = SEARCH_LIMIT_PER_TYPE): SearchGroup[] {
  const q = normalizeSearchText(query);
  if (!q) return [];
  // The AND tokens of the query — its content words (stopwords
  // dropped, one-letter tokens dropped, deduped). A query with
  // fewer than two content words takes no AND pass: the phrase
  // path already answers it. The FUZZY pass reuses the same list
  // (single-token queries included: "Heratt" is one token, and it
  // must answer) — every token must match, exactly or one edit
  // away, in the SAME field.
  const tokens = andTokens(q);
  // The fuzzy pass must not run when a dropped word carries
  // signal: "Mas'ud I" drops the "I", and without it the palace
  // of Mas'ud III would answer for Mas'ud I on the bare token
  // "masud" (the 2026-11-29 ruling — the palace must never
  // answer for Mas'ud I). A dropped STOPWORD carries no signal
  // ("what is bamiyan" still reaches the Bamiyan story on its
  // content token), so only a dropped one-letter word that is NOT
  // a stopword — a roman numeral, an initial — blocks the pass.
  // The AND pass needs two content tokens, so it never fires on
  // a single content token and has no such hole; this guard is
  // the fuzzy pass's alone.
  const droppedMeaningful = hasDroppedMeaningful(q);
  // rank: 0 phrase-title, 1 AND-title, 2 FUZZY-title, 3 phrase-sub,
  // 4 AND-sub, 5 FUZZY-sub, 6 phrase-body, 7 AND-body. edge: the
  // query (phrase) or one of its AND tokens opens or closes the
  // entry's title in some language (a whole-word occurrence at the
  // very start or very end of that language's title) — the topic
  // tiebreak, see the doc above. For a fuzzy-title hit the edge
  // reads the MATCHED target token ("bamiyan" opens the Bamiyan
  // story's title for the query "Bamyan"). Non-title hits never
  // carry it, so it only orders within the title rank.
  type Scored = { entry: SearchEntry; rank: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7; whole: boolean; edge: boolean; idx: number };
  const byType = new Map<SearchEntryType, Scored[]>();
  const list = indexed();
  for (let i = 0; i < list.length; i++) {
    const { entry, nTitle, nTitles, nTitleTokens, nSub, nSubTokens } = list[i];
    const titleQ = matchQuality(nTitle, q);
    const subQ = titleQ ? 0 : matchQuality(nSub, q);
    const bodyText = bodyTexts.get(entry.id);
    const bodyQ = titleQ || subQ || !bodyText ? 0 : matchQuality(bodyText, q);
    // AND fallbacks, one field at a time, only where the phrase
    // missed that field: every content word must stand whole in
    // the SAME field (Elasticsearch best_fields + operator AND;
    // MiniSearch combineWith AND — same rule, hand-rolled, no new
    // dependency). A glued phrase hit in a higher field still
    // stands — the AND pass never demotes a phrase hit, it only
    // fills the ranks the phrase left empty.
    const andTitle = !titleQ && tokens.length > 1 && tokens.every((t) => matchQuality(nTitle, t) === 2);
    const andSub = !titleQ && !subQ && !andTitle && tokens.length > 1 && tokens.every((t) => matchQuality(nSub, t) === 2);
    const andBody = !titleQ && !subQ && !bodyQ && !andTitle && !andSub && !!bodyText && tokens.length > 1 && tokens.every((t) => matchQuality(bodyText, t) === 2);
    // FUZZY fallbacks, one field at a time, only where no WHOLE
    // phrase hit stands in that field: every content token must
    // match a whole token in the SAME field, exactly or one
    // Damerau edit away (fuzzyTarget). The gate reads whole-ness,
    // not presence — a GLUED phrase hit must not block the fuzzy
    // whole-token match, or "balk" (glued inside "Balkh" in Rumi's
    // title) would never reach its fuzzy title hit and a sub
    // mention would outrank the Balkh story itself. A fuzzy hit
    // is whole-token by construction, like an AND hit — and like
    // the AND pass it never demotes an exact or AND hit, it only
    // fills the ranks they left empty. The body takes no fuzzy
    // pass: long text, noisy, slow, and a body mention is never
    // the topic.
    const fuzzyTitleTargets: (string | null)[] = !droppedMeaningful && titleQ !== 2 && !andTitle && tokens.length >= 1 ? tokens.map((t) => fuzzyTarget(t, nTitleTokens)) : [];
    const fuzzyTitle = fuzzyTitleTargets.length > 0 && fuzzyTitleTargets.every((t) => t !== null);
    const fuzzySubTargets: (string | null)[] = !droppedMeaningful && titleQ !== 2 && subQ !== 2 && !andTitle && !andSub && !fuzzyTitle && tokens.length >= 1 ? tokens.map((t) => fuzzyTarget(t, nSubTokens)) : [];
    const fuzzySub = fuzzySubTargets.length > 0 && fuzzySubTargets.every((t) => t !== null);
    // The entry's rank is its best WHOLE match; a glued phrase hit
    // only decides the rank when nothing whole matched anywhere.
    // A glued title hit must not steal rank 0 from a whole sub or
    // fuzzy-title hit — the whole-first sort key already puts whole
    // hits above glued ones, so the rank has to agree with it.
    const wholeRank = titleQ === 2 ? 0 : andTitle ? 1 : fuzzyTitle ? 2 : subQ === 2 ? 3 : andSub ? 4 : fuzzySub ? 5 : bodyQ === 2 ? 6 : andBody ? 7 : -1;
    const gluedRank = titleQ ? 0 : subQ ? 3 : bodyQ ? 6 : -1;
    if (wholeRank < 0 && gluedRank < 0) continue;
    const rank = (wholeRank >= 0 ? wholeRank : gluedRank) as 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
    // Whole iff any whole match stands (a whole-word phrase hit,
    // an AND hit, or a fuzzy hit — all whole-token by
    // construction). Glued-only entries stay whole=false whatever
    // their rank.
    const whole = wholeRank >= 0;
    let edge = false;
    if (titleQ === 2) {
      for (const t of nTitles) {
        if (edgeHit(t, q)) { edge = true; break; }
      }
    }
    if (!edge && andTitle) {
      for (const t of nTitles) {
        if (tokens.some((tok) => edgeHit(t, tok))) { edge = true; break; }
      }
    }
    if (!edge && fuzzyTitle) {
      for (const t of nTitles) {
        if (fuzzyTitleTargets.some((target) => target !== null && edgeHit(t, target))) { edge = true; break; }
      }
    }
    const arr = byType.get(entry.type) ?? [];
    arr.push({ entry, rank, whole, edge, idx: i });
    byType.set(entry.type, arr);
  }
  const groups: SearchGroup[] = [];
  for (const type of SEARCH_TYPE_ORDER) {
    const scored = byType.get(type);
    if (!scored) continue;
    const entries = scored
      .sort((a, b) => Number(b.whole) - Number(a.whole) || a.rank - b.rank || Number(b.edge) - Number(a.edge) || a.idx - b.idx)
      .slice(0, limitPerType)
      .map((s) => s.entry);
    if (entries.length) groups.push({ type, entries });
  }
  return groups;
}

/** Words that carry no finder signal, in the world's three
 *  languages — dropped before the word-by-word pass (the same
 *  list the AI helper's question pass uses). */
const TOKEN_STOPWORDS = new Set([
  'what', 'is', 'the', 'a', 'an', 'of', 'in', 'on', 'at', 'to', 'for', 'who', 'when', 'where', 'why', 'how',
  'do', 'does', 'did', 'are', 'was', 'were', 'it', 'its', 'tell', 'me', 'about', 'please', 'can', 'you', 'and', 'or',
  'چیست', 'است', 'در', 'را', 'از', 'به', 'که', 'چه', 'کی', 'کجا', 'څه', 'دی', 'په', 'کې', 'او', 'له', 'څخه',
]);

/**
 * True when the folded query dropped a one-letter word that is
 * NOT a stopword — a roman numeral, an initial ("Mas'ud I").
 * A dropped stopword carries no signal; a dropped meaningful
 * word does, and it blocks the fuzzy pass (see searchWorld) and
 * the suggestion pass (see suggestDidYouMean) alike, so neither
 * can resurrect a match the guards deliberately blocked.
 * Factored out of searchWorld so both passes read the same rule.
 */
function hasDroppedMeaningful(q: string): boolean {
  return q
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .some((w) => w.length < 2 && !TOKEN_STOPWORDS.has(w));
}

/**
 * The query's content words for the AND pass (finder fix,
 * 2026-11-30): the folded query split on non-word characters,
 * stopwords dropped, one-letter tokens dropped, deduped. The same
 * stopword list the loose token pass uses, so "the minaret of
 * jam" ANDs on [minaret, jam] exactly as the token pass would.
 * A query with fewer than two content words takes no AND pass —
 * the phrase path already answers it.
 */
export function andTokens(q: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const tok of q.split(/[^\p{L}\p{N}]+/u)) {
    if (tok.length < 2 || TOKEN_STOPWORDS.has(tok) || seen.has(tok)) continue;
    seen.add(tok);
    out.push(tok);
  }
  return out;
}

/**
 * The loose pass: when the whole-phrase search finds nothing, try
 * the query word by word — longest words first, stopwords dropped,
 * hits merged in the finder's own type order. This powers the
 * empty state's "Closest in the library" shelf (the missing
 * shelf, 2026-11-26): a visitor whose exact words are not held
 * still meets the nearest things that are, instead of a wall.
 * It is a suggestion engine only — searchWorld stays the one
 * source of truth for what counts as a result. (The AND pass —
 * ALL the words, in ONE field — now answers inside searchWorld
 * itself; this pass stays the loose OR engine for queries where
 * even AND finds nothing.)
 */
export function searchWorldTokens(query: string, limitPerType = SEARCH_LIMIT_PER_TYPE): SearchGroup[] {
  const tokens = normalizeSearchText(query)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((tok) => tok.length >= 3 && !TOKEN_STOPWORDS.has(tok))
    .sort((a, b) => b.length - a.length);
  const byType = new Map<SearchEntryType, SearchEntry[]>();
  const seen = new Set<string>();
  for (const tok of tokens.slice(0, 6)) {
    for (const group of searchWorld(tok)) {
      for (const entry of group.entries) {
        if (seen.has(entry.id)) continue;
        seen.add(entry.id);
        const arr = byType.get(group.type) ?? [];
        arr.push(entry);
        byType.set(group.type, arr);
      }
    }
    if (seen.size >= 8) break;
  }
  return SEARCH_TYPE_ORDER.filter((type) => byType.has(type)).map((type) => ({
    type,
    entries: byType.get(type)!.slice(0, limitPerType),
  }));
}
