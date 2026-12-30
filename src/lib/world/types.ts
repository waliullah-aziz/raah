// «About Afghanistan» — shared content types.
// Every reader-facing string in the world is L3 (English / Dari / Pashto),
// the same pattern the city guides use for names.
export type L3 = { en: string; fa: string; ps: string };

export type DoorId = 'glance' | 'story' | 'places' | 'people' | 'land' | 'hands' | 'gallery';
/** Doors that own story shelves. */
export type StoryDoorId = 'story' | 'places' | 'people' | 'land' | 'hands';
export type ShelfId = 'stories' | 'gallery' | 'listen' | 'reading' | 'facts';

export interface PhotoCredit {
  author: string;
  license: string;
  /** Wikimedia Commons file page. */
  page: string;
}

export interface Door {
  id: DoorId;
  name: L3;
  line: L3;
  /** Card-tier photograph (public/world/gallery/…). */
  image: string;
  imageCredit: PhotoCredit;
}

export interface StoryCardData {
  slug: string;
  door: StoryDoorId;
  title: L3;
  hook: L3;
  minutes: number;
  place: L3;
  /** Display year/era label, e.g. "1194" or "c. 300 BC" — L3 because era words differ. */
  era: L3;
  /** The subject's proper name when the story's title is a hook rather
   *  than the name itself (e.g. the National Museum story) — never
   *  displayed; the finder folds it into the story's matching text so
   *  a search for the real name surfaces the story (Wave 15 gate,
   *  2026-11-29). */
  aka?: L3;
  unesco?: number;
  /** Gallery slug the card photograph comes from. */
  photo: string;
  /** Wave-2: when the photograph itself may not be hosted (copyrighted
   * press images), the card and hero show a designed plate instead —
   * an icon on the girih ground. The story itself stays text + links. */
  plate?: 'eye' | 'news' | 'disc' | 'none';
  /** The World's Eyes pair upgraded: the plate is a designed
   *  magazine-cover plate — masthead, cover date, the story's title
   *  as the cover line, one teaser line — in RAAH's own night/lapis
   *  language, never the magazines' trade dress, never their photos.
   *  The masthead is a proper noun and stays Latin in every language;
   *  the date and the teaser are L3 like all world content. When set,
   *  it takes precedence over `plate` wherever the plate renders. */
  cover?: { masthead: string; date: L3; line: L3 };
  photoCredit: PhotoCredit;
  /** Bank 54 (covers build): the honest hero caption, credit tail
   *  included, printed verbatim under the hero INSTEAD of the bare
   *  credit line — for heroes that are stand-ins, paintings, or
   *  declared non-photographs. Absent on ordinary photo heroes. */
  heroCaption?: L3;
  /** Organization build (bank 49 §4.1): the province the story stands in —
   *  one of the 34 province ids, 'country' (the whole country) or
   *  'outside' (stands outside today's borders). Data: org file 01. */
  province: string;
  /** Organization build: the story's era on the shared 7-era axis — the
   *  Alexander boundary (parent ruling 3) applies: 'greek' begins with
   *  Alexander's conquest, on stories and timeline rows alike. */
  eraId: EraId;
  /** Organization build: 1–3 themes from the closed list of 11
   *  (taxonomy.ts). */
  themes: ThemeId[];
  /** Organization build: Lives only (people door) — the figure's role on
   *  the closed list of 8. A people-door card with no role is a
   *  Peoples & Ways card. */
  role?: RoleId;
  travel?: { citySlug: string; nearest: boolean };
}

export interface StorySection {
  heading: L3;
  body: L3[];
  image?: { src: string; credit: PhotoCredit; caption: L3 };
  /** A second photograph in the same section — used once, for the
   *  Ahmad Zahir story, where a section carries both an era photograph
   *  and a portrait of the singer himself (photo-max build, file 18b). */
  image2?: { src: string; credit: PhotoCredit; caption: L3 };
}

export interface AudioTrack {
  slug: string;
  title: L3;
  performer: L3;
  /** Seconds. */
  duration: number;
  src: string;
  /** The text twin: 2–3 lines beside the player, in all three languages. */
  twin: L3;
  /** Rights line, quoted exactly as the research file records it. */
  rights: string;
  page: string;
}

export interface StoryBody {
  slug: string;
  sections: StorySection[];
  /** Optional since wave 2: stories whose images may not be hosted
   * (the World's Eyes pair) close without a photograph. */
  closer?: { src: string; caption: L3; credit: PhotoCredit };
  /** An outward link card (an official channel, the original article)
   * rendered after the sections — a door out, never an embed. */
  linkCard?: { label: L3; url: string; note: L3 };
  /** Exactly three, each with its source named. */
  facts: { text: L3; source: string }[];
  sources: { label: string; url?: string }[];
  /** Language-neutral credit lines (names + licences), printed in the credits block. */
  credits: string[];
  audio?: AudioTrack[];
  video?: {
    src: string;
    poster: string;
    duration: number;
    caption: L3;
    twin: L3;
    rights: string;
    credit: PhotoCredit;
  };
  related: string[];
  /** Supplement A8 (Jacket Circle pattern, content only): one
   *  dictionary card per chapter — the chapter's defining word,
   *  its gloss, its origin. Stories gain these as content phases
   *  fill them; the page renders a card wherever one is present.
   *  Keyed by the section's EN heading. */
  dictionary?: Record<string, { word: L3; gloss: L3; origin: L3 }>;
  /** Sticky-graphic stepper (editorial-magazines brief, item 1;
   *  built run 37): the story's timeline as a scroll journey —
   *  one dot per step, the graphic pinned while the steps pass.
   *  Stories gain these one at a time; the page renders it
   *  wherever one is present. Years stay Latin in data and are
   *  localised at render (locDigits). */
  stepper?: StoryStepper;
  /** Photo essay (photos-media brief, run 38; built run 47):
   *  the story's timeline as five photographs — one photo per
   *  scroll stop, place+date lead, one caption, credit riding
   *  with the frame. Stories gain these one at a time; the page
   *  renders it wherever one is present. */
  essay?: StoryEssay;
}

/** One stop of a story's photo essay (photos-media brief, run 38):
 *  the NYT unit — one photograph, one place+date lead, one
 *  caption, credit riding with the frame. A quote appears ONLY
 *  where the record holds a real voice; otherwise the stop
 *  carries caption only — an invented quote is fabrication. */
export interface StoryEssayStop {
  /** worldMedia-resolved photo URL (hero tier for stop 1). */
  src: string;
  /** Place + date lead — the hook, e.g. 'Ghor — 1194'. fa/ps
   *  leads carry their own Eastern digits, like the stepper's
   *  year strings. */
  placeDate: L3;
  /** One sentence from the story's own verified text. */
  caption: L3;
  /** Real voice only — never invented. */
  quote?: L3;
  credit: PhotoCredit;
}

export interface StoryEssay {
  title: L3;
  stops: StoryEssayStop[];
}

/** One step of a story's sticky-graphic timeline stepper. */
export interface StoryStepperStep {
  /** Gregorian year, Latin digits in data. */
  year: string;
  text: L3;
}

export interface StoryStepper {
  title: L3;
  steps: StoryStepperStep[];
}

export type GalleryGroup = 'places' | 'land' | 'hands' | 'people' | 'table';

export interface GalleryItem {
  slug: string;
  group: GalleryGroup;
  title: L3;
  note: L3;
  credit: PhotoCredit;
  /** RE-DRESS BUILD 2 (redress-standard §7): the subject's focal
   *  point, x/y in percent of the frame — set ONLY where the subject
   *  is a face, a portrait, a statue or a single object (classified
   *  from the captions and read off the photographs in the Build 2
   *  focal census; scenes keep the centre default and carry no
   *  field). Tiles render object-position from it, so a blind centre
   *  crop never severs a subject again. */
  focal?: { x: number; y: number };
  /** The BM object rule (§7): this subject must print WHOLE — the
   *  story-page hero keeps the photograph's own 4:3 frame at every
   *  width instead of cropping to the wide plate ratio. Statues.
   *  In the gallery grid it prints CONTAIN inside the fixed 4:3
   *  tile on the surface tint (§7 as amended 2026-11-27, Build 3) —
   *  the tile never varies, the photograph prints whole. */
  whole?: boolean;
}

/** PERFORMANCE PASS (2026-11-27): the TILE FACTS of one gallery
 *  photograph — everything a tile, a card or a hero renders (title,
 *  credit, focal, whole) plus the true pixel widths of its card and
 *  hero tiers for honest srcset — WITHOUT the lightbox note and the
 *  group, which only the Gallery page itself needs. Generated at
 *  build time from gallery.ts + the hosted files by
 *  scripts/world-stats.mjs (photoFacts.generated.ts /
 *  leanFacts.generated.ts), so the facts can never drift from the
 *  gallery they describe (Gate G4). Surfaces that show photographs
 *  load these facts; only the Gallery loads the full GALLERY. */
export interface PhotoFact {
  slug: string;
  group: GalleryGroup;
  title: L3;
  /** Carried ONLY by CARD_PHOTO_FACTS (the world home hero prints
   *  its photograph's note as the caption); PHOTO_FACTS omits it —
   *  the Gallery page reads notes from GALLERY itself. */
  note?: L3;
  credit: PhotoCredit;
  focal?: { x: number; y: number };
  whole?: boolean;
  /** True pixel width of gallery/<slug>-card.webp (0 = no file). */
  cardW: number;
  /** True pixel width of gallery/<slug>-hero.webp (0 = no file). */
  heroW: number;
  /** True pixel width of the 800w MID tier (gallery/<slug>-mid.webp;
   *  0/absent = no mid tier — the hero is already <= 800w, or the
   *  photograph is not a srcset hero at all). The mid tier exists
   *  because a 390px DPR-2 phone needs 780px and would otherwise
   *  fetch the 1080w hero (hourly research run 4, 2026-11-30). */
  midW?: number;
}

/** A card photograph's facts as CARD_PHOTO_FACTS carries them:
 *  the note is always present there (the world home prints it as
 *  the hero / story-of-the-day caption). */
export type CardPhotoFact = Omit<PhotoFact, 'slug' | 'note'> & { note: L3 };

/** One hosted file of a book: a whole volume, or one part of a
 * volume split to fit the platform's per-file size cap (B3). The
 * label says exactly which piece of the book the file holds. */
export interface BookPart {
  label: L3;
  /** Path under the world media root, e.g. 'books/elphinstone-caubul/vol-1-part-1.pdf'. */
  file: string;
  /** File size in megabytes (one decimal), measured from the hosted file. */
  mb: number;
  /** Pages in this file, counted from the hosted file. */
  pages: number;
}

export interface BookItem {
  slug: string;
  title: string;
  author: string;
  year: string;
  why: L3;
  /** Bank 50/54 (covers build): the book's real front cover, derived
   *  from the hosted scan's own title page (or the same edition's
   *  title page where the hosted scan lacks one) — never a modern
   *  reprint cover, never a designed plate. Path under worldMedia.
   *  Absent for a link-only work (G1): no hosted scan exists, so no
   *  cover can honestly be shown. */
  cover?: string;
  /** Trilingual credit line for the cover image, printed as small
   *  print on the card (Translation Fix build, 2026-11-27: the line
   *  was English-only and printed in English on FA/PS pages). */
  coverCredit?: L3;
  /** Optional honest note about the hosted set (edition gaps). */
  note?: L3;
  /** For a work that cannot be hosted because it is still in
   *  copyright (G1: Sykes 1940, Adamec 1972–85): the honest rights
   *  line printed in place of "Read it free · Public domain". The
   *  work is read at its source links instead. */
  rightsNote?: L3;
  links: { label: string; url: string }[];
  /** The book itself, hosted on this site (B3, library-research/21
   * Shelf C): the complete work, in reading order. Absent only if no
   * hostable complete edition exists. */
  hosted?: { parts: BookPart[] };
}

/** One hosted file of a film: the whole film, or one part of a
 *  film split to fit the platform's per-file size cap (B4). The
 *  label says exactly which piece of the film the file holds. */
export interface FilmPart {
  label: L3;
  /** Path under the world media root, e.g. 'films/voyage-1928/part-1.mp4'. */
  file: string;
  /** Poster frame for this part, taken from the film itself. */
  poster: string;
  /** Seconds in this part, measured from the hosted file. */
  duration: number;
  /** File size in megabytes (one decimal), measured from the hosted file. */
  mb: number;
}

/** A film on the Films page (B4, library-research/21 Shelf D):
 *  rights verified against the Commons file page at build time,
 *  hosted here as web transcodes of the archive masters. */
export interface FilmItem {
  slug: string;
  title: L3;
  /** Display year — language-neutral figures, e.g. '1928'. */
  year: string;
  /** The maker, as the file page credits them — language-neutral. */
  maker: string;
  /** Total seconds across all parts, measured from the masters. */
  duration: number;
  /** The text twin: one breath beside the player, in all three languages. */
  twin: L3;
  /** The honest caption — where it was really filmed, who made it,
   *  what it really shows — in all three languages. */
  caption: L3;
  /** Rights line, as the Commons file page states it. */
  rights: string;
  credit: PhotoCredit;
  parts: FilmPart[];
}

/** A magazine-shelf card (wave 3, research file 20): the world's
 *  magazines and archives that turned to Afghanistan. Story/link
 *  only by design — nothing is hosted; the card names the issue
 *  and, where a copy was verified, links out to it. An item whose
 *  copy could not be verified carries no link rather than a
 *  guessed one. */
export interface ShelfItem {
  slug: string;
  /** Magazine and piece title — proper nouns, stay Latin. */
  title: string;
  byline: string;
  /** Placement pass: a licence-clean gallery photograph OF the
   *  piece's subject, shown as the card's banner and captioned as
   *  the subject — never the magazine's own cover (copyright). */
  banner: string;
  /** Four-digit year for the cover plate. */
  year: string;
  /** Full display date — language-neutral figures. */
  date: string;
  line: L3;
  links: { label: string; url: string }[];
}

export type EraId = 'ancient' | 'greek' | 'buddhist' | 'golden' | 'timurid' | 'modern' | 'living';

/** Organization build (bank 49 §4.1/§4.5): the closed theme list — 11
 *  themes, the 11th ('daily-life') added by parent ruling 2. */
export type ThemeId =
  | 'rulers-power' | 'poets-word' | 'faith-shrines' | 'war-empires'
  | 'craft-trade' | 'music-celebration' | 'mountains-water' | 'women'
  | 'sport-games' | 'land-itself' | 'daily-life';

/** Organization build (bank 49 §4.1): the closed Lives role list. */
export type RoleId =
  | 'ruler' | 'commander' | 'poet-writer' | 'scholar-saint'
  | 'artist-musician' | 'athlete' | 'reformer-builder' | 'woman-pioneer';

export interface TimelineEntry {
  when: L3;
  title: L3;
  line: L3;
  /* Chronological sort key (owner corrections, 2026-11-28, audit A1).
   * Year-granular: AD year Y -> Y*100; a range keys on its start year; a
   * decade or century on its first year; BC year Y -> -Y*100; a millennium
   * BC on its first year; BP year Y -> -(Y-1950)*100; a dual Hijri date on
   * its AD year. Same-year ties keep corpus order. The TIMELINE array is
   * stored in this order and probe-timeline-order gates it. */
  sort: number;
  era: EraId;
  storySlug?: string;
}

export interface GlanceRow {
  label: L3;
  value: L3;
  source: string;
}
