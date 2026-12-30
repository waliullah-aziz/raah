// «About Afghanistan» — the library's fact page about ITSELF
// (helper fix v2, 2026-11-26): the owner's live test asked the
// helper how big the site is and who created it, and the helper —
// whose own house holds both answers — rambled and described
// itself instead. So the finder's held corpus gains a first-class
// "About this library" page, and questions about the site itself
// ground on it like any other library question: verified, the
// founder named, real numbers.
//
// Gate G4, as everywhere in the world: every number below is
// COMPUTED from the content data itself (the story cards, the
// gallery, the books, the films…) and the hosted-media byte total
// is generated at build time by scripts/world-stats.mjs — nothing
// is hand-typed, so the page can never drift from the library it
// describes.
import type { Language } from '@/lib/i18n';
import type { SearchEntry } from './searchIndex';
import { STORY_CARDS, TIMELINE } from './index';
import { GALLERY } from './gallery';
import { RECORDS } from './records';
import { BOOKS } from './reading';
import { FILMS } from './films';
import { ATTAN_CLIP, MUSIC_ANTHEMS, QASIM_TRACKS } from './media';
import { WORLD_MEDIA_BYTES } from './siteFacts.generated';
import { WORLD } from './config';

export const SITE_FACTS_ID = 'site:about';

/** The counts, derived once from the data modules themselves. */
export const SITE_FACTS = {
  stories: STORY_CARDS.length,
  timeline: TIMELINE.length,
  photos: GALLERY.length,
  records: RECORDS.length,
  books: BOOKS.length,
  pdfFiles: BOOKS.reduce((n, b) => n + (b.hosted?.parts.length ?? 0), 0),
  films: FILMS.length,
  filmParts: FILMS.reduce((n, f) => n + f.parts.length, 0),
  recordings: [...MUSIC_ANTHEMS, ...QASIM_TRACKS, ATTAN_CLIP].length,
  mediaBytes: WORLD_MEDIA_BYTES,
};

/** The finder entry for the fact page. It deliberately does NOT
 *  join SEARCH_INDEX — the public finder's shelves stay exactly
 *  as they were; the helper adds this page to its own held corpus
 *  when the question is about the site (see siteIntent below).
 *  Its route is the Credits page, the library's own about-door. */
export const SITE_FACTS_ENTRY: SearchEntry = {
  id: SITE_FACTS_ID,
  type: 'site',
  route: { name: 'worldCredits' },
  title: {
    en: 'About this library',
    fa: 'دربارهٔ این کتابخانه',
    ps: 'د دې کتابتون په اړه',
  },
  sub: {
    en: 'Who made this website, what it holds, and how big it is.',
    fa: 'سازندهٔ این وب‌سایت، آنچه در خود دارد و بزرگی آن.',
    ps: 'د دې وېب‌سایټ جوړوونکی، څه په کې دي او څومره لوی دی.',
  },
};

const EASTERN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const eastern = (s: string): string =>
  s.replace(/[0-9]/g, (d) => EASTERN_DIGITS[Number(d)]).replace(/,/g, '٬').replace(/\./g, '٫');

/** A whole count, grouped, in the language's own digits. */
function fmtInt(n: number, lang: Language): string {
  const grouped = Math.round(n).toLocaleString('en-US');
  return lang === 'en' ? grouped : eastern(grouped);
}

/** A decimal figure (the GB size), in the language's own digits. */
function fmtDecimal(x: number, lang: Language): string {
  const s = x.toFixed(2);
  return lang === 'en' ? s : eastern(s);
}

/**
 * The fact page's full text, in the visitor's language — what the
 * helper grounds on when the site itself is the subject. The size
 * is given in bytes AND in MB AND in GB, so a question asked in
 * any unit is answered in that unit, from the one computed total.
 */
export function siteFactsText(lang: Language): string {
  const f = SITE_FACTS;
  const bytes = fmtInt(f.mediaBytes, lang);
  const mb = fmtInt(f.mediaBytes / 1e6, lang);
  const gb = fmtDecimal(f.mediaBytes / 1e9, lang);
  if (lang === 'fa') {
    return [
      'دربارهٔ این کتابخانه — صفحهٔ واقعیت‌های خودِ کتابخانهٔ «دربارهٔ افغانستان».',
      WORLD.standalone
        ? '«دربارهٔ افغانستان» کتابخانهٔ تأییدشدهٔ داستان‌ها، آهنگ‌ها، عکس‌ها، رکوردها و تاریخ افغانستان است که در خانهٔ خودش، afghanistan.qd.je، منتشر می‌شود.'
        : '«دربارهٔ افغانستان» کتابخانهٔ تأییدشدهٔ داستان‌ها، آهنگ‌ها، عکس‌ها، رکوردها و تاریخ افغانستان است که در داخل وب‌سایت راه (RAAH) منتشر می‌شود.',
      'بنیان‌گذار آن ولی‌الله عزیز، از هراتِ افغانستان است.',
      `آنچه کتابخانه امروز در خود دارد: ${fmtInt(f.stories, lang)} داستان · ${fmtInt(f.timeline, lang)} مدخل خط زمانی · ${fmtInt(f.photos, lang)} عکس · ${fmtInt(f.records, lang)} رکورد · ${fmtInt(f.books, lang)} کتاب، میزبانی‌شده در ${fmtInt(f.pdfFiles, lang)} فایل PDF · ${fmtInt(f.films, lang)} فیلم، در ${fmtInt(f.filmParts, lang)} بخش · ${fmtInt(f.recordings, lang)} آهنگ و ضبط.`,
      `بزرگی کتابخانه: همهٔ آنچه این وب‌سایت میزبانی می‌کند — هر عکس، کتاب، فیلم و آهنگ کتابخانه — در مجموع ${bytes} بایت است؛ یعنی حدود ${mb} مگابایت، یا حدود ${gb} گیگابایت.`,
    ].join('\n');
  }
  if (lang === 'ps') {
    return [
      'د دې کتابتون په اړه — د «افغانستان په اړه» کتابتون خپله د واقعیتونو پاڼه.',
      WORLD.standalone
        ? '«افغانستان په اړه» د افغانستان د کیسو، سندرو، انځورونو، رېکارډونو او تاریخ تایید شوی کتابتون دی چې په خپل کور، afghanistan.qd.je، کې خپرېږي.'
        : '«افغانستان په اړه» د افغانستان د کیسو، سندرو، انځورونو، رېکارډونو او تاریخ تایید شوی کتابتون دی چې د راه (RAAH) وېب‌سایټ په دننه کې خپرېږي.',
      'بنسټګر یې ولی‌الله عزیز دی، د افغانستان د هرات اوسېدونکی.',
      `کتابتون نن دا لري: ${fmtInt(f.stories, lang)} کیسې · ${fmtInt(f.timeline, lang)} د وخت کرښې مدخلونه · ${fmtInt(f.photos, lang)} انځورونه · ${fmtInt(f.records, lang)} رېکارډونه · ${fmtInt(f.books, lang)} کتابونه، په ${fmtInt(f.pdfFiles, lang)} PDF فایلونو کې کوربه · ${fmtInt(f.films, lang)} فلمونه، په ${fmtInt(f.filmParts, lang)} برخو کې · ${fmtInt(f.recordings, lang)} سندرې او ثبتونه.`,
      `د کتابتون اندازه: هر څه چې دا وېب‌سایټ کوربه کوي — د کتابتون هر انځور، کتاب، فلم او سندره — ټولټال ${bytes} بایټه دي؛ یعنې شاوخوا ${mb} میګابایټه، یا شاوخوا ${gb} ګیګابایټه.`,
    ].join('\n');
  }
  return [
    'About this library — the fact page of the «About Afghanistan» library itself.',
    WORLD.standalone
      ? '«About Afghanistan» is a verified library of the stories, songs, photographs, records and history of Afghanistan, published at its own home, afghanistan.qd.je.'
      : '«About Afghanistan» is a verified library of the stories, songs, photographs, records and history of Afghanistan, published inside the RAAH website.',
    'It was founded by Waliullah Aziz, of Herat, Afghanistan.',
    `What the library holds today: ${fmtInt(f.stories, lang)} stories · ${fmtInt(f.timeline, lang)} timeline entries · ${fmtInt(f.photos, lang)} photographs · ${fmtInt(f.records, lang)} records · ${fmtInt(f.books, lang)} books, hosted as ${fmtInt(f.pdfFiles, lang)} PDF files · ${fmtInt(f.films, lang)} films, in ${fmtInt(f.filmParts, lang)} parts · ${fmtInt(f.recordings, lang)} songs and recordings.`,
    `The size of the library: everything this website hosts for it — every photograph, book, film and recording — totals ${bytes} bytes. That is about ${mb} MB, or about ${gb} GB.`,
  ].join('\n');
}

/**
 * Is this question about the SITE itself — its maker, its size,
 * its contents? Runs on the finder's folded form of the question
 * (normalizeSearchText: Latin lowercased, the Arabic-script yehs
 * and kafs folded, ZWNJ and harakat stripped), so the patterns
 * below are written in that folded form.
 *
 * 'strong' — the site is plainly the subject (the website named,
 * the creator asked for, the founder named, a size unit asked
 * with): the fact page LEADS the helper's held pages.
 * 'weak' — a counting question over the library's own shelves
 * ("how many stories…") with no site word: the fact page joins
 * only if a held-page slot is still free, so a content question's
 * pages are never pushed out by it.
 */
const STRONG_PHRASES = [
  // English
  'this site', 'this website', 'the website', 'this library', 'raah',
  'who created', 'who made', 'who built', 'who founded', 'founder',
  'created this', 'built this', 'made this', 'how big is', 'waliullah',
  // Dari (folded forms)
  'وبسایت', 'ویبسایت', 'سایت', 'سازنده', 'بنیانگذار', 'این کتابخانه',
  // Pashto (folded forms)
  'وېبسایټ', 'ویبسایټ', 'سایټ', 'جوړوونکی', 'بنسټګر',
];
const QUANTITY_WORDS = ['how many', 'number of', 'چند', 'چقدر', 'څو', 'څومره'];
const SITE_NOUNS = ['library', 'site', 'website', 'کتابخانه', 'کتابتون'];
const CONTENT_NOUNS = [
  'stories', 'story', 'photos', 'photographs', 'pictures', 'books', 'films', 'records', 'songs',
  'داستان', 'عکس', 'کتاب', 'فیلم', 'رکورد', 'کیس', 'انځور', 'کتابونه', 'فلمونه', 'سندر',
];

export function siteIntent(normalizedQuery: string): 'strong' | 'weak' | null {
  const q = normalizedQuery;
  if (!q) return null;
  const compact = q.replace(/ /g, '');
  if (compact.includes('waliullah') || compact.includes('ولیالله')) return 'strong';
  if (/(^|\s)(mb|gb|megabytes?|gigabytes?)(\s|$)/.test(q)) return 'strong';
  if (STRONG_PHRASES.some((p) => q.includes(p))) return 'strong';
  const hasQuantity = QUANTITY_WORDS.some((p) => q.includes(p));
  if (hasQuantity && SITE_NOUNS.some((p) => q.includes(p))) return 'strong';
  if (hasQuantity && CONTENT_NOUNS.some((p) => q.includes(p))) return 'weak';
  return null;
}

/**
 * Fold the fact page into the helper's held pages per the intent:
 * strong → it leads; weak → it fills a free slot only; none → the
 * finder's pages stand untouched. One home for the rule, shared
 * by the helper panel and the acceptance rigs.
 */
export function withSiteFacts(
  entries: SearchEntry[],
  intent: 'strong' | 'weak' | null,
  max = 4,
): SearchEntry[] {
  if (!intent) return entries;
  const rest = entries.filter((e) => e.id !== SITE_FACTS_ID);
  if (intent === 'strong') return [SITE_FACTS_ENTRY, ...rest].slice(0, max);
  return rest.length < max ? [...rest, SITE_FACTS_ENTRY] : rest;
}
