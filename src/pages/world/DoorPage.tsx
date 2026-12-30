import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLang, routeArrow } from '@/lib/i18n';
import { useRouter, type RouteState } from '@/lib/router';
import { DOORS, ERAS } from '@/lib/world/doors';
import { TIMELINE } from '@/lib/world/timeline';
import { doorById, storiesOfDoor } from '@/lib/world/cards';
import type { EraId, GalleryGroup, StoryCardData } from '@/lib/world/types';
import { PHOTO_FACTS } from '@/lib/world/photoFacts.generated';
import { BOOKS } from '@/lib/world/reading';
import { QASIM_TRACKS } from '@/lib/world/media';
import { RULERS_STRIP } from '@/lib/world/rulers';
import { ROLES, roleName } from '@/lib/world/taxonomy';
import { SECTION_CARDS, SECTION_GROUPS } from '@/lib/world/sections';
import { worldMedia } from '@/lib/world/config';
import {
  AudioBlock,
  CreditLine,
  L,
  PendingChip,
  StoryCard,
  StoryRow,
  WLink,
  focalPosition,
  locDigits,
  useWorldFocus,
  useWorldMeta,
} from '@/components/world/bits';
import { NotFoundPage } from './NotFoundPage';

const DOOR_GALLERY_GROUP: Record<string, GalleryGroup> = {
  places: 'places',
  people: 'people',
  land: 'land',
  hands: 'hands',
};

const ERA_ORDER: EraId[] = ['ancient', 'greek', 'buddhist', 'golden', 'timurid', 'modern', 'living'];

/**
 * A door landing (RE-DRESS BUILD 2; redress-standard §§2–3, §7) —
 * a chapter of the library that opens plainly: H1 + the door's
 * line as a Lead (the depth line of computed counts is abolished
 * by LAW ZERO, 2026-11-28) — then the lead story (§7 large card). Shelves
 * follow in two densities, in order: the first shelf in story
 * cards, deeper shelves in rows, every shelf under a Chapter Head
 * that is type + space only — no rules, no medallions, no atlas
 * numbers, no per-door ink (the door inks are abolished, §4). The
 * people door splits into Lives (role shelves, with the Rulers
 * strip at their head) and Peoples & Ways; the story and places
 * doors break their grids with era subheads. A preview of each
 * shelf and the way onward close the page. No dead ends.
 */
export function DoorPage({ doorId }: { doorId: string }) {
  const { lang, t } = useLang();
  const { route } = useRouter();
  const door = doorById(doorId);
  const focus = route.name === 'worldDoor' ? route.focus : undefined;
  useWorldFocus(focus);
  useWorldMeta(
    door ? `${L(door.name, lang)} — ${t('world.name')}` : t('world.name'),
    door ? L(door.line, lang) : undefined
  );
  if (!door || !['story', 'places', 'people', 'land', 'hands'].includes(door.id)) {
    return <NotFoundPage />;
  }
  const stories = storiesOfDoor(door.id);
  const [lead, ...rest] = stories;
  const group = DOOR_GALLERY_GROUP[door.id];
  /* Dedupe law (placement pass, R-04/05/06): the gallery preview never
   * repeats a photograph the page's own story cards already show —
   * skip every slug a story on this page uses, then take four. */
  const usedPhotos = new Set(stories.map((s) => s.photo));
  const galleryPreview = group
    ? PHOTO_FACTS.filter((g) => g.group === group && !usedPhotos.has(g.slug)).slice(0, 4)
    : [];
  const factsPreview = TIMELINE.slice(0, 3);
  const others = DOORS.filter((d) => d.id !== door.id);
  const arrow = routeArrow(lang) === '→' ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />;
  const shelfBtn = (shelf: string, label: string) => (
    <WLink
      to={{ name: 'worldShelf', door: door.id, shelf } as RouteState}
      className="wt-data inline-flex min-h-[44px] items-center gap-1 text-[var(--w-lapis)] hover:underline"
    >
      {label}
      {arrow}
    </WLink>
  );
  const pageBtn = (to: RouteState, label: string) => (
    <WLink to={to} className="wt-data inline-flex min-h-[44px] items-center gap-1 text-[var(--w-lapis)] hover:underline">
      {label}
      {arrow}
    </WLink>
  );

  /* OWNER CORRECTIONS (2026-11-28), LAW ZERO: the depth line
   * (the door's stories + photographs, computed) is abolished,
   * and with it every chapter-head count on this page. */

  /** A Chapter Head (RE-DRESS BUILD 2, §2): the name alone —
   *  separation is the space the caller gives the section.
   *  Sub-heads (role shelves) step down to H3. */
  const ChapterHead = ({
    title,
    sub = false,
    pending = false,
  }: {
    title: string;
    sub?: boolean;
    pending?: boolean;
  }) => (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
      {sub ? (
        <h3 className="wt-h3 font-display text-[var(--w-ink)]">{title}</h3>
      ) : (
        <h2 className="wt-h2 font-display text-[var(--w-ink)]">{title}</h2>
      )}
      {pending ? <PendingChip /> : null}
    </div>
  );

  /* Three densities, in order (§6.4): the first story shelf on the
   * page renders as plates; every deeper shelf renders as rows. */
  let shelvesSeen = 0;
  const nextDensity = (): 'cards' | 'rows' => (shelvesSeen++ === 0 ? 'cards' : 'rows');
  const storyShelf = (cards: StoryCardData[], density: 'cards' | 'rows') =>
    density === 'cards' ? (
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <StoryCard key={card.slug} card={card} />
        ))}
      </div>
    ) : (
      <div className="mt-2">
        {cards.map((card) => (
          <StoryRow key={card.slug} card={card} />
        ))}
      </div>
    );

  /** Era subheads (bank 49 Step 2): one shelf per era, in era order,
   *  anchored era-<id> — now plain Chapter Heads, the first in
   *  plates and the rest in rows. */
  const eraShelves = (cards: StoryCardData[]) =>
    ERA_ORDER.map((eraId) => {
      const inEra = cards.filter((c) => c.eraId === eraId);
      if (inEra.length === 0) return null;
      const density = nextDensity();
      return (
        <section key={eraId} id={`era-${eraId}`} aria-label={L(ERAS[eraId], lang)} className="mt-12 scroll-mt-28">
          <ChapterHead title={L(ERAS[eraId], lang)} />
          {storyShelf(inEra, density)}
        </section>
      );
    });

  /** The Rulers strip (bank 49 Step 6, org file 03): the accession
   *  line 1747 → today as one horizontal shelf at the head of Lives —
   *  exactly the file's 23 rows, completion rows included. RE-DRESS
   *  BUILD 2 dress: a plain head (the name alone), the hook, then
   *  the shelf of text cells — accession, name, reign, all in the
   *  ink and data greys; the medallion and the ink rules are gone. */
  const rulersDef = SECTION_CARDS.find((c) => c.id === 'rulers')!;
  const rulersStrip = (
    <section id="rulers" aria-label={rulersDef.name![lang] || rulersDef.name!.en} className="mt-12 scroll-mt-28">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <h2 className="wt-h2 font-display text-[var(--w-ink)]">
          {rulersDef.name![lang] || rulersDef.name!.en}
        </h2>
        {lang !== 'en' ? <PendingChip /> : null}
      </div>
      <p className="wt-small mt-3 max-w-2xl text-[var(--w-body)]">
        {rulersDef.hook[lang] || rulersDef.hook.en}
      </p>
      {/* Rulers strip (motion-0014 L6/L14, run 52): a snap reel — cards
          land whole, never mid-card — with a one-shot beckon chevron. */}
      <div className="w-reel-wrap">
        <div className="w-reel mt-6 flex gap-6 overflow-x-auto pb-2">
          {RULERS_STRIP.map((row) => (
            <WLink
              key={row.person}
              to={{ name: 'worldStory', door: 'people', slug: row.storySlug }}
              className="w-40 shrink-0 snap-start text-start"
            >
            <span className="wt-data block tabular-nums text-[var(--w-data)]">
              {row.accession}
            </span>
            <span className="wt-card mt-1.5 block font-display text-[var(--w-ink)]">
              {L(row.name, lang)}
            </span>
            <span className="wt-data mt-1 block text-[var(--w-data)]">{row.reign}</span>
          </WLink>
          ))}
        </div>
        <span aria-hidden="true" className="w-reel-cue rtl:-scale-x-100">→</span>
      </div>
    </section>
  );

  /** Lives (bank 49 Step 2): role shelves in the file's order; the
   *  lead stands above them. */
  const livesShelves = (cards: StoryCardData[]) => {
    const livesGroup = SECTION_GROUPS.find((g) => g.id === 'lives')!;
    return (
      <section aria-label={livesGroup.name[lang] || livesGroup.name.en} className="mt-12">
        <ChapterHead title={livesGroup.name[lang] || livesGroup.name.en} />
        {ROLES.map((role) => {
          const inRole = cards.filter((c) => c.role === role.id);
          if (inRole.length === 0) return null;
          const density = nextDensity();
          return (
            <section key={role.id} aria-label={roleName(role.id, lang)} className="mt-10">
              <ChapterHead
                sub
                title={roleName(role.id, lang)}
                pending={lang !== 'en'}
              />
              {storyShelf(inRole, density)}
            </section>
          );
        })}
      </section>
    );
  };

  const peoplesWays = rest.filter((c) => !c.role);
  const peoplesWaysShelf = (
    <section aria-label="Peoples & Ways" className="mt-12">
      <ChapterHead title="Peoples & Ways" pending={lang !== 'en'} />
      {storyShelf(peoplesWays, nextDensity())}
    </section>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
      {/* Door opener (RE-DRESS BUILD 2, §§2–3): H1 + the door's
          line as a Lead — then space. No medallion, no atlas
          number, no ink rule, no depth line (LAW ZERO,
          2026-11-28), no photograph, no pattern band — the
          door's first photograph is its lead story, below. */}
      <h1 className="wt-h1 font-display text-[var(--w-ink)]">{L(door.name, lang)}</h1>
      <p className="wt-lead mt-3 max-w-2xl text-[var(--w-body)]">{L(door.line, lang)}</p>

      {lead ? (
        <div className="mt-8">
          <StoryCard card={lead} large />
        </div>
      ) : null}

      {door.id === 'people' ? (
        <>
          {rulersStrip}
          {livesShelves(rest.filter((c) => c.role))}
          {peoplesWays.length ? peoplesWaysShelf : null}
        </>
      ) : door.id === 'story' || door.id === 'places' ? (
        <>{eraShelves(rest)}</>
      ) : rest.length ? (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {rest.slice(0, 6).map((card) => (
              <StoryCard key={card.slug} card={card} />
            ))}
          </div>
          {rest.length > 6 ? (
            <div className="mt-2">
              {rest.slice(6).map((card) => (
                <StoryRow key={card.slug} card={card} />
              ))}
            </div>
          ) : null}
        </>
      ) : null}

      {galleryPreview.length ? (
        <section className="mt-14">
          <ChapterHead title={t('world.shelfGallery')} />
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {galleryPreview.map((item) => (
              <WLink
                key={item.slug}
                to={{ name: 'worldGallery', focus: `photo:${item.slug}` }}
                className="block text-start"
              >
                <img
                  src={worldMedia(`gallery/${item.slug}-card.webp`)}
                  alt={L(item.title, lang)}
                  loading="lazy"
                  style={{ objectPosition: focalPosition(item.slug) }}
                  className="aspect-[4/3] w-full rounded-lg object-cover"
                />
                <span dir="auto" className="wt-card mt-2 block truncate font-display text-[var(--w-ink)]">{L(item.title, lang)}</span>
                <CreditLine credit={item.credit} className="min-h-[1lh] truncate" />
              </WLink>
            ))}
          </div>
          <p className="mt-2">{shelfBtn('gallery', t('world.seeAllPhotos'))}</p>
        </section>
      ) : null}

      {door.id === 'hands' ? (
        <>
          <section className="mt-14">
            <ChapterHead title={t('world.shelfListen')} />
            <div className="mt-2">
              {QASIM_TRACKS.slice(0, 3).map((track) => (
                <AudioBlock key={track.slug} track={track} />
              ))}
            </div>
            <p className="mt-2">{pageBtn({ name: 'worldShelf', door: 'hands', shelf: 'listen' }, t('world.musicShelfCta'))}</p>
          </section>
          <section className="mt-14">
            <ChapterHead title={t('world.shelfRead')} />
            <div>
              {BOOKS.slice(0, 3).map((book) => (
                <WLink
                  key={book.slug}
                  to={{ name: 'worldReading', focus: `book:${book.slug}` }}
                  className="flex items-baseline justify-between gap-4 border-b border-[var(--w-rule)] py-4 text-start"
                >
                  <span className="min-w-0">
                    <span dir="auto" className="wt-card block font-display text-[var(--w-ink)]">{book.title}</span>
                    <span className="wt-small mt-0.5 block text-[var(--w-body)]">{book.author}</span>
                  </span>
                  <span className="wt-data shrink-0 tabular-nums text-[var(--w-data)]">{locDigits(book.year, lang)}</span>
                </WLink>
              ))}
            </div>
            <p className="mt-2">{shelfBtn('reading', t('world.readingTitle'))}</p>
          </section>
        </>
      ) : null}

      <section className="mt-14">
        <ChapterHead title={t('world.shelfFacts')} />
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {factsPreview.map((f, i) => (
            <div key={i}>
              <div className="wt-data text-[var(--w-data)]">{L(f.when, lang)}</div>
              <div className="wt-card mt-2 font-display text-[var(--w-ink)]">{L(f.title, lang)}</div>
              <p className="wt-small mt-1 text-[var(--w-body)]">{L(f.line, lang)}</p>
            </div>
          ))}
        </div>
        <p className="mt-2">{shelfBtn('facts', t('world.seeTimeline'))}</p>
      </section>

      {/* Onward — the other doors as plain name links (RE-DRESS
          BUILD 2, §5: the medallions are gone; a name is enough) */}
      <section className="mt-14 pb-4">
        <ChapterHead title={t('world.doorsTitle')} />
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
          {others.map((d) => (
            <WLink
              key={d.id}
              to={
                d.id === 'glance'
                  ? { name: 'worldGlance' }
                  : d.id === 'gallery'
                    ? { name: 'worldGallery' }
                    : { name: 'worldDoor', door: d.id }
              }
              className="inline-flex min-h-[44px] items-center"
            >
              <span className="wt-card font-display text-[var(--w-ink)]">{L(d.name, lang)}</span>
            </WLink>
          ))}
        </div>
      </section>
    </div>
  );
}
