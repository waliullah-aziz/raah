import { useState, type ReactNode } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import { useLang, type Language } from '@/lib/i18n';
import { useRouter } from '@/lib/router';
import { BOOKS, SHELF } from '@/lib/world/reading';
import { BOOK_FILE_BYTES } from '@/lib/world/bookFacts.generated';
import type { L3 } from '@/lib/world/types';
import { photoItem } from '@/lib/world/photoFacts';
import { worldMedia } from '@/lib/world/config';
import { CreditLine, L, focalPosition, locDigits, useWorldFocus, useWorldMeta } from '@/components/world/bits';

/** B5 (2026-11-28): a size printed from TRUE BYTES — megabytes at
 *  one decimal from a million bytes up, whole kilobytes below.
 *  The number localises; the unit word follows the page's own
 *  habit (FA writes the word out, PS keeps the Latin unit, as its
 *  standing file-meta template already does). */
function sizeLabel(bytes: number, lang: Language): string {
  if (bytes >= 1_000_000) {
    const mb = locDigits((bytes / 1_000_000).toFixed(1), lang);
    return lang === 'fa' ? `${mb} مگابایت` : `${mb} MB`;
  }
  const kb = locDigits(Math.max(1, Math.round(bytes / 1000)), lang);
  return lang === 'fa' ? `${kb} کیلوبایت` : `${kb} KB`;
}

/** The first year a book's year string names ('1842–44' → 1842,
 *  '1815 · 1839' → 1815) — the period it is shelved under. */
function firstYearOf(year: string): number {
  const m = year.match(/\d{3,4}/);
  return m ? parseInt(m[0], 10) : 0;
}

/** Period buckets by century of first publication. The head is
 *  the century's span in digits alone — a datum, not prose, so
 *  it needs no composed string in any language. */
function periodOf(year: string): { start: number; end: number } {
  const start = Math.floor(firstYearOf(year) / 100) * 100;
  return { start, end: start + 99 };
}

/** The cover line twelve of the fourteen books share verbatim
 *  (placement pass, W-19): printed once under the grid, never
 *  repeated on every card. Book-specific lines stay on their card. */
const GENERIC_COVER_CREDIT: L3 = { en: "Cover: the book's own title page, from the hosted scan · Public domain", fa: 'جلد: صفحهٔ عنوانِ خودِ کتاب، از اسکنِ میزبانی‌شده · مالکیت عمومی', ps: 'پوښ: د کتاب خپله سرپاڼه، له کوربه شوي سکین څخه · عامه ملکیت' };
import { Reveal } from '@/components/Reveal';
import { Ltr } from '@/components/Ltr';

/**
 * The Reading Room — REDESIGN BUILD 4 (Night Atlas standard §6.8),
 * RE-DRESSED by RE-DRESS BUILD 4 (redress-standard §§2–8): a
 * bibliography, not an app store. The page opens with H1 + the
 * promise line as its Lead (the medallion and the atlas number
 * are deleted, §§5/6/8; the aggregate depth line with them, by
 * LAW ZERO 2026-11-28), then two chapters under Chapter Heads
 * that are type + space — Books and Periodicals & Archives.
 *
 * Books are Book Plates: the real cover on the plinth (natural
 * ratio, centred on the field — the blue gradient field stays
 * deleted, and the plinth's hairline is deleted with the re-dress:
 * space separates, §2), then the label in bibliographic order:
 * title → author → why-read → a data line (year · the set's
 * computed pages and weight in the corpus's own file-meta
 * template — on Afghan bandwidth, honesty about weight IS
 * design) → the hosted parts as text rows separated by space
 * (§2's first means; the per-row icon is deleted, §5) → the
 * source copies as text links. Periodicals
 * are Periodical Plates: the subject photograph at the grid's
 * one ratio (4:3, focal crop, §7) with its label beneath, and
 * the year as a datum in the plate's data line — never a chip
 * on the photograph (ruling C4). Real magazine covers are never
 * hosted (copyright) — subject photos only, as before.
 *
 * Behaviour is byte-identical to the shipped room: the hosted
 * part links, the archive.org / Gutenberg source links (with the
 * owner-steered chrome localisation of their source names), the
 * `book-${slug}` deep-link ids and the focus landing.
 *
 * G1 (Books II, library-research/35 + manifest 40): the shelf now
 * also holds the 41 verified works of the second-gigabyte harvest
 * and two link-only works that are still in copyright (Sykes 1940,
 * Adamec 1972–85). A link-only work shows no cover (no hosted scan
 * exists), no file-meta line (nothing is hosted, so no invented
 * zeros), and its rights line in place of "Read it free · Public
 * domain" — it is read at its source links.
 *
 * BIG CHANGE WAVE B5 (2026-11-28): the room gains its own search
 * (title / author / year), the books stand grouped by period
 * (century heads in digits), hosted vs link-only is unmistakable
 * at a glance (a status line under every author), and every
 * printed size is formatted from the file's TRUE BYTES
 * (bookFacts.generated.ts) — the hand-carried `mb` field no
 * longer reaches the page.
 */
export function ReadingPage() {
  const { lang, t } = useLang();
  const { route } = useRouter();
  useWorldFocus(route.name === 'worldReading' ? route.focus : undefined);
  useWorldMeta(`${t('world.readingTitle')} — ${t('world.name')}`, t('world.readingIntro'));
  // OWNER STEERING (2026-11-27): the source names inside link
  // labels are CHROME and localise with the page; the works' own
  // titles stay exactly as written.
  const chromeLabel = (label: string) =>
    label.split('Internet Archive').join(t('world.sourceIA')).split('Project Gutenberg').join(t('world.sourcePG'));

  /* OWNER CORRECTIONS (2026-11-28), LAW ZERO: the depth line
   * that stood here — the books counted, plus the whole shelf's
   * aggregate pages and megabytes — is abolished. Each book's OWN
   * file meta (its pages, its weight) is that book's intrinsic
   * fact and stays on its card below. */

  /* B5 (2026-11-28): the room is searchable (title, author, year)
     and the books stand grouped by period. While a query runs,
     both chapters filter flat; at rest, the books group under
     century heads. */
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const bookMatches = (b: (typeof BOOKS)[number]) =>
    !q || `${b.title} ${b.author} ${b.year}`.toLowerCase().includes(q);
  const shelfMatches = (s: (typeof SHELF)[number]) =>
    !q || `${s.title} ${s.byline} ${s.year}`.toLowerCase().includes(q);
  const shownBooks = BOOKS.filter(bookMatches);
  const shownShelf = SHELF.filter(shelfMatches);
  const periods = [...new Map(BOOKS.map((b) => {
    const p = periodOf(b.year);
    return [`${p.start}`, p] as const;
  })).values()].sort((a, b) => a.start - b.start);

  /** A chapter head (re-dress §§2/8): the name in text, then
   *  space — the 2 px rule in the section ink is deleted, and
   *  the computed count that shared the head is abolished by
   *  LAW ZERO (2026-11-28). */
  const chapterHead = (name: ReactNode, line?: string) => (
    <div>
      <h2 className="wt-h2 font-display text-[var(--w-ink)]">{name}</h2>
      {line ? <p className="wt-small mt-3 text-[var(--w-body)]">{line}</p> : null}
    </div>
  );

  /** One Book Plate (B5 form, 2026-11-28): cover, then the label
   *  in bibliographic order — title → author → the AT-A-GLANCE
   *  status (hosted here, or read at the source library) → why →
   *  the data line (year · the set's pages and TRUE-BYTE size) →
   *  the hosted parts as rows, each printing its OWN size from
   *  its own bytes → the source copies → the rights line. A
   *  link-only work shows no cover, no file meta, no part rows —
   *  nothing is hosted, so no invented zeros. */
  const bookArticle = (book: (typeof BOOKS)[number], i: number) => {
    const pages = book.hosted?.parts.reduce((m, p) => m + p.pages, 0) ?? 0;
    const totalBytes = book.hosted?.parts.reduce((m, p) => m + (BOOK_FILE_BYTES[p.file] ?? 0), 0) ?? 0;
    return (
      <Reveal key={book.slug} delay={Math.min(i % 6, 5) * 45}>
        <article id={`book-${book.slug}`} className="flex h-full scroll-mt-40 flex-col">
          {book.cover ? (
            <div className="pb-6">
              <img
                src={worldMedia(book.cover)}
                alt={book.title}
                loading="lazy"
                className="mx-auto h-48 w-auto max-w-full object-contain"
              />
            </div>
          ) : null}
          {book.coverCredit && book.coverCredit.en !== GENERIC_COVER_CREDIT.en ? (
            <p className="wt-credit pt-2 text-[var(--w-data)]">{L(book.coverCredit, lang)}</p>
          ) : null}
          <div className="flex flex-1 flex-col pt-4">
            <h3 dir="auto" className="wt-card font-display text-[var(--w-ink)]">{book.title}</h3>
            <p className="wt-small mt-1 text-[var(--w-body)]">{book.author}</p>
            {book.hosted ? (
              <p className="wt-data mt-2 text-[var(--w-lapis)]">{t('world.readingHosted')}</p>
            ) : (
              <p className="wt-data mt-2 text-[var(--w-data)]">{t('world.readingLinkOnly')}</p>
            )}
            <p className="wt-data mt-4 text-[var(--w-data)]">{t('world.whyRead')}</p>
            <p className="wt-small mt-2 flex-1 text-[var(--w-body)]">{L(book.why, lang)}</p>
            {book.note ? (
              <p className="wt-small mt-2 italic text-[var(--w-data)]">{L(book.note, lang)}</p>
            ) : null}
            <p className="wt-data mt-4 text-[var(--w-data)]">
              <Ltr>{book.year}</Ltr>
              {book.hosted ? (
                <>
                  {' · '}
                  {t('world.bookFileMetaBytes', {
                    size: sizeLabel(totalBytes, lang),
                    pages: locDigits(pages, lang),
                  })}
                </>
              ) : null}
            </p>
            {book.hosted ? (
              <>
                <p className="wt-data mt-4 text-[var(--w-data)]">{t('world.readHere')}</p>
                <div>
                  {book.hosted.parts.map((part) => (
                    <a
                      key={part.file}
                      href={worldMedia(part.file)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex min-h-[44px] items-center gap-3 py-3"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="wt-small block font-semibold text-[var(--w-ink)]">
                          {L(part.label, lang)}
                        </span>
                        <span className="wt-data block text-[var(--w-data)]">
                          {t('world.bookFileMetaBytes', {
                            size: sizeLabel(BOOK_FILE_BYTES[part.file] ?? 0, lang),
                            pages: locDigits(part.pages, lang),
                          })}
                        </span>
                      </span>
                    </a>
                  ))}
                </div>
              </>
            ) : null}
            {book.hosted ? (
              <p className="wt-data mt-4 text-[var(--w-data)]">{t('world.sourceCopy')}</p>
            ) : null}
            <div className="flex flex-wrap gap-x-4">
              {book.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="wt-data inline-flex min-h-[44px] items-center gap-1.5 text-[var(--w-lapis)] hover:underline"
                >
                  {chromeLabel(link.label)}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              ))}
            </div>
            {book.rightsNote ? (
              <p className="wt-data mt-2 text-[var(--w-data)]">{L(book.rightsNote, lang)}</p>
            ) : (
              <p className="wt-data mt-2 text-[var(--w-data)]">{t('world.readAt')} · Public domain</p>
            )}
          </div>
        </article>
      </Reveal>
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      {/* Page head (re-dress §§3/6): H1 + the promise line as
          the Lead. No aggregate depth line (LAW ZERO). */}
      <header>
        <h1 className="wt-h1 font-display text-[var(--w-ink)]">{t('world.readingTitle')}</h1>
        <p className="wt-lead mt-4 max-w-2xl text-[var(--w-body)]">{t('world.readingIntro')}</p>
      </header>

      {/* ——— Chapter: the Books (§5.6) ——— */}
      <section className="mt-12" aria-label={t('world.booksHeading')}>
        {chapterHead(t('world.booksHeading'))}
        {/* B5: the room's own search line — title, author or year. */}
        <div className="mt-8 max-w-xl">
          <label htmlFor="reading-search" className="wt-data text-[var(--w-data)]">
            {t('world.readingSearchLabel')}
          </label>
          <div className="relative mt-2">
            <Search className="pointer-events-none absolute top-1/2 start-1 h-5 w-5 -translate-y-1/2 text-[var(--w-data)]" aria-hidden />
            <input
              id="reading-search"
              type="text"
              inputMode="search"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('world.readingSearchPlaceholder')}
              className="wt-body w-full rounded-none border-0 border-b border-[var(--w-rule-strong)] bg-transparent py-3 pe-4 ps-10 text-[var(--w-ink)] placeholder:text-[var(--w-data)] focus:border-[var(--w-lapis)] focus:shadow-[inset_0_-1px_0_0_var(--w-lapis)] focus:outline-none"
            />
          </div>
        </div>
        {q ? (
          <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2">
            {shownBooks.map((book, i) => bookArticle(book, i))}
          </div>
        ) : (
          periods.map((period) => (
            <div key={period.start} className="mt-10">
              <h3 className="wt-data text-[var(--w-data)]">
                <Ltr>{locDigits(`${period.start}–${period.end}`, lang)}</Ltr>
              </h3>
              <div className="mt-6 grid gap-x-6 gap-y-12 sm:grid-cols-2">
                {BOOKS.filter((b) => periodOf(b.year).start === period.start).map((book, i) => bookArticle(book, i))}
              </div>
            </div>
          ))
        )}
        <p className="wt-credit mt-6 text-[var(--w-data)]">{L(GENERIC_COVER_CREDIT, lang)}</p>
      </section>

      {/* ——— Chapter: Periodicals & Archives (§5.7) ——— */}
      <section className="mt-16 pb-4" aria-label={t('world.shelfTitle')}>
        {chapterHead(t('world.shelfTitle'), t('world.shelfIntro'))}
        <p className="wt-data mt-3 text-[var(--w-data)]">{t('world.shelfNote')}</p>
        <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {shownShelf.map((item, i) => (
            <Reveal key={item.slug} delay={Math.min(i % 6, 5) * 45}>
              <article id={`book-${item.slug}`} className="flex h-full scroll-mt-40 flex-col">
                {/* The card's FACE (owner steering, 2026-11-27): a
                    licence-clean photograph OF the piece's subject —
                    never the magazine's own cover. REDESIGN BUILD 4:
                    the year chip comes OFF the photograph (ruling
                    C4); the year is a datum in the label beneath. */}
                {(() => {
                  const banner = photoItem(item.banner);
                  return banner ? (
                    <figure>
                      <img
                        src={worldMedia(`gallery/${item.banner}-card.webp`)}
                        alt={L(banner.title, lang)}
                        loading="lazy"
                        style={{ objectPosition: focalPosition(item.banner) }}
                        className="aspect-[4/3] w-full rounded-lg object-cover"
                      />
                      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pt-2">
                        <span className="wt-small min-w-0 text-[var(--w-body)]">{L(banner.title, lang)}</span>
                        <CreditLine credit={banner.credit} />
                      </figcaption>
                    </figure>
                  ) : null;
                })()}
                <div className="flex flex-1 flex-col pt-4">
                  {/* A9 (2026-11-28): dir="auto" — the Sports
                      Illustrated title («…Ride, Omar!») printed
                      its closing punctuation on the wrong side in
                      RTL before this isolation. */}
                  <h3 dir="auto" className="wt-card font-display text-[var(--w-ink)]">{item.title}</h3>
                  <p className="wt-data mt-2 text-[var(--w-data)]">
                    {item.byline} · <Ltr>{item.date}</Ltr> · <Ltr>{item.year}</Ltr>
                  </p>
                  <p className="wt-small mt-2 flex-1 text-[var(--w-body)]">{L(item.line, lang)}</p>
                  {item.links.length > 0 ? (
                    <div className="flex flex-wrap gap-x-4">
                      {item.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="wt-data inline-flex min-h-[44px] items-center gap-1.5 text-[var(--w-lapis)] hover:underline"
                        >
                          {chromeLabel(link.label)}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="wt-data mt-3 text-[var(--w-data)]">{t('world.shelfNoLink')}</p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
