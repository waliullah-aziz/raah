import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { useDialogTrap } from '@/components/world/useDialogTrap';
import { useLang } from '@/lib/i18n';
import { useRouter } from '@/lib/router';
import { GALLERY, galleryItem } from '@/lib/world/gallery';
import { GALLERY_PROVINCE } from '@/lib/world/gallery-provinces';
import type { GalleryGroup, L3 } from '@/lib/world/types';
import { worldMedia } from '@/lib/world/config';
import { provinceDisplayName } from '@/lib/cities';
import { provinceDisplayEn } from '@/lib/world/taxonomy';
import { CreditLine, L, PhotoTile, useWorldMeta } from '@/components/world/bits';

const GROUPS: { id: GalleryGroup | 'all'; label: L3 }[] = [
  { id: 'all', label: { en: 'All', fa: 'همه', ps: 'ټول' } },
  { id: 'places', label: { en: 'Places', fa: 'جاها', ps: 'ځایونه' } },
  { id: 'land', label: { en: 'The Land', fa: 'سرزمین', ps: 'ځمکه' } },
  { id: 'hands', label: { en: 'Hands & Crafts', fa: 'دست‌ها و صنایع', ps: 'لاسونه او کسبونه' } },
  { id: 'people', label: { en: 'People', fa: 'مردم', ps: 'خلک' } },
  { id: 'table', label: { en: 'The Table', fa: 'سفره', ps: 'دسترخوان' } },
];

/** One-breath hook line under each group heading in the All view. */
const GROUP_HOOKS: Record<GalleryGroup, L3> = {
  places: { en: 'Minarets, citadels and old city gates', fa: 'مناره‌ها، ارگ‌ها و دروازه‌های شهر کهنه', ps: 'منارونه، ارګونه او د زاړه ښار دروازې' },
  land: { en: 'Rivers, deserts and the high passes', fa: 'رودها، بیابان‌ها و گردنه‌های بلند', ps: 'سیندونه، دښتې او لوړ کوتلونه' },
  hands: { en: 'Looms, kilns and patient hands', fa: 'دارها، کوره‌ها و دست‌های صبور', ps: 'اوبدو ماشینونه، تنورونه او صبرناک لاسونه' },
  people: { en: 'Faces from every valley', fa: 'چهره‌هایی از هر دره', ps: 'له هرې درې څخه مخونه' },
  table: { en: 'Bread, melons and green tea', fa: 'نان، خربوزه و چای سبز', ps: 'ډوډۍ، خټکي او شین چای' },
};

/**
 * The Gallery (RE-DRESS BUILD 3; redress-standard §§2, 6, 7)
 * as amended by the OWNER CORRECTIONS (2026-11-28), LAW ZERO —
 * photographs first, machinery last, and NO printed counts: the
 * depth line, the chapter-head counts and the viewer's "N of M"
 * counter are all abolished. The page opens with its H1, then
 * ONE sticky toolbar: the subjects as text tabs with the lapis
 * active state (the per-section ink is abolished — §4). Every
 * photograph is the shared Photo Tile (§7): a fixed 4:3 tile at
 * a 12px gutter, the focal crop from the photo's own data,
 * `whole` photographs contained whole on the tint, and beneath
 * it the ONE fixed label shape — title (two lines reserved) →
 * province data line (slot reserved) → the full credit (never
 * truncated, slot reserved at the corpus height). Nothing sits
 * on a photograph (ruling C4); the full caption lives in the
 * viewer. The All view chapters the collection by subject under
 * quiet chapter heads; a tab filters to one subject. Tapping a
 * tile opens the viewer sheet, its caption block in the same
 * label grammar.
 */
function PhotoPlate({
  item,
  lang,
  viewLabel,
  onOpen,
}: {
  item: (typeof GALLERY)[number];
  lang: ReturnType<typeof useLang>['lang'];
  viewLabel: string;
  onOpen: (slug: string) => void;
}) {
  const province = GALLERY_PROVINCE[item.slug];
  return (
    <button
      id={`photo-${item.slug}`}
      onClick={() => onOpen(item.slug)}
      aria-label={`${viewLabel}: ${L(item.title, lang)}`}
      className="group block w-full text-start"
    >
      <PhotoTile
        item={item}
        dataLine={province ? (lang === 'en' ? provinceDisplayEn(province) : provinceDisplayName(province, lang)) : null}
      />
    </button>
  );
}

export function GalleryPage() {
  const { lang, t } = useLang();
  const { route } = useRouter();
  useWorldMeta(`${t('world.galleryTitle')} — ${t('world.name')}`, t('world.galleryIntro'));
  const [filter, setFilter] = useState<GalleryGroup | 'all'>('all');
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  // The slug the lightbox opened on, kept past the close: the
  // trap's resolver runs after openSlug is already null again, so
  // it cannot read the slug from state at that point (deep-link
  // opens have no remembered trigger at all).
  const lastSlugRef = useRef<string | null>(null);
  useEffect(() => {
    if (openSlug) lastSlugRef.current = openSlug;
  }, [openSlug]);
  // Focus trap + return (WCAG 2.4.3 / APG Dialog, run 44): Tab stays
  // inside the lightbox; on close, focus returns to the thumbnail
  // that opened it (its id is photo-<slug>), or to the last focused
  // element when that thumbnail is gone.
  useDialogTrap(openSlug !== null, lightboxRef, (remembered) =>
    remembered && remembered.isConnected
      ? remembered
      : lastSlugRef.current
        ? document.getElementById(`photo-${lastSlugRef.current}`)
        : null,
  );

  // Deep-link landing (org file 05): a photo focus resets the filter
  // if it would hide the photograph, then opens the lightbox on it —
  // the finder result lands ON the photograph, not above the grid.
  const focus = route.name === 'worldGallery' ? route.focus : undefined;
  useEffect(() => {
    if (!focus || !focus.startsWith('photo:')) return;
    const slug = focus.slice('photo:'.length);
    if (!galleryItem(slug)) return;
    setFilter('all');
    setOpenSlug(slug);
  }, [focus]);
  const items = filter === 'all' ? GALLERY : GALLERY.filter((g) => g.group === filter);
  const openIndex = openSlug ? items.findIndex((g) => g.slug === openSlug) : -1;
  const open = openIndex >= 0 ? items[openIndex] : null;

  const step = useCallback(
    (dir: 1 | -1) => {
      if (openIndex < 0) return;
      const next = items[(openIndex + dir + items.length) % items.length];
      if (next) setOpenSlug(next.slug);
    },
    [items, openIndex]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenSlug(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, step]);

  /** A group chapter (§6): the name in quiet text, the group's
   *  one-breath hook beneath — space separates the chapters; the
   *  coloured rule died with the per-section ink (§§2, 4), and
   *  the computed count with LAW ZERO (2026-11-28). */
  const chapterHead = (g: (typeof GROUPS)[number]) => (
    <div>
      <h2 className="wt-h2 font-display text-[var(--w-ink)]">
        {g.id === 'all' ? t('world.allFilter') : L(g.label, lang)}
      </h2>
      {g.id !== 'all' ? (
        <p className="wt-small mt-3 text-[var(--w-body)]">{L(GROUP_HOOKS[g.id as GalleryGroup], lang)}</p>
      ) : null}
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      {/* Page head (§§2–3): the H1 alone — no emblem, no atlas
          number, no depth line (LAW ZERO, 2026-11-28). The intro
          line stays the page's meta description. */}
      <header>
        <h1 className="wt-h1 font-display text-[var(--w-ink)]">{t('world.galleryTitle')}</h1>
      </header>

      {/* ONE sticky toolbar (§6): the subjects as text tabs —
          words, not numbers; the counts live in the chapter
          heads. Active = lapis + its underline (the one accent,
          §4); the bar is fully opaque under the 56px chrome. */}
      <div className="no-scrollbar sticky top-14 z-30 -mx-4 mt-6 overflow-x-auto bg-[var(--w-field)] px-4 sm:-mx-6 sm:px-6 lg:top-14">
        <div className="flex gap-2 border-b border-[var(--w-rule)]" role="group" aria-label={t('world.galleryTitle')}>
          {GROUPS.map((g) => {
            const active = filter === g.id;
            return (
              <button
                key={g.id}
                onClick={() => setFilter(g.id)}
                aria-pressed={active}
                className={`wt-data flex min-h-[44px] shrink-0 items-center whitespace-nowrap px-2 w-fx ${
                  active ? '' : 'text-[var(--w-body)] hover:text-[var(--w-ink)]'
                }`}
                style={active ? { color: 'var(--w-lapis)', boxShadow: 'inset 0 -2px 0 var(--w-lapis)' } : undefined}
              >
                {g.id === 'all' ? t('world.allFilter') : L(g.label, lang)}
              </button>
            );
          })}
        </div>
      </div>

      {filter === 'all' ? (
        GROUPS.filter((g) => g.id !== 'all').map((g) => {
          const groupItems = GALLERY.filter((x) => x.group === g.id);
          if (groupItems.length === 0) return null;
          return (
            <section key={g.id} id={`gallery-group-${g.id}`} className="mt-12 scroll-mt-40 first:mt-8">
              {chapterHead(g)}
              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {groupItems.map((item) => (
                  <PhotoPlate key={item.slug} item={item} lang={lang} viewLabel={t('world.viewPhoto')} onOpen={setOpenSlug} />
                ))}
              </div>
            </section>
          );
        })
      ) : (
        <section className="mt-8">
          {chapterHead(GROUPS.find((g) => g.id === filter)!)}
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((item) => (
              <PhotoPlate key={item.slug} item={item} lang={lang} viewLabel={t('world.viewPhoto')} onOpen={setOpenSlug} />
            ))}
          </div>
        </section>
      )}

      {open ? (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={L(open.title, lang)}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-6"
          onClick={() => setOpenSlug(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-[var(--w-field)] p-4 sm:rounded-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h2 dir="auto" className="wt-h3 font-display text-[var(--w-ink)]">{L(open.title, lang)}</h2>
              <button
                onClick={() => setOpenSlug(null)}
                aria-label="Close"
                autoFocus
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--w-rule)] text-[var(--w-body)] hover:text-[var(--w-ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={worldMedia(`gallery/${open.slug}-hero.webp`)}
              alt={L(open.title, lang)}
              className="mt-4 max-h-[55vh] w-full rounded-lg object-contain"
            />
            <p className="wt-body mt-4 text-[var(--w-body)]">{L(open.note, lang)}</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <CreditLine credit={open.credit} />
              {open.credit.page ? (
                <a
                  href={open.credit.page}
                  target="_blank"
                  rel="noreferrer"
                  className="wt-data inline-flex items-center gap-1.5 text-[var(--w-lapis)] hover:underline"
                >
                  {t('world.commonsLink')}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              ) : null}
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[var(--w-rule)] pt-4">
              <button
                onClick={() => step(-1)}
                aria-label="Previous"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--w-rule)] text-[var(--w-body)] hover:text-[var(--w-ink)]"
              >
                <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
              </button>
              {/* LAW ZERO (2026-11-28): no "N of M" counter —
                  its denominator is an inventory count. The
                  prev/next targets carry the navigation alone. */}
              <button
                onClick={() => step(1)}
                aria-label="Next"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--w-rule)] text-[var(--w-body)] hover:text-[var(--w-ink)]"
              >
                <ChevronRight className="h-5 w-5 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
