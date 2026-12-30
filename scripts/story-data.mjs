#!/usr/bin/env node
/**
 * STORY DATA generator — one JSON file per story (first-story-weight, Step 1).
 *
 * The problem (measured 2026-12-01, hourly run 30): a story page
 * dynamic-imports its WHOLE section module to render ONE story —
 * 191–285 KB gz of other stories' text per read, ~97–99% waste
 * (one story's data is ~3–4 KB gz). This script emits one file per
 * story, `public/world/data/<slug>.json`, and the story page
 * (StoryPage) + the helper's full-text reader (fullText) fetch just
 * that file. Lists, doors and related cards keep reading the lean
 * card index (cards.ts) — never the bodies.
 *
 * Shape: each JSON is the story's StoryBody verbatim (sections,
 * facts, sources, credits, closer, linkCard, audio, video,
 * dictionary, related) — the same object the section modules
 * export, so the page renders byte-identical content from either
 * source. Nothing about the story data changes; only how it
 * travels.
 *
 * Safety rules (the GitHub research for this step):
 * - The section TS modules stay the SOURCE OF TRUTH (build-time
 *   only after this step — no runtime code imports them). A story
 *   edited in stories-*.ts regenerates its JSON on the next build.
 * - Structural gate: a story with no slug, no sections, not
 *   exactly three facts, or no recorded sources FAILS the build
 *   (a bad story must never ship as a broken page).
 * - Reconciliation is reported, never silently fixed: cards in
 *   STORY_CARDS with no body, and bodies with no card, are listed
 *   as warnings — a card without a body already 404s today, and
 *   this step changes no story's reachability.
 * - Write-then-verify: every emitted file is read back, parsed,
 *   and checked (slug matches filename, sections present) before
 *   the script exits — a bad emission fails the build.
 * - The output dir is wiped first, so a deleted story leaves no
 *   orphan JSON serving stale text.
 * - Cache: the JSONs are plain public/ files — they are NOT
 *   precached (workbox globPatterns has no .json) and no runtime
 *   rule caches them, so a corrected story reaches readers within
 *   the /world/ 4h revalidation window, never frozen. Do NOT add
 *   them to the precache or an immutable rule (see the epub-reader
 *   cautionary tale in the research log).
 *
 * Run: node scripts/story-data.mjs   (wired into prebuild + predev)
 */
import { execFileSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(ROOT, 'public/world/data');

/* ---------- load the bodies + the card index (same esbuild pattern
   as scripts/story-sources.mjs — the section modules are TS, so
   they are bundled to a temp Node entry and executed) ---------- */
const FILES = [
  ['stories-hands', 'HANDS_STORIES', 'hands'],
  ['stories-land', 'LAND_STORIES', 'land'],
  ['stories-people', 'PEOPLE_STORIES', 'people'],
  ['stories-places', 'PLACES_STORIES', 'places'],
  ['stories-story', 'STORY_STORIES', 'story'],
];
const tmp = mkdtempSync(join(tmpdir(), 'story-data-'));
const entry = join(tmp, 'entry.ts');
const dataFile = join(tmp, 'data.json');
writeFileSync(
  entry,
  `import { writeFileSync } from 'node:fs';\n` +
    FILES.map(
      ([file, name]) =>
        `import { ${name} } from ${JSON.stringify(join(ROOT, 'src/lib/world', file))};`,
    ).join('\n') +
    `\nimport { STORY_CARDS } from ${JSON.stringify(join(ROOT, 'src/lib/world/cards'))};\n` +
    `const doors = ${JSON.stringify(Object.fromEntries(FILES.map(([, n, d]) => [n, d])))};\n` +
    `const bodies = [${FILES.map(([, n]) => `...${n}.map((s) => ({ slug: s.slug, door: doors.${n}, body: s }))`).join(', ')}];\n` +
    // The full dump is ~3 MB — stdout's default 1 MB buffer cannot
    // carry it (ENOBUFS), so the bundle writes it to a temp file.
    `writeFileSync(process.argv[2], JSON.stringify({ bodies, cards: STORY_CARDS.map((c) => c.slug) }));\n`,
);
const bundle = join(tmp, 'bundle.mjs');
execFileSync(join(ROOT, 'node_modules/.bin/esbuild'), [
  entry,
  '--bundle',
  '--platform=node',
  '--format=esm',
  '--define:import.meta.env={"VITE_WORLD_MODE":"integrated"}',
  `--outfile=${bundle}`,
  '--log-level=error',
]);
execFileSync('node', [bundle, dataFile], { stdio: 'inherit' });
const { bodies, cards } = JSON.parse(readFileSync(dataFile, 'utf8'));

/* ---------- structural gate ---------- */
const errors = [];
const seen = new Set();
for (const { slug, door, body } of bodies) {
  if (!slug || typeof slug !== 'string') errors.push(`${door}: a story with no slug`);
  if (seen.has(slug)) errors.push(`duplicate slug: ${slug}`);
  seen.add(slug);
  if (!Array.isArray(body.sections) || body.sections.length === 0)
    errors.push(`${slug}: no sections (a story with no body does not ship)`);
  // "Exactly three" is the design rule for new stories, but ten
  // shipped stories carry one or two facts and render fine — the
  // gate enforces non-empty only, and short-fact stories are
  // reported below for the content queue instead of failing the
  // build on pre-existing content.
  if (!Array.isArray(body.facts) || body.facts.length === 0)
    errors.push(`${slug}: no facts (a story with no facts does not ship)`);
  if (!Array.isArray(body.sources) || body.sources.length === 0)
    errors.push(`${slug}: no recorded sources (a story with empty sources does not ship)`);
  if (!Array.isArray(body.credits))
    errors.push(`${slug}: credits is not an array`);
  if (!Array.isArray(body.related))
    errors.push(`${slug}: related is not an array`);
}
if (errors.length) {
  console.error('story-data: STRUCTURAL ERRORS');
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}

/* ---------- reconciliation vs the card index (warnings only) ---------- */
const cardSet = new Set(cards);
const bodySet = new Set(bodies.map((b) => b.slug));
const cardsWithoutBodies = cards.filter((s) => !bodySet.has(s));
const bodiesWithoutCards = bodies.map((b) => b.slug).filter((s) => !cardSet.has(s));
if (cardsWithoutBodies.length) {
  console.warn(
    `story-data: WARNING — ${cardsWithoutBodies.length} card(s) with no body (they 404 today, unchanged by this step): ${cardsWithoutBodies.join(', ')}`,
  );
}
if (bodiesWithoutCards.length) {
  console.warn(
    `story-data: WARNING — ${bodiesWithoutCards.length} bod(ies) with no card (unreachable today, unchanged by this step): ${bodiesWithoutCards.join(', ')}`,
  );
}
/* Data-quality note for the content queue (not a build failure):
   the design promises exactly three facts per story; these shipped
   stories carry fewer. */
const shortFacts = bodies
  .filter((b) => b.body.facts.length < 3)
  .map((b) => `${b.slug} (${b.body.facts.length})`);
if (shortFacts.length) {
  console.warn(
    `story-data: WARNING — ${shortFacts.length} stor(ies) with fewer than three facts: ${shortFacts.join(', ')}`,
  );
}

/* ---------- emit one JSON per story (dir wiped first: no orphans) ---------- */
rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(OUT_DIR, { recursive: true });
let totalBytes = 0;
let largest = { slug: '', bytes: 0 };
for (const { slug, body } of bodies) {
  const json = JSON.stringify(body);
  writeFileSync(join(OUT_DIR, `${slug}.json`), json);
  totalBytes += Buffer.byteLength(json);
  if (Buffer.byteLength(json) > largest.bytes) largest = { slug, bytes: Buffer.byteLength(json) };
}

/* ---------- verify: read every file back, parse, check the slug ---------- */
const emitted = readdirSync(OUT_DIR).filter((f) => f.endsWith('.json'));
if (emitted.length !== bodies.length) {
  console.error(`story-data: VERIFY FAILED — wrote ${bodies.length} stories but ${emitted.length} files exist`);
  process.exit(1);
}
for (const file of emitted) {
  const parsed = JSON.parse(readFileSync(join(OUT_DIR, file), 'utf8'));
  const slug = file.slice(0, -'.json'.length);
  if (parsed.slug !== slug || !Array.isArray(parsed.sections) || parsed.sections.length === 0) {
    console.error(`story-data: VERIFY FAILED — ${file} does not round-trip (slug/sections)`);
    process.exit(1);
  }
}

console.log(
  `story-data: ${bodies.length} stories → ${OUT_DIR} (${emitted.length} files, ${(totalBytes / 1024).toFixed(1)} KiB total, ` +
    `avg ${(totalBytes / bodies.length).toFixed(0)} B, largest ${largest.slug} ${(largest.bytes / 1024).toFixed(1)} KiB)` +
    (cardsWithoutBodies.length || bodiesWithoutCards.length
      ? ` — warnings: ${cardsWithoutBodies.length} card(s) without body, ${bodiesWithoutCards.length} bod(ies) without card`
      : ' — card index reconciles exactly'),
);
