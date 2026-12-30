import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { formatShamsiDate, toEasternDigits } from '@/lib/api';
import { todayLocal } from '@/lib/dates';
import { useLang, routeArrow } from '@/lib/i18n';
import { STORY_CARDS, storiesOfDoor, storyOfTheDay } from '@/lib/world/cards';
import { resolveContentsPicks } from '@/lib/world/contentsPicks';
import { DOORS } from '@/lib/world/doors';
import { worldMedia } from '@/lib/world/config';
import { useRouter, type RouteState } from '@/lib/router';
import { lazy, Suspense, type ReactNode } from 'react';
import { CoverPlate, CreditLine, FEATURED_SECTION_KEYS, L, StoryCard, StoryPlate, WImg, WLink, focalPosition, heroSrcSet, useWorldMeta, worldSections, type WorldSectionGroup } from '@/components/world/bits';
import { Reveal } from '@/components/Reveal';

/** RE-DRESS §3: on the home page a section head is quiet text,
 *  not display type — it sits at the lead size (18px) so every
 *  screen of the page holds ≤ 4 type sizes. (The shared
 *  SectionHeading keeps its atlas size until Build 2 dresses
 *  the section pages.) */
function HomeHeading({ children }: { children: ReactNode }) {
  return <h2 className="wt-lead font-display text-[var(--w-ink)]">{children}</h2>;
}

/** STORYTELLING PASS (2026-11-29, parent brief — the Wikala
 *  teardown's thread move, in this site's identity): ONE quiet
 *  lapis motif drawn from the world mark's geometry. The mark
 *  (introMark.ts, viewBox 1383×720) is two flowing ridge
 *  silhouettes; this stroke-only echo keeps their flow — a first
 *  crest left of centre, a saddle, a second crest to the right —
 *  in a 1200×96 field. It opens the problem beat, recurs once
 *  mid-page, and RESOLVES in the closing band above the footer,
 *  where the second ridge line joins the first: the mark's two
 *  lines together. Stroke only, no fill; it rides its section's
 *  universal reveal (§2 — transform/opacity) and never animates
 *  on its own: no new loops (§10), chrome stays opaque. */
function ThreadLine({ resolved = false }: { resolved?: boolean }) {
  return (
    <svg viewBox="0 0 1200 96" preserveAspectRatio="none" aria-hidden className="block h-10 w-full sm:h-12">
      <path
        d="M-8 74 C 170 70, 260 26, 430 22 C 570 19, 650 52, 780 47 C 920 42, 1000 14, 1208 10"
        fill="none"
        stroke="var(--w-lapis)"
        strokeWidth={1.5}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        opacity={0.55}
      />
      {resolved ? (
        <path
          d="M-8 90 C 190 84, 310 44, 480 41 C 640 38, 730 68, 870 61 C 1010 54, 1090 30, 1208 27"
          fill="none"
          stroke="var(--w-lapis)"
          strokeWidth={1.5}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          opacity={0.32}
        />
      ) : null}
    </svg>
  );
}
/* PERFORMANCE PASS (2026-11-27): the finder line is lazy (its
 * index spans the corpus): the inert line below holds its exact
 * place until the finder lands. */
import { CARD_PHOTO_FACTS } from '@/lib/world/leanFacts.generated';
const WorldSearch = lazy(() => import('@/components/world/WorldSearch').then((m) => ({ default: m.WorldSearch })));

/** The finder's line before its chunk lands: the same ruled field,
 *  inert — the live finder takes its place the moment it arrives,
 *  and nothing on the cover moves. */
function SearchLineFallback() {
  const { t } = useLang();
  return (
    <div>
      <span className="sr-only">{t('world.searchLabel')}</span>
      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-y-1/2 start-1 text-[var(--w-data)]" aria-hidden />
        <input
          type="text"
          disabled
          aria-hidden
          tabIndex={-1}
          placeholder={t('world.searchPlaceholder')}
          className="wt-body w-full rounded-none border-0 border-b border-[var(--w-rule-strong)] bg-transparent py-3 pe-10 ps-10 text-[var(--w-ink)] placeholder:text-[var(--w-data)]"
        />
      </div>
    </div>
  );
}
/**
 * The world home (RE-DRESS BUILD 1; redress-standard §§2–8) as
 * amended by the OWNER CORRECTIONS (2026-11-28): LAW ZERO — no
 * printed inventory counts anywhere, so the cover's old depth line
 * of computed counts is GONE (siteFacts may still compute them for
 * the helper; no surface prints them). One cover block — the
 * Display title (≤40px, weight 600), a one-line premise, one
 * search LINE, and the hero photo with its caption + credit as
 * small text UNDER it.
 *
 * BIG CHANGE WAVE B1 (2026-11-28, site council): the home is an
 * EDITORIAL ENTRANCE, not the index — orientation (the cover),
 * the primary doors (the five doors + the Living Map as featured
 * tiles, closing on the door to the complete index), and ONE
 * featured story (Today's Plate). The doors stand first: they
 * are the wayfinding, and their tile labels keep the first
 * screen inside the re-dress type census (the featured story's
 * data-register eyebrow would add a fifth size in FA, whose
 * scale separates body from small where EN's collide). The full
 * index lives at /sections
 * and ONLY there (SectionsOverview is canonical); the UNESCO
 * shelf, the records block, the timeline band, the wonders rail
 * and the sources block that once stacked under the index are
 * gone from the home — each stands at its own section, one tap
 * through the doors. No text ever sits on a photograph (C4); no
 * emblems or medallions anywhere (§5).
 */

/** The primary doors (B1): the five doors + the Living Map as
 *  featured photo tiles at one ratio (4:3, gutter 12px), each
 *  label the same fixed shape (name on one line, its hook under
 *  it) so baselines cannot drift (§7) — and nothing else. The
 *  complete index is one tap further, at /sections. */
function HomeDoors({ groups, route }: { groups: WorldSectionGroup[]; route: RouteState }) {
  const { lang, t } = useLang();
  const arrowDir = routeArrow(lang);
  const all = groups.flatMap((g) => g.items);
  const featured = all.filter((i) => FEATURED_SECTION_KEYS.has(i.key));
  return (
    <div>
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
              <span className="wt-data mt-1 block truncate text-[var(--w-data)]">{item.line}</span>
            </span>
          </WLink>
        ))}
      </div>
      <WLink
        to={{ name: 'worldSections' }}
        className="wt-data mt-8 inline-flex min-h-[44px] items-center gap-1.5 text-[var(--w-lapis)] hover:underline"
      >
        {t('world.allSections')}
        {arrowDir === '→' ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
      </WLink>
    </div>
  );
}

/** The contents band (ISSUE-AS-HOMEPAGE, hourly research run 38,
 *  2026-12-01; editorial sweep #6 item 2): five rows, one story
 *  per door, directly after the doors — the issue's contents, so a
 *  visitor who has entered sees what to read now. Number (localised
 *  digits — Eastern in fa/ps) + 96px thumb at the section-row 4:3
 *  ratio + title + hook + door name; real links, hooks reused from
 *  card.hook, never new copy. The picks come from contentsPicks.ts
 *  (ordered candidates per door); the dedup law lives in the
 *  resolver — a pick that equals today's Story of the Day is
 *  swapped for the next candidate of its door. */
function HomeContents({ sotdSlug }: { sotdSlug: string }) {
  const { lang, t } = useLang();
  const picks = resolveContentsPicks(STORY_CARDS, sotdSlug);
  return (
    <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
      <HomeHeading>{t('world.contentsTitle')}</HomeHeading>
      <p className="wt-body mt-2 max-w-2xl text-[var(--w-body)]">{t('world.contentsIntro')}</p>
      <ul className="mt-6">
        {picks.map((card, i) => {
          const doorDef = DOORS.find((d) => d.id === card.door);
          return (
            <li key={card.slug}>
              <WLink
                to={{ name: 'worldStory', door: card.door, slug: card.slug }}
                className="flex min-h-[52px] items-center gap-3 py-3 text-start"
              >
                <span aria-hidden className="wt-h3 w-6 shrink-0 text-center font-display text-[var(--w-lapis)]">
                  {toEasternDigits(i + 1, lang)}
                </span>
                <WImg
                  src={worldMedia(`gallery/${card.photo}-card.webp`)}
                  alt=""
                  className="block w-24 shrink-0 overflow-hidden rounded-md"
                  imgClassName="aspect-[4/3] w-24 object-cover"
                  imgStyle={{ objectPosition: focalPosition(card.photo) }}
                />
                <span className="min-w-0">
                  {doorDef ? (
                    <span
                      className={`wt-data mb-1 block truncate text-[var(--w-lapis)] ${
                        lang === 'en' ? 'uppercase tracking-[0.08em]' : ''
                      }`}
                    >
                      {L(doorDef.name, lang)}
                    </span>
                  ) : null}
                  <span dir="auto" className="wt-body block truncate text-[var(--w-ink)]">
                    {L(card.title, lang)}
                  </span>
                  <span className="wt-small mt-0.5 block truncate text-[var(--w-body)]">
                    {L(card.hook, lang)}
                  </span>
                </span>
              </WLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function WorldHome() {
  const { lang, t } = useLang();
  useWorldMeta(`${t('world.name')} — ${t('world.tagline')}`, t('world.homeBandBody'));
  const sotd = storyOfTheDay();
  const mapGroups = worldSections(t, lang);
  const { route } = useRouter();
  /* SECTIONS FIX Part F: the hero is the daylight lake — the
   * moonlight pano's true caption read false at a glance (owner
   * exhibit; the pano stays in the gallery, captioned truly). */
  const heroItem = CARD_PHOTO_FACTS['band-e-amir-lake'];
  const sotdItem = CARD_PHOTO_FACTS[sotd.photo];
  /* STORYTELLING PASS: the problem beat's one photograph is the
   * library's own T-62 wreck in the Panjshir — the single war
   * image the world knows this country by, carried with its
   * verified caption + credit from the gallery facts. */
  const problemItem = CARD_PHOTO_FACTS['panjshir-t62-wreck'];
  /* DETAILS PASS (2026-11-28): the date beside the Story of the Day
   * is Afghanistan's own calendar. The old fa-IR locale printed the
   * Iranian month name (آذر where Afghanistan writes قوس — owner
   * screenshot 2026-11-28 16:49). formatShamsiDate (api.ts) carries
   * the Afghan month tables for Dari and Pashto; English keeps the
   * Gregorian long date (formatShamsiDate returns null there). */
  const todayLabel = formatShamsiDate(todayLocal(), lang) ?? new Date().toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  /* MOTION + LUXURY §5 (2026-11-29): the Layered Photo Stack's
     UNDER layer — a second photograph beneath the hero, revealed
     as the hero lifts over the first ~40vh of scroll. Chosen
     daily from the gallery facts, never the hero itself and
     never today's plate (the dedup law holds inside the stack). */
  const underPool = Object.keys(CARD_PHOTO_FACTS).filter(
    (s) => s !== 'band-e-amir-lake' && s !== sotd.photo
  );
  const underSlug = underPool[Math.floor(Date.now() / 86400000) % underPool.length];
  const underItem = CARD_PHOTO_FACTS[underSlug];
  /* Supplement A10: ONE rotating seasonal showcase — a land story
     as the season's large card, turning four times a year. */
  const seasonal = (() => {
    const land = storiesOfDoor('land');
    const pool = land.filter((c) => c.slug !== sotd.slug);
    const use = pool.length ? pool : land;
    if (!use.length) return null;
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0).getTime();
    const dayOfYear = Math.floor((now.getTime() - start) / 86400000);
    return use[Math.floor(dayOfYear / 91) % use.length];
  })();
  return (
    <div>
      {/* ——— THE COVER ——— */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
        <h1 className="w-hero-title wt-display font-display text-[var(--w-ink)]">{t('world.name')}</h1>
        <p className="w-hero-sub wt-lead mt-3 max-w-xl text-[var(--w-body)]">{t('world.tagline')}</p>

        {/* OWNER CORRECTIONS (2026-11-28), LAW ZERO: the depth
            line that stood here — the library's scale as one line
            of computed counts — is abolished by the owner's order:
            no printed inventory counts anywhere on world surfaces.
            The cover now runs title, premise, finder, hero. */}

        {/* The finder as a search LINE: a field in the page, the
            way WHC fields its search — standing in the cover where
            the visitor lands. */}
        <div className="mt-6 max-w-xl">
          <Suspense fallback={<SearchLineFallback />}>
            <WorldSearch variant="line" />
          </Suspense>
        </div>

        {/* The hero photo + its label (caption · credit beneath as
            small text, never on the photograph). MOTION + LUXURY
            §§4–6: the hero is the ONE pinned scene — the Layered
            Photo Stack. The top photograph breathes in on the
            intro (scale 1.08 → 1, 900ms) and lifts away over the
            first ~40vh of scroll, revealing the second photograph
            beneath; the ratio is locked at 2:1 on wide screens
            (4:3 on phones). Both photographs keep their credits. */}
        <figure className="mt-10">
          <div className="relative">
            {underItem ? (
              <WImg
                src={worldMedia(`gallery/${underSlug}-hero.webp`)}
                srcSet={heroSrcSet(underSlug, underItem)}
                sizes="(max-width: 1024px) 100vw, 1152px"
                alt={L(underItem.title, lang)}
                className="block w-full overflow-hidden rounded-lg"
                imgClassName="aspect-[4/3] w-full object-cover sm:aspect-[2/1]"
              />
            ) : null}
            <div className="w-stack-top absolute inset-0">
              <WImg
                src={worldMedia('gallery/band-e-amir-lake-hero.webp')}
                srcSet={heroSrcSet('band-e-amir-lake', heroItem)}
                sizes="(max-width: 1024px) 100vw, 1152px"
                alt={heroItem ? L(heroItem.title, lang) : t('world.name')}
                eager
                className="block h-full w-full overflow-hidden rounded-lg"
                imgClassName="w-hero-breath aspect-[4/3] h-full w-full object-cover sm:aspect-[2/1]"
              />
            </div>
          </div>
          <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="wt-small text-[var(--w-body)]">{heroItem ? L(heroItem.note, lang) : ''}</span>
            {heroItem ? <CreditLine credit={heroItem.credit} /> : null}
          </figcaption>
          {underItem ? (
            <div className="mt-1 flex justify-end">
              <CreditLine credit={underItem.credit} />
            </div>
          ) : null}
        </figure>
      </section>

      {/* ——— THE PROBLEM (STORYTELLING PASS, 2026-11-29) ——— the
          beat the curated entrance was missing: before the library
          answers, the page names what the world does to this
          country — one war photo, one headline, a whole land
          flattened into a single frame. The thread opens here;
          the photograph is the library's own (the T-62 wreck in
          the Panjshir, with its verified caption + credit); the
          turn line states only what the photograph cannot show.
          Then the doors below answer it. No new facts, no counts
          (LAW ZERO), no text on the photograph (C4). */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
        <Reveal>
          <div className="max-w-2xl">
            <ThreadLine />
            <div className="mt-6">
              <HomeHeading>{t('world.problemTitle')}</HomeHeading>
            </div>
            <figure className="mt-6">
              <WImg
                src={worldMedia('gallery/panjshir-t62-wreck-hero.webp')}
                srcSet={heroSrcSet('panjshir-t62-wreck', problemItem)}
                sizes="(max-width: 768px) 100vw, 672px"
                alt={problemItem ? L(problemItem.title, lang) : ''}
                className="block w-full overflow-hidden rounded-lg"
                imgClassName="aspect-[4/3] w-full object-cover"
                imgStyle={{ objectPosition: focalPosition('panjshir-t62-wreck') }}
              />
              <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="wt-small text-[var(--w-body)]">{problemItem ? L(problemItem.note, lang) : ''}</span>
                {problemItem ? <CreditLine credit={problemItem.credit} /> : null}
              </figcaption>
            </figure>
            <p className="wt-body mt-5 text-[var(--w-body)]">{t('world.problemBody')}</p>
          </div>
        </Reveal>
      </section>

      {/* ——— THE DOORS (B1) ——— the five doors + the Living Map,
          and the way onward to the complete index at /sections.
          The home ends here: an entrance, not the index. */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
        <HomeHeading>{t('world.mapBandTitle')}</HomeHeading>
        <div className="mt-6">
          <HomeDoors groups={mapGroups} route={route} />
        </div>
      </section>

      {/* ——— WHAT TO READ NOW (ISSUE-AS-HOMEPAGE, run 38) ——— the
          contents band: five rows, one story per door, after the
          doors and before Today's Plate — the entrance's contents,
          not an index. */}
      <HomeContents sotdSlug={sotd.slug} />

      {/* ——— TODAY'S PLATE ——— the Story of the Day as a Lead Plate
          (§5.3): a data row (the feature's name · today's date),
          the plate, then its label — H3, Lead hook, data line, and
          the photograph's credit travelling beneath. No badge on
          the photograph (C4): the old amber pill is the data row. */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="wt-data text-[var(--w-lapis)]">{t('world.storyOfDay')}</span>
          <span className="wt-data text-[var(--w-data)]">{todayLabel}</span>
        </div>
        <WLink to={{ name: 'worldStory', door: sotd.door, slug: sotd.slug }} className="w-zoom group mt-4 block text-start">
          {sotd.cover ? (
            <span className="block overflow-hidden rounded-lg">
              <CoverPlate card={sotd} large />
            </span>
          ) : sotd.plate ? (
            <span className="block overflow-hidden rounded-lg">
              <StoryPlate plate={sotd.plate} large />
            </span>
          ) : (
            <WImg
              src={worldMedia(`gallery/${sotd.photo}-hero.webp`)}
              srcSet={heroSrcSet(sotd.photo, sotdItem)}
              sizes="(max-width: 1024px) 100vw, 1152px"
              alt={sotdItem ? L(sotdItem.title, lang) : L(sotd.title, lang)}
              className="block w-full overflow-hidden rounded-lg"
              imgClassName="aspect-[16/10] w-full object-cover"
            />
          )}
          <span className="mt-4 block">
            <span dir="auto" className="wt-h3 line-clamp-2 block font-display text-[var(--w-ink)]">{L(sotd.title, lang)}</span>
            <span className="wt-lead mt-2 line-clamp-2 block text-[var(--w-body)]">{L(sotd.hook, lang)}</span>
            <span className="wt-data mt-3 block text-[var(--w-data)]">
              {L(sotd.place, lang)} · {L(sotd.era, lang)} · {t('world.readTime', { count: sotd.minutes })}
            </span>
          </span>
        </WLink>
        {!sotd.cover && !sotd.plate && sotdItem ? (
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <span className="wt-small text-[var(--w-body)]">{L(sotdItem.note, lang)}</span>
            <CreditLine credit={sotdItem.credit} />
          </div>
        ) : null}
        <p className="wt-small mt-3 text-[var(--w-body)]">{t('world.sotdBody')}</p>
      </section>

      {/* ——— THE THREAD, MID-PAGE (STORYTELLING PASS) ——— the
          mark's line recurs once, quietly, in the pause between
          the plate and the season — the same single ridge stroke
          that opened the problem beat. */}
      <div className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
        <Reveal>
          <ThreadLine />
        </Reveal>
      </div>

      {/* ——— THIS SEASON (supplement A10) ——— ONE rotating
          showcase slot: a land story at the large card, turning
          with the quarter of the year. One slot, never a rail. */}
      {seasonal ? (
        <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 sm:pt-24">
          <HomeHeading>{t('world.seasonalTitle')}</HomeHeading>
          <div className="mt-6 max-w-2xl">
            <StoryCard card={seasonal} large />
          </div>
        </section>
      ) : null}

      {/* ——— THE CLOSING BAND (STORYTELLING PASS, 2026-11-29) ———
          directly above the footer, the thread RESOLVES — the
          mark's second ridge line joins the first. The slogan line
          that once sat under it was removed on the owner's ruling,
          2026-11-30: an empty sentence, cut under his no-filler law.
          The thread alone closes the page. */}
      <section className="mx-auto max-w-6xl px-4 pb-2 pt-16 sm:px-6 sm:pt-24">
        <Reveal>
          <ThreadLine resolved />
        </Reveal>
      </section>
    </div>
  );
}
