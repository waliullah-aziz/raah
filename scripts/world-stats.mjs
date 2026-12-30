// «About Afghanistan» — build-time world statistics (helper fix
// v2, Gate G4: the site's facts about itself are COMPUTED, never
// hand-typed). Walks public/world and sums the hosted media bytes
// — the same total the wave reports carry — into a generated
// module the site-facts page (src/lib/world/siteFacts.ts) reads.
// Runs automatically before every `npm run build` (the prebuild
// script); the generated file is also committed, so typecheck and
// dev work without running this first. Re-run by hand any time
// media lands: node scripts/world-stats.mjs
//
// PERFORMANCE PASS (2026-11-27): the same SSR pass also emits the
// LEAN FACTS (leanFacts.generated.ts — the counts and story-card
// photo facts the shared UI needs, so bits.tsx never imports the
// corpus) and the PHOTO FACTS (photoFacts.generated.ts — every
// gallery photograph's tile facts in gallery order, so province /
// map / story surfaces render photographs without downloading the
// full GALLERY with its lightbox notes). Tier widths are read from
// the hosted WebP headers themselves, so srcset descriptors are
// measured, never typed.
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../public/world', import.meta.url));
const out = fileURLToPath(new URL('../src/lib/world/siteFacts.generated.ts', import.meta.url));

let total = 0;
let files = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      // FIRST-STORY-WEIGHT Step 1: the per-story JSON files live in
      // public/world/data — they are generated DATA, not hosted
      // media, so they stay out of this census. Two reasons: the
      // site-facts page prints this total as hosted media, and a
      // story-text edit must not change WORLD_MEDIA_BYTES (it rides
      // in the index chunk — every change re-hashes it for every
      // returning visitor).
      if (dir === root && name === 'data') continue;
      walk(p);
    } else {
      total += st.size;
      files += 1;
    }
  }
};
walk(root);

// The library's headline counts, derived from the data modules
// themselves through Vite SSR (the probe scripts' pattern) — the
// booking home's world band reads them from this tiny generated
// module instead of importing the whole library (Gate G4: computed,
// never hand-typed). On any failure the previous counts are kept.
let counts = null;
let leanFacts = null;
let photoFacts = null;
let photoNotes = null;
let bookBytes = null;
try {
  const prev = await import('node:fs').then((fs) => fs.readFileSync(out, 'utf8')).catch(() => '');
  const m = prev.match(/WORLD_COUNTS = (\{[^}]*\})/);
  if (m) counts = JSON.parse(m[1]);
} catch { /* first generation */ }

/** True pixel width of a hosted WebP (VP8 / VP8L / VP8X headers). */
const webpWidth = (p) => {
  try {
    const d = readFileSync(p);
    const kind = d.toString('ascii', 12, 16);
    if (kind === 'VP8X') return d.readUIntLE(24, 3) + 1;
    if (kind === 'VP8 ') return d.readUInt16LE(26) & 0x3fff;
    if (kind === 'VP8L') return (d.readUInt32LE(21) & 0x3fff) + 1;
  } catch { /* no such tier file */ }
  return 0;
};

try {
  const { createServer } = await import('vite');
  const server = await createServer({ root: new URL('..', import.meta.url).pathname, server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
  try {
    const idx = await server.ssrLoadModule('/src/lib/world/index.ts');
    const gal = await server.ssrLoadModule('/src/lib/world/gallery.ts');
    const read = await server.ssrLoadModule('/src/lib/world/reading.ts');
    const rec = await server.ssrLoadModule('/src/lib/world/records.ts');
    const flm = await server.ssrLoadModule('/src/lib/world/films.ts');
    const med = await server.ssrLoadModule('/src/lib/world/media.ts');
    const reg = await server.ssrLoadModule('/src/lib/world/register.ts');
    const prov = await server.ssrLoadModule('/src/lib/world/provinces.ts');
    counts = {
      stories: idx.STORY_CARDS.length,
      timeline: idx.TIMELINE.length,
      photos: gal.GALLERY.length,
      books: read.BOOKS.length,
      records: rec.RECORDS.length,
    };
    // PERFORMANCE PASS: lean + photo facts, derived from the same
    // modules (never a second hand-kept copy — Gate G4).
    // MID TIER (hourly research run 4, 2026-11-30): withMid adds the
    // measured 800w mid tier (0 = no mid file — the hero is already
    // <= 800w). Only CARD_PHOTO_FACTS carries it: photoFacts (the
    // Gallery's tile facts) never renders a srcset hero, so it stays
    // lean — the bits chunk cap (probe-perf) is not spent twice.
    const factOf = (item, withNote = false, withMid = false) => ({
      group: item.group,
      title: item.title,
      ...(withNote ? { note: item.note } : {}),
      credit: item.credit,
      ...(item.focal ? { focal: item.focal } : {}),
      ...(item.whole ? { whole: true } : {}),
      cardW: webpWidth(join(root, 'gallery', `${item.slug}-card.webp`)),
      heroW: webpWidth(join(root, 'gallery', `${item.slug}-hero.webp`)),
      ...(withMid ? { midW: webpWidth(join(root, 'gallery', `${item.slug}-mid.webp`)) } : {}),
    });
    const bySlug = new Map(gal.GALLERY.map((g) => [g.slug, g]));
    const doorCounts = {};
    for (const c of idx.STORY_CARDS) doorCounts[c.door] = (doorCounts[c.door] ?? 0) + 1;
    // Every focal point in the gallery, by slug — the whole frame
    // census is a few KB, and bits' focalPosition must resolve it
    // for ANY photograph (province faces, banners, concert stills),
    // not only story-card photographs.
    const photoFrame = {};
    for (const g of gal.GALLERY) if (g.focal) photoFrame[g.slug] = g.focal;
    // The card-photo set: every photograph a story card or the
    // world home's hero renders (the home hero is the one lookup
    // not carried by a card — named here, in the open).
    const cardSlugs = new Set(idx.STORY_CARDS.map((c) => c.photo));
    cardSlugs.add('band-e-amir-lake');
    const cardFacts = {};
    for (const slug of cardSlugs) {
      const item = bySlug.get(slug);
      if (item) cardFacts[slug] = factOf(item, true, true);
    }
    // Story heroes: each story's own directory carries a card tier
    // beside the hero (public/world/<slug>/{card,hero}.webp) — the
    // measured widths let the story page srcset between them. The
    // mid tier (public/world/<slug>/mid.webp, 800w) rides the same
    // measurement: 0 where no mid file exists.
    const storyHeroTiers = {};
    for (const c of idx.STORY_CARDS) {
      storyHeroTiers[c.slug] = {
        cardW: webpWidth(join(root, c.slug, 'card.webp')),
        heroW: webpWidth(join(root, c.slug, 'hero.webp')),
        midW: webpWidth(join(root, c.slug, 'mid.webp')),
      };
    }
    leanFacts = { doorCounts, filmCount: flm.FILMS.length, trackCount: med.MUSIC_ANTHEMS.length + med.QASIM_TRACKS.length + (med.ATTAN_CLIP ? 1 : 0), registerCount: reg.REGISTER_ROWS.length, cardFacts, photoFrame, storyHeroTiers };
    photoFacts = gal.GALLERY.map((g) => ({ slug: g.slug, ...factOf(g) }));
    // The map panel captions its province FACE with the
    // photograph's note — the only note a photo-facts surface
    // prints — so the faces' notes (34 slugs) are generated
    // alongside, not the whole gallery's.
    photoNotes = {};
    for (const slug of Object.values(prov.PROVINCE_FACE)) {
      const item = slug ? bySlug.get(slug) : undefined;
      if (item) photoNotes[slug] = item.note;
    }
    // BIG CHANGE WAVE B5 (2026-11-28): every hosted book part's TRUE
    // byte size, measured from the file itself — the Reading Room
    // prints sizes from these bytes (MB at 1 dp, KB below a
    // megabyte), never from the hand-carried decimal `mb` field.
    bookBytes = {};
    for (const b of read.BOOKS) {
      if (!b.hosted) continue;
      for (const p of b.hosted.parts) {
        try { bookBytes[p.file] = statSync(join(root, p.file)).size; } catch { /* missing file: probe-books reports it */ }
      }
    }
  } finally {
    await server.close();
  }
} catch (e) {
  console.warn('world-stats: count pass failed, keeping previous counts —', e.message);
}

const body = `// GENERATED by scripts/world-stats.mjs — do not edit by hand.
// The total hosted bytes of everything under public/world, except
// the generated per-story JSON in public/world/data (data, not
// media — see the walk's exclusion note), recomputed at every
// production build (helper fix v2, Gate G4).
export const WORLD_MEDIA_BYTES = ${total};
export const WORLD_MEDIA_FILES = ${files};
export const WORLD_COUNTS = ${JSON.stringify(counts)};
`;
writeFileSync(out, body);
console.log(`world-stats: ${files} files, ${total} bytes, counts ${JSON.stringify(counts)} → src/lib/world/siteFacts.generated.ts`);

if (leanFacts && photoFacts) {
  const leanOut = fileURLToPath(new URL('../src/lib/world/leanFacts.generated.ts', import.meta.url));
  const leanBody = `// GENERATED by scripts/world-stats.mjs — do not edit by hand.
// PERFORMANCE PASS (2026-11-27): the lean facts the shared world UI
// (bits.tsx) and the world home render from — computed from the data
// modules at build time (Gate G4), so the shared UI never imports
// the corpus itself.
import type { CardPhotoFact } from './types';

/** Stories per door id, counted from STORY_CARDS. */
export const DOOR_STORY_COUNTS: Record<string, number> = ${JSON.stringify(leanFacts.doorCounts)};
export const FILM_COUNT = ${leanFacts.filmCount};
export const TRACK_COUNT = ${leanFacts.trackCount};
export const REGISTER_COUNT = ${leanFacts.registerCount};
/** Tile facts for every photograph a story card (or the world
 *  home's hero) renders, keyed by gallery slug. */
export const CARD_PHOTO_FACTS: Record<string, CardPhotoFact> = ${JSON.stringify(leanFacts.cardFacts)};
/** Every focal point in the gallery, by slug (the §7 census) —
 *  bits' focalPosition resolves any photograph from this alone. */
export const PHOTO_FRAME: Record<string, { x: number; y: number }> = ${JSON.stringify(leanFacts.photoFrame)};
/** Measured tier widths of each story's own hero files
 *  (public/world/<slug>/{card,mid,hero}.webp; 0 = no such file), so
 *  the story page's hero srcset is honest per story. midW is the
 *  800w MID tier (hourly research run 4, 2026-11-30): 0 where the
 *  hero is already <= 800w and no mid file exists. */
export const STORY_HERO_TIERS: Record<string, { cardW: number; heroW: number; midW: number }> = ${JSON.stringify(leanFacts.storyHeroTiers)};
`;
  writeFileSync(leanOut, leanBody);
  const photoOut = fileURLToPath(new URL('../src/lib/world/photoFacts.generated.ts', import.meta.url));
  const photoBody = `// GENERATED by scripts/world-stats.mjs — do not edit by hand.
// PERFORMANCE PASS (2026-11-27): every gallery photograph's TILE
// FACTS (title, credit, focal, whole + measured tier widths), in
// gallery order — computed from gallery.ts and the hosted files at
// build time (Gate G4). Surfaces that show photographs load these
// facts; only the Gallery page loads the full GALLERY (its
// lightbox notes and groups ride there alone).
import type { L3, PhotoFact } from './types';

export const PHOTO_FACTS: PhotoFact[] = ${JSON.stringify(photoFacts)};
/** The province faces' notes, by slug — the one caption a
 *  photo-facts surface prints (the map panel under its face). */
export const PHOTO_NOTES: Record<string, L3> = ${JSON.stringify(photoNotes)};
`;
  writeFileSync(photoOut, photoBody);
  if (bookBytes) {
    const bookOut = fileURLToPath(new URL('../src/lib/world/bookFacts.generated.ts', import.meta.url));
    const bookBody = `// GENERATED by scripts/world-stats.mjs — do not edit by hand.
// BIG CHANGE WAVE B5 (2026-11-28): the TRUE byte size of every
// hosted book part, measured from the hosted files at build time
// (Gate G4) — the Reading Room formats its printed sizes from
// these bytes alone.
export const BOOK_FILE_BYTES: Record<string, number> = ${JSON.stringify(bookBytes)};
`;
    writeFileSync(bookOut, bookBody);
  }
  console.log(`world-stats: lean facts (${Object.keys(leanFacts.cardFacts).length} card photos) + ${photoFacts.length} photo facts generated`);
} else {
  console.warn('world-stats: lean/photo facts NOT regenerated (SSR pass failed) — previous generated files kept');
}
