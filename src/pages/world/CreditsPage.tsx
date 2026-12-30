import { useLang } from '@/lib/i18n';
import { STORY_CARDS } from '@/lib/world/index';
import { GALLERY } from '@/lib/world/gallery';
import { MUSIC_ANTHEMS, ATTAN_CLIP, QASIM_TRACKS, HINDU_KUSH_VIDEO } from '@/lib/world/media';
import { FILMS } from '@/lib/world/films';
import { BOOKS } from '@/lib/world/reading';
import { MAP_DATA_CREDITS } from '@/lib/world/mapData';
import { L, useWorldMeta } from '@/components/world/bits';
import { Ltr } from '@/components/Ltr';

/**
 * Credits (architecture §3.6): every photograph, recording and film
 * in the world, listed with its maker, its licence and its source
 * page — including the photograph inside the share image.
 *
 * Placement pass (W-01/02/03): ONE row anatomy for every section —
 * a flush divided list, the title line, the credit line under it,
 * one indent (px-4 py-3). No per-row icon: the row's source is a
 * text link naming the source itself. Sticky group chips (§10) make
 * the 500-row gallery list jumpable instead of endless.
 */
export function CreditsPage() {
  const { lang, t } = useLang();
  useWorldMeta(`${t('world.creditsPageTitle')} — ${t('world.name')}`, t('world.creditsIntro'));
  const heroItem = GALLERY.find((g) => g.slug === 'band-e-amir-pano');

  /* OWNER CORRECTIONS (2026-11-28), audit A7: the listen group
   * rides MUSIC_ANTHEMS — the Music page's own anthem shelf —
   * not ANTHEM_TRACKS (the anthem STORY's four-track player).
   * Two anthems that play on the Music page and the map's
   * country panel (the 1973 republic anthem and the 1978–92
   * rendering) previously had NO credit row anywhere. */
  const tracks = [...QASIM_TRACKS, ...MUSIC_ANTHEMS, ATTAN_CLIP];
  /* LAW ZERO (2026-11-28): the groups carry no counts — the
   * count field and the head's count span are abolished. The
   * books group is audit A7's second fix: the Reading Room's
   * works previously had no credit family on this page at all. */
  const groups: { key: string; title: string }[] = [
    { key: 'gallery', title: t('world.galleryTitle') },
    { key: 'stories', title: t('world.shelfStories') },
    { key: 'listen', title: t('world.listenTitle') },
    { key: 'watch', title: t('world.watchTitle') },
    /* The Living Map's data sources (map study credit law: the
       map's credits travel like every other asset's). */
    { key: 'mapdata', title: t('world.mapTitle') },
    { key: 'books', title: t('world.booksHeading') },
    ...(heroItem ? [{ key: 'hero', title: t('world.heroCredit') }] : []),
  ];
  const jump = (key: string) => {
    document.getElementById(`credits-${key}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const sourceName = (page: string): string => {
    if (page.includes('commons.wikimedia.org')) return 'Wikimedia Commons';
    if (page.includes('archive.org')) return 'Internet Archive';
    try {
      return new URL(page).hostname.replace(/^www\./, '');
    } catch {
      return page;
    }
  };
  const sourceLink = (page: string) =>
    page ? (
      <a
        href={page}
        target="_blank"
        rel="noreferrer"
        aria-label={t('world.commonsLink')}
        className="wt-data text-[var(--w-lapis)] hover:underline"
      >
        {sourceName(page)}
      </a>
    ) : null;

  /* Token pass (REDESIGN BUILD 5): the Placement Pass anatomy
   * stands — one flush list per group — but the rounded box is
   * gone, and every line rides a type token. RE-DRESS BUILD 4
   * (§2): the lists' frame AND their row rules are deleted —
   * this page is nothing but lists, and §2 separates by space
   * first: each credit is a name line + a credit line, and the
   * rows' own padding is the separator (the hairline audit
   * counts every ruled row in the viewport; a credits page
   * ruled row by row would be all lines). */
  const listCls = 'mt-4';
  const rowCls = 'px-4 py-3';
  const titleCls = 'wt-card block text-[var(--w-ink)]';
  const head = (g: { key: string; title: string }) => (
    <h2 className="wt-h2 font-display text-[var(--w-ink)]">{g.title}</h2>
  );

  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 sm:px-6">
      {/* The page head (RE-DRESS BUILD 4): the title at the H1
          token, like every other page head — it borrowed the
          section-heading size before the re-dress. */}
      <header>
        <h1 className="wt-h1 font-display text-[var(--w-ink)]">{t('world.creditsPageTitle')}</h1>
        <p className="wt-body mt-2 max-w-2xl text-[var(--w-body)]">{t('world.creditsIntro')}</p>
      </header>

      {/* §10 group jump chips — the SectionsOverview pattern */}
      {/* §4.6 (BUILD 5): the jump bar as Data-style text tabs —
          words only. */}
      <div className="no-scrollbar sticky top-14 z-30 -mx-4 overflow-x-auto bg-[var(--w-field)] px-4 sm:-mx-6 sm:px-6 lg:top-14">
        <div className="flex gap-2 border-b border-[var(--w-rule)]">
          {groups.map((g) => (
            <button
              key={g.key}
              type="button"
              onClick={() => jump(g.key)}
              className="wt-data inline-flex min-h-[44px] shrink-0 items-center px-1 text-[var(--w-data)] w-fx hover:text-[var(--w-ink)]"
            >
              {g.title}
            </button>
          ))}
        </div>
      </div>

      <section id="credits-gallery" className="mt-8 scroll-mt-40">
        {head(groups[0])}
        <ul className={listCls}>
          {GALLERY.map((item) => (
            <li key={item.slug} className={rowCls}>
              <span className="wt-small block text-[var(--w-ink)]" style={{ fontWeight: 600 }}>{L(item.title, lang)}</span>
              <span className="wt-credit mt-1 block text-[var(--w-credit)]">
                {item.credit.author} · {item.credit.license} · {sourceLink(item.credit.page)}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="credits-stories" className="mt-12 scroll-mt-40">
        {head(groups[1])}
        <ul className={listCls}>
          {STORY_CARDS.map((card) => (
            <li key={card.slug} className={rowCls}>
              <span className={titleCls}>{L(card.title, lang)}</span>
              <span className="wt-small mt-1 block text-[var(--w-body)]">
                {card.plate
                  ? `${card.photoCredit.author} · ${card.photoCredit.license}`
                  : t('world.photoBy', { author: card.photoCredit.author, license: card.photoCredit.license })}
                {card.photoCredit.page ? <> · {sourceLink(card.photoCredit.page)}</> : null}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="credits-listen" className="mt-12 scroll-mt-40">
        {head(groups[2])}
        <ul className={listCls}>
          {tracks.map((track) => (
            <li key={track.slug} className={rowCls}>
              <span className={titleCls}>
                {L(track.title, lang)} — {L(track.performer, lang)}
              </span>
              <span className="wt-small mt-1 block text-[var(--w-body)]">{track.rights}</span>
              {track.page ? (
                <span className="mt-1 block">{sourceLink(track.page)}</span>
              ) : null}
            </li>
          ))}
        </ul>
      </section>

      <section id="credits-watch" className="mt-12 scroll-mt-40">
        {head(groups[3])}
        <ul className={listCls}>
          <li className={rowCls}>
            <span className={titleCls}>
              {HINDU_KUSH_VIDEO.credit.author} · {HINDU_KUSH_VIDEO.credit.license}
            </span>
            <span className="wt-small mt-1 block text-[var(--w-body)]">{HINDU_KUSH_VIDEO.rights}</span>
            <span className="mt-1 block">{sourceLink(HINDU_KUSH_VIDEO.credit.page)}</span>
          </li>
          {FILMS.map((film) => (
            <li key={film.slug} className={rowCls}>
              <span dir="auto" className={titleCls}>
                {L(film.title, lang)} — {film.maker} ({film.year})
              </span>
              <span className="wt-small mt-1 block text-[var(--w-body)]">{film.rights}</span>
              <span className="mt-1 block">{sourceLink(film.credit.page)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="credits-mapdata" className="mt-12 scroll-mt-40">
        {head(groups.find((g) => g.key === 'mapdata')!)}
        <ul className={listCls}>
          {MAP_DATA_CREDITS.map((row) => (
            <li key={row.name} className={rowCls}>
              <span className={titleCls}>{row.name}</span>
              <span className="wt-small mt-1 block text-[var(--w-body)]">{row.credit}</span>
              <span className="mt-1 block">{sourceLink(row.page)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Audit A7: the books family — every Reading Room work
          with its author and its own source links (the same
          links its book card prints). */}
      <section id="credits-books" className="mt-12 scroll-mt-40">
        {head(groups.find((g) => g.key === 'books')!)}
        <ul className={listCls}>
          {BOOKS.map((book) => (
            <li key={book.slug} className={rowCls}>
              <span dir="auto" className={titleCls}>
                {book.title} — {book.author}
              </span>
              <span className="mt-1 flex flex-wrap gap-x-3">
                {book.links.map((link) => (
                  <span key={link.url}>{sourceLink(link.url)}</span>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {heroItem ? (
        <section id="credits-hero" className="mt-12 scroll-mt-40">
          {head(groups[groups.length - 1])}
          <ul className={listCls}>
            <li className={rowCls}>
              <p className="wt-small text-[var(--w-body)]">
                <Ltr>/world/og-world.jpg</Ltr> — {L(heroItem.title, lang)}:{' '}
                {t('world.photoBy', { author: heroItem.credit.author, license: heroItem.credit.license })} ·{' '}
                {sourceLink(heroItem.credit.page)}
              </p>
            </li>
          </ul>
        </section>
      ) : null}
    </div>
  );
}
