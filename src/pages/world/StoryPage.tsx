import { useEffect, useState } from 'react';
import { ArrowUpRight, BookOpen, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLang } from '@/lib/i18n';
import { doorById, storiesOfDoor, storyCard } from '@/lib/world/cards';
import type { L3, StoryBody, StoryCardData } from '@/lib/world/types';
import { fetchStoryBody } from '@/lib/world/storyData';
import { worldMedia } from '@/lib/world/config';
import { CARD_PHOTO_FACTS } from '@/lib/world/leanFacts.generated';
import {
  AudioBlock,
  CoverPlate,
  CreditLine,
  CreditsBlock,
  L,
  PhotoFigure,
  SourcesBlock,
  StoryCard,
  StoryPlate,
  TravelThereCard,
  VideoFacade,
  WImg,
  WLink,
  openWorldHelper,
  locDigits,
  storyDataLine,
  storyHeroSrcSet,
  useWorldMeta,
} from '@/components/world/bits';
import { NotFoundPage } from './NotFoundPage';
import { StoryStepper } from '@/components/world/Stepper';
import { PhotoEssay } from '@/components/world/PhotoEssay';

/**
 * The story page (RE-DRESS BUILD 2; redress-standard §10) —
 * breadcrumb, then the LABEL leads: kicker as small grey text (no
 * rule above or below), H1, standfirst in grey, and the meta data
 * line as plain text — and the hero follows, full-width with its
 * caption + credit as small text beneath (nothing on the
 * photograph, ruling C4). The body reads in a 640 px measure, each
 * section opening on a chapter head that is type + space only (a
 * chapter number, where kept, is small grey text — no rules, no
 * medallions, no door ink); the facts are plain text rows grouped
 * by space; credits, the travel-there row and three related tiles
 * close the page. A photograph whose subject cannot survive the
 * wide crop (the data's `whole` flag — statues, single objects)
 * keeps the 4:3 frame at every width instead of being severed.
 * No dead ends. Story bodies load per door, on demand.
 */
/** A chapter head (RE-DRESS BUILD 2, §10): type + space only —
 *  the section's index, where kept, is small grey text beside its
 *  H2. Media/facts heads carry no index — they are furniture, not
 *  chapters of the narrative. */
/** Supplement A8: the chapter's dictionary card — the defining
 *  word, its gloss, its origin — on the plate, in the measure.
 *  Renders only where a story carries an entry for the chapter. */
function DictionaryCard({ entry }: { entry: { word: L3; gloss: L3; origin: L3 } }) {
  const { lang } = useLang();
  return (
    <aside className="mt-6 rounded-lg bg-[var(--w-plate)] p-4 sm:p-5">
      <p dir="auto" className="wt-h3 font-display text-[var(--w-ink)]">{L(entry.word, lang)}</p>
      <p className="wt-body mt-1.5 text-[var(--w-body)]">{L(entry.gloss, lang)}</p>
      <p className="wt-data mt-2 text-[var(--w-data)]">{L(entry.origin, lang)}</p>
    </aside>
  );
}

function ChapterHead({ index, title }: { index?: number; title: string }) {
  const { lang } = useLang();
  return (
    <div className="flex items-baseline gap-4">
      {index != null ? (
        <span className="wt-data tabular-nums text-[var(--w-data)]" aria-hidden>
          {locDigits(String(index).padStart(2, '0'), lang)}
        </span>
      ) : null}
      <h2 className="wt-h2 font-display text-[var(--w-ink)]">{title}</h2>
    </div>
  );
}

export function StoryPage({ doorId, slug }: { doorId: string; slug: string }) {
  const { lang, t } = useLang();
  const card = storyCard(slug);
  const [body, setBody] = useState<StoryBody | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    let alive = true;
    setBody(null);
    setMissing(false);
    // The card index is the slug's validation: an unknown slug or a
    // door mismatch never fetches. The body itself arrives as one
    // small JSON (first-story-weight Step 1) — no section chunk.
    if (!card || card.door !== doorId) {
      setMissing(true);
      return;
    }
    fetchStoryBody(slug).then((found) => {
      if (!alive) return;
      if (found) setBody(found);
      else setMissing(true);
    });
    return () => {
      alive = false;
    };
  }, [doorId, slug, card]);

  useWorldMeta(
    card ? `${L(card.title, lang)} — ${t('world.name')}` : t('world.name'),
    card ? L(card.hook, lang) : undefined
  );

  /* Supplement A6 (MoD resume): the reading position is kept per
     story (a scroll fraction in localStorage); a quiet Continue
     button under the hero offers the jump back. Saved on scroll
     (rAF-throttled), cleared past 95%, offered between 8% and 92%.
     RULES OF HOOKS: this state + both effects live ABOVE the early
     return below — a story whose body fails to load sets missing
     after the first render, and hooks below a return would render
     fewer hooks than expected (React #300, caught by the boundary
     as "Something went wrong" instead of the world's 404). Both
     effects no-op while body is null, so the hoist changes nothing
     for a loaded story. */
  const resumeKey = `aa-resume:${doorId}:${slug}`;
  const [resumeFrac, setResumeFrac] = useState(0);

  /* READING MODE (color-systems sweep #24 L13, run 50): an opt-in
     warm-paper column — the reader's choice, kept per device as
     ONE flag for all stories (it is a reading preference, not a
     position). Lives above the early return with the resume state
     (same hooks rule). */
  const readingKey = 'aa-reading-mode';
  const [reading, setReading] = useState(false);
  useEffect(() => {
    try {
      if (window.localStorage.getItem(readingKey) === '1') setReading(true);
    } catch { /* storage off: the mode stays off, reading unaffected */ }
  }, []);
  const toggleReading = () => {
    setReading((v) => {
      const next = !v;
      try {
        window.localStorage.setItem(readingKey, next ? '1' : '0');
      } catch { /* storage off */ }
      return next;
    });
  };
  useEffect(() => {
    if (!body) return;
    try {
      const f = parseFloat(window.localStorage.getItem(resumeKey) ?? '0');
      if (f > 0.08 && f < 0.92) setResumeFrac(f);
    } catch { /* storage off: no resume, reading unaffected */ }
  }, [body, resumeKey]);
  useEffect(() => {
    if (!body) return;
    let raf = 0;
    const save = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const f = window.scrollY / max;
      try {
        if (f > 0.95) window.localStorage.removeItem(resumeKey);
        else if (f > 0.02) window.localStorage.setItem(resumeKey, f.toFixed(3));
      } catch { /* storage off */ }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(save); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [body, resumeKey]);

  if (missing || !card) {
    return <NotFoundPage />;
  }

  const door = doorById(card.door);
  const heroItem = CARD_PHOTO_FACTS[card.photo];

  /* Supplement A3 (RCT rail): the related rail is FOUR cards —
     the body's own picks first, then the same door's shelf fills
     the rail (deduped, never the story itself). */
  const related: StoryCardData[] = (() => {
    if (!body) return [];
    const seen = new Set<string>([slug]);
    const out: StoryCardData[] = [];
    for (const s of body.related) {
      const c = storyCard(s);
      if (c && !seen.has(c.slug)) { seen.add(c.slug); out.push(c); }
    }
    for (const c of storiesOfDoor(card.door)) {
      if (out.length >= 4) break;
      if (!seen.has(c.slug)) { seen.add(c.slug); out.push(c); }
    }
    return out.slice(0, 4);
  })();

  const jumpToResume = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    window.scrollTo({ top: Math.round(resumeFrac * max), behavior: 'smooth' });
    setResumeFrac(0);
  };

  return (
    <article className={`mx-auto max-w-6xl px-4 pt-6 sm:px-6${reading ? ' w-reading' : ''}`}>
      {/* Reading-progress hairline (hourly run 13 brief, built run 18):
          fixed, scroll-driven, story pages only; invisible without
          SDA support and rested in .calm by the CSS gates. */}
      <div className="w-read-progress" aria-hidden="true" />
      {/* Breadcrumb — real links (S2-1), like every door and card.
          REDESIGN BUILD 3 RIDER (parent ruling at the Build 2 gate):
          the breadcrumb keeps its world → door levels only — the
          tail that repeated the story's title directly above the
          kicker is dropped; the H1 below is the title's one
          appearance in the header zone. */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5">
        <WLink to={{ name: 'world' }} className="wt-small inline-flex min-h-[44px] items-center font-medium text-[var(--w-data)] hover:text-[var(--w-ink)]">
          {t('world.name')}
        </WLink>
        <ChevronRight className="h-3.5 w-3.5 text-[var(--w-data)] rtl:rotate-180" aria-hidden />
        <WLink to={{ name: 'worldDoor', door: card.door }} className="wt-small inline-flex min-h-[44px] items-center font-medium text-[var(--w-data)] hover:text-[var(--w-ink)]">
          {door ? L(door.name, lang) : ''}
        </WLink>
      </nav>

      {/* The label leads (§10): kicker data line → H1 → standfirst
          → meta line. All of it paints immediately from the
          synchronous card data (user-eye S1-15). */}
      <div className="w-measure">
        <p className="wt-data mt-2 text-[var(--w-data)]">
          {[door ? L(door.name, lang) : '', L(card.place, lang), L(card.era, lang)]
            .filter(Boolean)
            .join(' · ')}
        </p>
        <h1 className="wt-h1 mt-3 font-display text-[var(--w-ink)]">{L(card.title, lang)}</h1>
        {/* Standfirst — the UNESCO formula: measurable fact,
            significance, setting */}
        <p className="wt-lead mt-4 text-[var(--w-body)]">{L(card.hook, lang)}</p>
        {/* The meta line (§10): the story's data line as plain text —
            no rules around it. UNESCO prints as data in the line —
            never a filled pill, never a chip on the photograph (C4).
            Place + era are NOT repeated here: the kicker above the
            H1 already prints them, so this line carries only the
            reading minutes + UNESCO year. The sources count rides
            at the head of the credits block below. It sits inside
            the head measure so the reading-mode slab holds the
            whole head as one page. */}
        <p className="wt-data mt-6 text-[var(--w-data)]">
          {storyDataLine(card, lang, t, undefined, true)}
        </p>
      </div>

      {/* Reading-mode pill (color-systems L13, run 50): the one
          control for the warm-paper column. It sits on the dark
          page, outside every .w-measure slab, so it keeps the
          dark chrome in both states; when the mode is on it fills
          with the paper itself — the fill IS the signal. */}
      <div className="mt-6">
        <button
          type="button"
          onClick={toggleReading}
          aria-pressed={reading}
          className={`w-press wt-data inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 font-medium ${
            reading
              ? 'border-[var(--reading-rule-strong)] bg-[var(--reading-paper)] text-[var(--reading-ink)]'
              : 'border-[var(--w-rule-strong)] bg-transparent text-[var(--w-lapis)]'
          }`}
        >
          <BookOpen className="h-4 w-4" aria-hidden />
          {t('world.readingMode')}
        </button>
      </div>

      {/* The hero (§10): radius 16 (the sheet value), cropped on
          the photograph's focal point where the data carries one;
          its museum label beneath — caption + credit on one
          baseline at opposite ends (the W-32 anatomy). Plate
          stories (wave 2) host no photograph: the hero is a
          designed plate and no credit line is printed. */}
      <figure className="mt-8">
        {card.cover ? (
          <div className="aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[21/10] [&>span]:h-full">
            <CoverPlate card={card} large />
          </div>
        ) : card.plate ? (
          <div className="aspect-[4/3] overflow-hidden rounded-2xl lg:aspect-[21/10] [&>span]:h-full">
            <StoryPlate plate={card.plate} large />
          </div>
        ) : (
          <>
            <WImg
              src={worldMedia(`${card.slug}/hero.webp`)}
              srcSet={storyHeroSrcSet(card.slug)}
              sizes="(max-width: 1024px) 100vw, 1152px"
              alt={heroItem ? L(heroItem.title, lang) : L(card.title, lang)}
              eager
              fetchPriority="high"
              imgStyle={{ objectPosition: heroItem?.focal ? `${heroItem.focal.x}% ${heroItem.focal.y}%` : '50% 50%' }}
              className="block w-full overflow-hidden rounded-2xl"
              imgClassName={`aspect-[4/3] w-full rounded-2xl object-cover ${heroItem?.whole ? '' : 'lg:aspect-[21/10]'}`}
            />
            <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              {card.heroCaption ? (
                <span className="wt-small text-[var(--w-body)]">{L(card.heroCaption, lang)}</span>
              ) : (
                <span />
              )}
              <CreditLine credit={card.photoCredit} />
            </figcaption>
          </>
        )}
      </figure>

      {/* A6: the quiet way back to where the reading stopped. */}
      {body && resumeFrac > 0 ? (
        <button
          type="button"
          onClick={jumpToResume}
          className="w-press wt-data mt-6 inline-flex min-h-[44px] items-center rounded-full border border-[var(--w-rule)] bg-[var(--w-plate)] px-4 text-[var(--w-lapis)]"
        >
          {t('world.continueReading')}
        </button>
      ) : null}

      {body ? (
        <>
          {/* Sections — the reading measure, chaptered (§6.5(3)) */}
          <div className="w-measure">
            {body.sections.map((section, i) => (
              <section key={i} className="mt-12">
                <ChapterHead index={i + 1} title={L(section.heading, lang)} />
                <div className="mt-4 space-y-4">
                  {section.body.map((para, j) => (
                    <p key={j} className={`wt-body text-[var(--w-body)]${i === 0 && j === 0 ? ' w-dropcap' : ''}`}>
                      {L(para, lang)}
                    </p>
                  ))}
                </div>
                {body.dictionary?.[section.heading.en] ? (
                  <DictionaryCard entry={body.dictionary[section.heading.en]} />
                ) : null}
                {section.image ? (
                  <div className="mt-6">
                    <PhotoFigure
                      src={section.image.src}
                      alt={L(section.image.caption, lang)}
                      credit={section.image.credit}
                      caption={L(section.image.caption, lang)}
                    />
                  </div>
                ) : null}
                {section.image2 ? (
                  <div className="mt-6">
                    <PhotoFigure
                      src={section.image2.src}
                      alt={L(section.image2.caption, lang)}
                      credit={section.image2.credit}
                      caption={L(section.image2.caption, lang)}
                    />
                  </div>
                ) : null}
              </section>
            ))}
          </div>

          {/* Sticky-graphic stepper (editorial-magazines brief,
              run 37): the story's timeline as a scroll journey —
              one dot per step, the graphic pinned while the steps
              pass. Renders only where the story carries stepper
              data — today, the Minaret of Jam. */}
          {body.stepper ? (
            <section className="mt-12">
              <div className="w-measure">
                <ChapterHead title={L(body.stepper.title, lang)} />
              </div>
              <div className="mt-8">
                <StoryStepper steps={body.stepper.steps} />
              </div>
            </section>
          ) : null}

          {/* Photo essay (photos-media brief, run 38; built run 47):
              the stepper's five years as five photographs — one
              photo per scroll stop. Renders only where the story
              carries essay data — today, the Minaret of Jam. */}
          {body.essay ? (
            <section className="mt-12">
              <div className="w-measure">
                <ChapterHead title={L(body.essay.title, lang)} />
              </div>
              <div className="mt-8">
                <PhotoEssay essay={body.essay} heroSrcSet={storyHeroSrcSet(card.slug)} />
              </div>
            </section>
          ) : null}

          {/* Media blocks — plates inside the flow (§6.5(3)) */}
          {body.video ? (
            <section className="mt-12 max-w-[960px]">
              <ChapterHead title={t('world.watchTitle')} />
              <div className="mt-6">
                <VideoFacade video={body.video} />
              </div>
            </section>
          ) : null}
          {body.audio?.length ? (
            <section className="mt-12 w-measure">
              <ChapterHead title={t('world.listenTitle')} />
              <div className="mt-2">
                {body.audio.map((track) => (
                  <AudioBlock key={track.slug} track={track} />
                ))}
              </div>
              {/* The pointer this shelf always owed (user-eye S5-2):
                  the full shelf — anthems first — lives on the Music
                  page, and the story says so where its music plays */}
              <p className="wt-small mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-[var(--w-body)]">
                {t('world.musicShelfNote')}
                <WLink to={{ name: 'worldShelf', door: 'hands', shelf: 'listen' }} className="wt-data inline-flex min-h-[44px] items-center text-[var(--w-lapis)] hover:underline">
                  {t('world.musicShelfCta')}
                </WLink>
              </p>
            </section>
          ) : null}

          {/* Look Closer — optional since wave 2: the World's Eyes
              stories host no photograph, so they close without one. */}
          {body.closer ? (
            <section className="mt-12 max-w-[960px]">
              <ChapterHead title={t('world.lookCloser')} />
              <div className="mt-6">
                <PhotoFigure src={body.closer.src} alt={L(body.closer.caption, lang)} credit={body.closer.credit} caption={L(body.closer.caption, lang)} />
              </div>
            </section>
          ) : null}

          {/* The outward link card — a door to the original (the
              official channel, the magazine's own page). A link,
              never an embed. Plain text now — space separates it
              (§2). */}
          {body.linkCard ? (
            <section className="mt-12 w-measure">
              <a
                href={body.linkCard.url}
                target="_blank"
                rel="noreferrer"
                className="group block py-2"
              >
                <span className="wt-h3 flex items-center gap-2 font-display text-[var(--w-ink)]">
                  {L(body.linkCard.label, lang)}
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[var(--w-lapis)]" aria-hidden />
                </span>
                <span className="wt-small mt-1 block text-[var(--w-body)]">{L(body.linkCard.note, lang)}</span>
              </a>
            </section>
          ) : null}

          {/* Facts (§10): exactly three facts as plain text rows
              grouped by space, in the reading measure — the plate-2
              panel, its hairline grid and its ink numbers are gone:
              small grey number · text · source line. */}
          <section className="mt-12 w-measure">
            <h2 className="wt-h2 font-display text-[var(--w-ink)]">{t('world.factsTitle')}</h2>
            <ol>
              {body.facts.map((fact, i) => (
                <li key={i} className="mt-5 flex gap-4 first:mt-4">
                  <span className="wt-data tabular-nums text-[var(--w-data)]" aria-hidden>
                    {locDigits(i + 1, lang)}
                  </span>
                  <span>
                    <span className="wt-body block text-[var(--w-ink)]">{L(fact.text, lang)}</span>
                    <span className="wt-data mt-1 block text-[var(--w-data)]">
                      {t('world.sourceLabel')}: {fact.source}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <div className="mt-12 w-measure">
            <CreditsBlock body={body} />
          </div>

          {/* Sources (STORY SOURCES build, audit G11/L07): the
              story's recorded source list at the foot of the page,
              in the footnote register — exactly the recorded
              names, linked where the record holds a URL. */}
          <div className="mt-10 w-measure">
            <SourcesBlock body={body} />
          </div>

          {/* Supplement A3: "Tell us more" — the record page
              closes by inviting what the library missed, routed
              to the helper (the world's one inbox). */}
          <section className="mt-12 w-measure">
            <h2 className="wt-h2 font-display text-[var(--w-ink)]">{t('world.tellUsMoreTitle')}</h2>
            <p className="wt-body mt-2 text-[var(--w-body)]">{t('world.tellUsMoreLine')}</p>
            <button
              type="button"
              data-world-helper-trigger
              onClick={() => openWorldHelper()}
              className="w-press wt-data mt-4 inline-flex min-h-[44px] items-center rounded-full bg-[var(--w-lapis-fill)] px-5 font-semibold text-white"
            >
              {t('world.tellUsMoreCta')}
            </button>
          </section>

          <div className="mt-8">
            <TravelThereCard card={card} />
          </div>

          {/* Related — the four-card rail (A3); no dead ends */}
          <section className="mt-12">
            <ChapterHead title={t('world.relatedTitle')} />
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((rel) => (
                <StoryCard key={rel.slug} card={rel} />
              ))}
            </div>
          </section>
        </>
      ) : (
        <div aria-hidden className="mt-12 space-y-4 pb-8">
          <div className="h-6 w-1/3 rounded-lg bg-[var(--bg-secondary)]" />
          <div className="h-4 w-full w-measure rounded bg-[var(--bg-secondary)]" />
          <div className="h-4 w-11/12 w-measure rounded bg-[var(--bg-secondary)]" />
          <div className="h-4 w-4/5 w-measure rounded bg-[var(--bg-secondary)]" />
          <div className="mt-8 aspect-[4/3] w-full max-w-[960px] rounded-lg bg-[var(--bg-secondary)]" />
        </div>
      )}

      <WLink
        to={{ name: 'worldDoor', door: card.door }}
        className="wt-data mt-10 inline-flex min-h-[44px] items-center gap-1.5 pb-4 text-[var(--w-lapis)] hover:underline"
      >
        <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden />
        {door ? L(door.name, lang) : t('world.name')}
      </WLink>
    </article>
  );
}
