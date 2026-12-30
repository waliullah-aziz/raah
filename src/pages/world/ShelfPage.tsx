import { useLang } from '@/lib/i18n';
import { TIMELINE } from '@/lib/world/timeline';
import { doorById, storiesOfDoor } from '@/lib/world/cards';
import type { GalleryGroup, ShelfId } from '@/lib/world/types';
import { GALLERY } from '@/lib/world/gallery';
import { GALLERY_PROVINCE } from '@/lib/world/gallery-provinces';
import { provinceDisplayName } from '@/lib/cities';
import { provinceDisplayEn } from '@/lib/world/taxonomy';
import { BOOKS } from '@/lib/world/reading';
import { L, PhotoTile, SectionHeading, StoryCard, WLink, useWorldMeta } from '@/components/world/bits';
import { MusicPage } from './MusicPage';
import { NotFoundPage } from './NotFoundPage';

const DOOR_GALLERY_GROUP: Record<string, GalleryGroup> = {
  places: 'places',
  people: 'people',
  land: 'land',
  hands: 'hands',
};

const SHELF_TITLE: Record<ShelfId, 'world.shelfStories' | 'world.shelfGallery' | 'world.shelfListen' | 'world.shelfRead' | 'world.shelfFacts'> = {
  stories: 'world.shelfStories',
  gallery: 'world.shelfGallery',
  listen: 'world.shelfListen',
  reading: 'world.shelfRead',
  facts: 'world.shelfFacts',
};

/**
 * A shelf (architecture §2.3): one kind of thing, from one door,
 * gathered whole — the door's stories, its gallery slice, its
 * recordings, its books, or its facts.
 */
export function ShelfPage({ doorId, shelfId }: { doorId: string; shelfId: string }) {
  const { lang, t } = useLang();
  const door = doorById(doorId);
  const shelf = (['stories', 'gallery', 'listen', 'reading', 'facts'] as ShelfId[]).includes(shelfId as ShelfId)
    ? (shelfId as ShelfId)
    : 'stories';
  useWorldMeta(
    door ? `${t(SHELF_TITLE[shelf])} — ${L(door.name, lang)} — ${t('world.name')}` : t('world.name')
  );
  if (!door) {
    return <NotFoundPage />;
  }
  // The listen shelf IS the Music page now (world-order pass, S5-4):
  // the canonical shelf renders at its own address, and this older
  // address serves the same room rather than a second, different
  // shelf hiding behind the Hands door.
  if (shelf === 'listen') {
    return <MusicPage />;
  }
  const stories = storiesOfDoor(door.id);
  const group = DOOR_GALLERY_GROUP[door.id];
  const galleryItems = group ? GALLERY.filter((g) => g.group === group) : GALLERY;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      <p className="wt-data text-[var(--w-data)]">{L(door.name, lang)}</p>
      <div className="mt-1">
        <SectionHeading>{t(SHELF_TITLE[shelf])}</SectionHeading>
      </div>

      {shelf === 'stories' ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((card) => (
            <StoryCard key={card.slug} card={card} />
          ))}
        </div>
      ) : null}

      {shelf === 'gallery' ? (
        <>
          {/* LAW ZERO (2026-11-28): the shelf's count line is
              abolished — the grid itself is the shelf. */}
          {/* RE-DRESS BUILD 4 (§7): the shelf's photographs ride
              the ONE PhotoTile anatomy — fixed 4:3, focal crop,
              `whole` contained, the fixed label — exactly as the
              gallery and the province pages render them. The
              hand-rolled tile (with its clamp-breaking
              `line-clamp-2 block` title) is deleted. */}
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {galleryItems.map((item) => {
              const province = GALLERY_PROVINCE[item.slug];
              return (
                <WLink
                  key={item.slug}
                  to={{ name: 'worldGallery' }}
                  className="group block text-start"
                >
                  <PhotoTile
                    item={item}
                    dataLine={province ? (lang === 'en' ? provinceDisplayEn(province) : provinceDisplayName(province, lang)) : null}
                  />
                </WLink>
              );
            })}
          </div>
        </>
      ) : null}

      {shelf === 'reading' ? (
        <>
          {/* LAW ZERO (2026-11-28): the shelf's count line is
              abolished — the grid itself is the shelf. */}
          {/* Book cells (RE-DRESS BUILD 4, §2): year as data →
              title → author → why, separated by the grid's space —
              the per-cell top hairline is deleted. */}
          <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {BOOKS.map((book) => (
              <WLink
                key={book.slug}
                to={{ name: 'worldReading' }}
                className="group block text-start"
              >
                <span className="wt-data block text-[var(--w-data)]">{book.year}</span>
                <span dir="auto" className="wt-card mt-2 block text-[var(--w-ink)] group-hover:underline">{book.title}</span>
                <span className="wt-small mt-1 block text-[var(--w-body)]">{book.author}</span>
                <span className="wt-small mt-2 block text-[var(--w-body)]">{L(book.why, lang)}</span>
              </WLink>
            ))}
          </div>
        </>
      ) : null}

      {shelf === 'facts' ? (
        /* One facts semantics for every door (bank 49 Step 2): the
           facts shelf IS the timeline — the split where the story
           door showed the timeline and the other doors showed the
           glance table is gone. Rows on the timeline anatomy
           (BUILD 5): the date as data, the title at Card, the
           line as Small. */
        <ol className="mt-8">
          {TIMELINE.map((entry, i) => (
            <li key={i} id={`timeline-${i}`} className="flex gap-4 scroll-mt-28 border-b border-[var(--w-rule)] py-4">
              <span className="wt-data w-28 shrink-0 text-[var(--w-data)]">{L(entry.when, lang)}</span>
              <span>
                <span className="wt-card block text-[var(--w-ink)]">{L(entry.title, lang)}</span>
                <span className="wt-small mt-1 block text-[var(--w-body)]">{L(entry.line, lang)}</span>
              </span>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
