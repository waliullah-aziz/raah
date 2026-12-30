// «About Afghanistan» + RAAH — static identity pass (prerender build,
// 2026-11-26). Runs as `postbuild`, after vite build (and after
// vite-plugin-pwa has written sw.js, so none of these files ever enter
// the precache — the ENG FIX 1 precache scope stands).
//
// What it emits into dist/:
//   <route>.html          one flat file per content route (Pages serves
//                          /foo.html at exactly /foo — the SPA's own URL
//                          form), carrying THAT route's head: its own
//                          title + description (lifted from the same
//                          sources useWorldMeta reads — L3 data and the
//                          EN dictionary; no copy is composed here),
//                          canonical, absolute og:image (the route's own
//                          hero where one exists), og:url/locale, twitter
//                          image, hreflang alternates, route JSON-LD, and
//                          a <noscript> content summary with real links
//                          for non-JS readers. The SPA boots on top
//                          unchanged for JS visitors.
//   404.html               the designed not-found page the worker serves
//                          with a real 404 status (dist-only on purpose:
//                          a worker-less deploy keeps the old SPA
//                          fallback instead of breaking deep links).
//   routes-manifest.json   the generated route inventory the worker's
//                          fallback decision reads: prerendered pages,
//                          shell (app) routes, dynamic app patterns.
//   sitemap.xml            generated from the same inventory (also
//                          written back to public/ so the source stops
//                          being a stale hand list) — every prerendered
//                          URL carries a <lastmod> from the content-hash
//                          manifest (see the Freshness section below);
//                          the 8 app-shell URLs carry none (their
//                          content is live database state, not a dated
//                          document).
//   seo-lastmod.json       the persisted content-hash manifest:
//                          path -> { h: spec hash, m: lastmod date }.
//                          Written to dist/ and (integrated only) back
//                          to public/, which is the store the next
//                          build reads — dist is wiped every build,
//                          public is not.
//
// Data access is the world-stats pattern: the app's own TS modules
// loaded through Vite SSR — the inventory is generated from the source
// of truth at every build, never hand-maintained.
import { createServer } from 'vite';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
/* SEPARATION BUILD (2026-11-28): with VITE_WORLD_MODE=standalone,
 * the same world prerenders into its own dist (PRERENDER_OUTDIR)
 * at its own origin, at ROOT paths, world routes only — and each
 * page's summary rides as a REAL body inside #root (the prep
 * doc's full-body fix: React's mount replaces #root's children,
 * so the body serves crawlers and no-JS readers, then hands over
 * to the app). The '/about-afghanistan' prefix is stripped from
 * paths, URLs and links by one guarded pass (see buildPage and
 * addPage), so the integrated run stays byte-identical. */
const STANDALONE = process.env.VITE_WORLD_MODE === 'standalone';
const DIST = join(ROOT, process.env.PRERENDER_OUTDIR || 'dist');
const PUBLIC = join(ROOT, 'public');
const ORIGIN = STANDALONE ? 'https://afghanistan.qd.je' : 'https://raah.dpdns.org';
const WORLD_OG = `${ORIGIN}/world/og-world.jpg`;

// --- Freshness signals (SEO, 2026-11-30) ----------------------------------
// Google uses sitemap <lastmod> only when it is consistently and
// verifiably accurate (Search Central, "Build and Submit a Sitemap":
// "Google uses the <lastmod> value if it's consistently and verifiably
// (for example by comparing to the last modification of the page)
// accurate"), and lists author + dateModified as recommended Article
// properties ("Article structured data"). The Met's own sitemap
// stamps <lastmod> on every URL; Britannica prints Published +
// Updated dates on every article. This site has no per-article
// publication dates in its data, so the stamps come from a
// CONTENT-HASH manifest instead:
//   * A page's stamp changes only when its prerender spec changes —
//     the title, description, image, JSON-LD and noscript summary the
//     page prints. The shell (which embeds the bundle filename) is
//     deliberately NOT hashed: a rebuild with a new bundle must not
//     pretend 437 pages changed.
//   * The manifest persists in public/seo-lastmod.json (the same
//     write-back pattern as sitemap.xml). First run bootstraps every
//     page to today; after that a stamp moves only on a real change.
//   * datePublished is OMITTED on purpose: stamping 300 old stories
//     with the first-run date would rewrite publication history —
//     both council seats (Gemini, Nemotron) called that misleading.
//     Recover real first-published dates from the wave briefs first,
//     then add it. dateModified + author (Organization RAAH, the
//     publishing institution; the founder is named on the About page)
//     are the honest pair until then.
//   * Today is the Asia/Kabul date — the site's own day.
const SEO_MANIFEST = join(PUBLIC, 'seo-lastmod.json');
const KABUL_TODAY = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kabul', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(new Date());
const specHash = (spec) => createHash('sha256').update(JSON.stringify(spec)).digest('hex');
let seoPrev = {};
try {
  if (!STANDALONE && existsSync(SEO_MANIFEST)) seoPrev = JSON.parse(readFileSync(SEO_MANIFEST, 'utf8'));
  else if (existsSync(join(DIST, 'seo-lastmod.json'))) seoPrev = JSON.parse(readFileSync(join(DIST, 'seo-lastmod.json'), 'utf8'));
} catch { seoPrev = {}; }
const seoNext = {};

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
const jsonLd = (obj) =>
  `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

// ---------------------------------------------------------------------------
// The EN dictionary. enDict is a module-private const in src/lib/i18n.tsx
// (a pure string-literal object — verified: no template literals, no
// computed values), so the generator lifts the literal out of the source
// by balanced-brace scan and evaluates it. Same strings the app prints;
// nothing is re-typed here.
// ---------------------------------------------------------------------------
function loadEnDict() {
  const src = readFileSync(join(ROOT, 'src/lib/i18n.tsx'), 'utf8');
  const start = src.indexOf('const enDict');
  const open = src.indexOf('{', start);
  let depth = 0;
  let quote = null;
  for (let i = open; i < src.length; i++) {
    const ch = src[i];
    if (quote) {
      if (ch === '\\') i++;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') quote = ch;
    else if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        return new Function(`return (${src.slice(open, i + 1)})`)();
      }
    }
  }
  throw new Error('enDict literal not found');
}

// ---------------------------------------------------------------------------
// Load the app's data modules (Vite SSR, the world-stats pattern).
// ---------------------------------------------------------------------------
const server = await createServer({
  root: ROOT,
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
});
let M;
try {
  const load = (p) => server.ssrLoadModule(p);
  M = {
    idx: await load('/src/lib/world/index.ts'),
    doors: await load('/src/lib/world/doors.ts'),
    gallery: await load('/src/lib/world/gallery.ts'),
    reading: await load('/src/lib/world/reading.ts'),
    films: await load('/src/lib/world/films.ts'),
    records: await load('/src/lib/world/records.ts'),
    register: await load('/src/lib/world/register.ts'),
    taxonomy: await load('/src/lib/world/taxonomy.ts'),
    provinces: await load('/src/lib/world/provinces.ts'),
    sections: await load('/src/lib/world/sections.ts'),
    picks: await load('/src/lib/world/contentsPicks.ts'),
    leanFacts: await load('/src/lib/world/leanFacts.generated.ts'),
    media: await load('/src/lib/world/media.ts'),
    cities: await load('/src/lib/cities.ts'),
    cityFacts: await load('/src/data/cityFacts.ts'),
    routeFacts: await load('/src/data/routeFacts.ts'),
  };
} finally {
  await server.close();
}

const en = loadEnDict();
const W = 'About Afghanistan'; // en['world.name']
const { STORY_CARDS, TIMELINE } = M.idx;
const { DOORS } = M.doors;
const { GALLERY } = M.gallery;
const { BOOKS, SHELF } = M.reading;
const { FILMS } = M.films;
const { RECORDS } = M.records;
const { REGISTER_ROWS } = M.register;
const { PROVINCES, THEMES, provinceDisplayEn } = M.taxonomy;
const { storiesOfProvince } = M.provinces;
const { SECTION_CARDS } = M.sections;
const { STORY_HERO_TIERS } = M.leanFacts;
const { FALLBACK_CITIES, citySlug, provinceDisplayName } = M.cities;
const { CITY_FACTS } = M.cityFacts;
const { ROUTE_FACTS } = M.routeFacts;

const storyUrl = (card) => `/about-afghanistan/${card.door}/${card.slug}`;
const worldFile = (rel) => join(PUBLIC, 'world', rel);
const absWorld = (rel) => `${ORIGIN}/world/${rel}`;

/** A story's share image: its own hero where the file exists, else its
 *  card photograph, else the world's plate — filesystem truth, matching
 *  what StoryPage renders. */
function storyImage(card) {
  if (!card.plate && !card.cover && existsSync(worldFile(`${card.slug}/hero.webp`))) {
    return absWorld(`${card.slug}/hero.webp`);
  }
  if (card.photo && existsSync(worldFile(`gallery/${card.photo}-card.webp`))) {
    return absWorld(`gallery/${card.photo}-card.webp`);
  }
  return WORLD_OG;
}
function galleryImage(slug) {
  return slug && existsSync(worldFile(`gallery/${slug}-card.webp`))
    ? absWorld(`gallery/${slug}-card.webp`)
    : WORLD_OG;
}

/** First-story-weight step 2 (run 33): a story hero's 3-tier srcset,
 *  mirroring storyHeroSrcSet in bits.tsx from the same measured tiers,
 *  so the no-JS fallback fetches the right tier instead of the 1080w
 *  hero on phones. Undefined where the story has no tiered hero. */
function storyHeroSrcSet(slug) {
  const tiers = STORY_HERO_TIERS?.[slug];
  if (!tiers || !(tiers.heroW > tiers.cardW)) return undefined;
  const mid = tiers.midW && tiers.midW > tiers.cardW && tiers.midW < tiers.heroW
    ? `, ${absWorld(`${slug}/mid.webp`)} ${tiers.midW}w`
    : '';
  return `${absWorld(`${slug}/card.webp`)} ${tiers.cardW}w${mid}, ${absWorld(`${slug}/hero.webp`)} ${tiers.heroW}w`;
}
/** The SPA hero's sizes string, shared so the fallback picks the same tier. */
const STORY_HERO_SIZES = '(max-width: 1024px) 100vw, 1152px';
/** The slug of a story's own hero URL, else null — plates, covers and
 *  gallery cards are not story heroes and get no preload: exactly one
 *  high-priority image per page (web.dev). */
function storyHeroSlug(image) {
  const m = typeof image === 'string' ? image.match(/\/world\/([^/]+)\/hero\.webp$/) : null;
  return m ? m[1] : null;
}

/** A real page photo (SEO, run 21): the page's own hero/card/door
 *  image. The shared WORLD_OG plate and the booking og-cover are
 *  generic plates, not the page's image — Google says to avoid generic
 *  images as the preferred image, so neither gets a static <img> nor
 *  a sitemap <image:image> entry. */
const isPagePhoto = (img) => Boolean(img) && img !== WORLD_OG && !img.endsWith('/og-cover.jpg');

// ---------------------------------------------------------------------------
// Head + body builders. The shell (dist/index.html) is the template: its
// booking identity is replaced tag-by-tag; everything else — boot
// skeletons, font preloads, the module script — stays byte-identical so
// the SPA boots exactly as before.
// ---------------------------------------------------------------------------
const shell = readFileSync(join(DIST, 'index.html'), 'utf8');

function buildPage({ title, description, path, image, type = 'website', ld, ld2, summary }) {
  const canonical = `${ORIGIN}${path}`;
  // First-story-weight step 2: a story hero is the page's LCP element,
  // so the preload scanner meets it with the stylesheet (web.dev's
  // pattern — preload + imagesrcset + imagesizes, exactly one high
  // priority image per page). Non-hero images get no preload.
  const heroSlug = storyHeroSlug(image);
  const heroSrcSet = heroSlug ? storyHeroSrcSet(heroSlug) : undefined;
  let html = shell;
  html = html.replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${esc(description)}" />`,
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${esc(title)}" />`,
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${esc(description)}" />`,
  );
  html = html.replace(
    /<meta property="og:image" content="[^"]*" \/>/,
    `<meta property="og:image" content="${esc(image)}" />`,
  );
  // og:image dims (SEO, run 21): only the two measured constants are
  // 1200×630 — og-cover.jpg and og-world.jpg. Any other image is a
  // hero of unknown dims: never print a wrong size, so strip the
  // shell's tags and re-emit them only for the known constants.
  html = html.replace(/<meta property="og:image:width" content="[^"]*" \/>\n?/g, '');
  html = html.replace(/<meta property="og:image:height" content="[^"]*" \/>\n?/g, '');
  const extra = [
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:locale:alternate" content="fa_AF" />`,
    `<meta property="og:locale:alternate" content="ps_AF" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    ...(heroSlug
      ? [
          `<link rel="preload" as="image" fetchpriority="high" href="${esc(image)}"${
            heroSrcSet ? ` imagesrcset="${esc(heroSrcSet)}" imagesizes="${STORY_HERO_SIZES}"` : ''
          } />`,
        ]
      : []),
    ...(image && (image === WORLD_OG || image.endsWith('/og-cover.jpg'))
      ? [`<meta property="og:image:width" content="1200" />`, `<meta property="og:image:height" content="630" />`]
      : []),
    // Same-URL hreflang (SEO, run 21): these alternates all point at
    // ONE URL, so they declare nothing Google can act on — hreflang
    // connects *addresses*, and Google recommends a distinct URL per
    // language (Search Central, "Managing Multi-Regional and
    // Multilingual Sites"). Per-language URLs are the queued
    // follow-up; the tags stay until then so the x-default signal is
    // not lost without a replacement.
    `<link rel="alternate" hreflang="en" href="${canonical}" />`,
    `<link rel="alternate" hreflang="fa" href="${canonical}" />`,
    `<link rel="alternate" hreflang="ps" href="${canonical}" />`,
    `<link rel="alternate" hreflang="x-default" href="${canonical}" />`,
    ld ? jsonLd(ld) : '',
    ld2 ? jsonLd(ld2) : '',
  ]
    .filter(Boolean)
    .join('\n    ');
  html = html.replace('</head>', `    ${extra}\n  </head>`);
  if (summary) {
    if (STANDALONE) {
      // Full-body fix: the summary becomes the last child of #root,
      // after the (hidden) boot skeleton — React's mount replaces
      // #root's children wholesale, so it never lingers under the app.
      const anchor = '</div>\n    </div>\n    <script>';
      if (!html.includes(anchor)) throw new Error('prerender: standalone #root anchor not found in shell');
      html = html.replace(anchor, `</div>${summary}\n    </div>\n    <script>`);
    } else {
      html = html.replace('<script type="module"', `${summary}\n    <script type="module"`);
    }
  }
  if (STANDALONE) {
    // The world's own origin has no prefix: every canonical, ld
    // URL and summary link loses '/about-afghanistan', and the
    // story publisher is the library itself, not RAAH.
    html = html
      .replaceAll(`${ORIGIN}/about-afghanistan`, ORIGIN)
      .replaceAll('"/about-afghanistan/', '"/')
      .replaceAll('"/about-afghanistan"', '"/"')
      .replaceAll('"name":"RAAH"', '"name":"About Afghanistan"');
    // Functional residues only — a CSS comment in the shell still
    // tells the prefix's history, which is prose, not an address.
    if (
      html.includes('qd.je/about-afghanistan') ||
      html.includes('raah.dpdns.org') ||
      html.includes('href="/about-afghanistan')
    ) {
      throw new Error(`prerender: standalone page ${path} still carries the integrated address`);
    }
  }
  return html;
}

const NS_STYLE =
  'max-width:46rem;margin:0 auto;padding:2rem 1rem 3rem;font-family:system-ui,sans-serif;color:#F2F5F9;background:#0B0E13;line-height:1.65';
function summaryBlock(heading, lines = [], links = []) {
  const ps = lines.filter(Boolean).map((l) => `<p>${l}</p>`).join('');
  const ul = links.length
    ? `<ul>${links.map((l) => `<li><a href="${esc(l.href)}" style="color:#7FB0F9">${esc(l.label)}</a></li>`).join('')}</ul>`
    : '';
  if (STANDALONE) {
    // A real body, not a noscript: the prep doc's full-body fix.
    return `<div class="prerender-body" style="${NS_STYLE}"><h1>${esc(heading)}</h1>${ps}${ul}<p><a href="/" style="color:#7FB0F9">${esc(W)}</a></p></div>`;
  }
  return `<noscript><div style="${NS_STYLE}"><h1>${esc(heading)}</h1>${ps}${ul}<p><a href="/about-afghanistan" style="color:#7FB0F9">${esc(W)}</a> · <a href="/" style="color:#7FB0F9">RAAH</a></p></div></noscript>`;
}
const l3Lines = (title, hook) => [
  esc(hook.en),
  `<span lang="fa" dir="rtl">${esc(title.fa)} — ${esc(hook.fa)}</span>`,
  `<span lang="ps" dir="rtl">${esc(title.ps)} — ${esc(hook.ps)}</span>`,
];
const collectionLd = (name, description, url, items) => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name,
  description,
  url,
  inLanguage: 'en',
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: items.slice(0, 60).map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${ORIGIN}${it.href}`,
      name: it.label,
    })),
  },
});

/** BreadcrumbList (SEO, run 21): a second JSON-LD block. `items` are
 *  { name, url } in walk order; positions are 1-based. The standalone
 *  pass in buildPage strips the '/about-afghanistan' prefix from the
 *  URLs exactly as it does for canonicals, so one builder serves both
 *  deployments. */
const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: it.url,
  })),
});

// ---------------------------------------------------------------------------
// The inventory. kind 'page' = a prerendered static file; kind 'app' = a
// booking client route that keeps the shell. Patterns cover the dynamic
// app routes (ids are database values, never enumerable).
// ---------------------------------------------------------------------------
const APP_STATIC = [
  '/', '/companies', '/routes', '/cities', '/help', '/about', '/contact',
  '/for-companies', '/travel-tips', '/search', '/bookings', '/sign-in',
  '/sign-up', '/company', '/admin', '/privacy', '/terms', '/cancellation',
  '/security',
];
const APP_SITEMAP = new Set([
  '/', '/companies', '/routes', '/cities', '/help', '/about', '/contact',
  '/for-companies', '/travel-tips',
]);
const APP_PATTERNS = [
  '^/companies/[^/]+$',
  '^/trips/[^/]+/seats$',
  '^/trips/[^/]+/checkout$',
  '^/tickets/[^/]+$',
  '^/tickets/[^/]+/track$',
  '^/cities/[^/]+$',
  '^/routes/[^/]+$',
];

const pages = []; // { path, html, sitemap, lastmod, image }
const addPage = (path, spec, sitemap = true) => {
  // Standalone: the world lives at the root — strip the prefix
  // from the page's own path (its canonical follows in buildPage;
  // prefixed URLs inside the spec are normalized there too).
  if (STANDALONE) path = path === '/about-afghanistan' ? '/' : path.replace('/about-afghanistan', '');
  // SEO (run 21): the static summary carries the page's own hero photo
  // so crawlers and no-JS readers see it without React boot — one
  // <img>, same absolute URL as og:image, never lazy, alt = the EN
  // title from the summary's own <h1>. Injected here, BEFORE the spec
  // hash, so the lastmod stamp honestly moves with the printed page.
  // The React app replaces the shell wholesale on boot (integrated:
  // the tag sits in <noscript>, never rendered with JS on), so the
  // static <img> never lingers under the app — the probe proves it.
  if (spec.summary && isPagePhoto(spec.image)) {
    const h1 = spec.summary.match(/<h1>(.*?)<\/h1>/);
    if (!h1) throw new Error(`prerender: summary without <h1> at ${path}`);
    // First-story-weight step 2: a story hero's fallback <img> carries
    // the 3-tier srcset + fetchpriority, so the no-JS path stops
    // fetching the 1080w hero on phones. Other page photos keep the
    // plain tag (one high-priority image per page).
    const imgHeroSlug = storyHeroSlug(spec.image);
    const imgHeroSrcSet = imgHeroSlug ? storyHeroSrcSet(imgHeroSlug) : undefined;
    const imgTag = `<img src="${esc(spec.image)}"${
      imgHeroSrcSet ? ` srcset="${esc(imgHeroSrcSet)}" sizes="${STORY_HERO_SIZES}"` : ''
    }${imgHeroSlug ? ' fetchpriority="high"' : ''} alt="${h1[1]}" style="max-width:100%;height:auto;display:block;margin:1rem 0" />`;
    spec = { ...spec, summary: spec.summary.replace('</h1>', `</h1>${imgTag}`) };
  }
  // Freshness: the stamp follows the spec's hash, never the build.
  // The spec carries no dates yet, so the hash is circularity-free:
  // an unchanged spec keeps its old stamp, a changed spec stamps
  // today, and the injected dateModified can never move the hash.
  const hash = specHash(spec);
  const prev = seoPrev[path];
  const lastmod = prev && prev.h === hash && /^\d{4}-\d{2}-\d{2}$/.test(prev.m ?? '') ? prev.m : KABUL_TODAY;
  seoNext[path] = { h: hash, m: lastmod };
  let finalSpec = spec;
  if (spec.ld && spec.ld['@type'] === 'Article') {
    // Article only: dateModified from the same hash-driven stamp,
    // author the publishing institution. datePublished stays omitted
    // (see the Freshness section — no invented publication dates).
    finalSpec = {
      ...spec,
      ld: {
        ...spec.ld,
        dateModified: lastmod,
        author: { '@type': 'Organization', name: 'RAAH', url: `${ORIGIN}/` },
      },
    };
  }
  pages.push({ path, html: buildPage({ ...finalSpec, path }), sitemap, lastmod, image: finalSpec.image });
};

// --- Booking content pages (integrated deployment only) ----------------------
for (const f of STANDALONE ? [] : ROUTE_FACTS) {
  const path = `/routes/${citySlug(f.fromName)}-${citySlug(f.toName)}`;
  addPage(path, {
    title: `${f.fromName} → ${f.toName} — RAAH`,
    description: f.note.en,
    image: `${ORIGIN}/og-cover.jpg`,
    ld: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: `${f.fromName} → ${f.toName}`,
      description: f.note.en,
      url: `${ORIGIN}${path}`,
      inLanguage: 'en',
    },
    summary: summaryBlock(`${f.fromName} → ${f.toName}`, [
      esc(f.note.en),
      `${esc(f.highway.en)} · ${f.distanceKm} km · ${esc(f.durationHours)} hours`,
    ]),
  });
}
for (const c of STANDALONE ? [] : FALLBACK_CITIES) {
  const slug = citySlug(c.name);
  const fact = CITY_FACTS.find((x) => x.name === c.name);
  const path = `/cities/${slug}`;
  addPage(path, {
    title: `${c.name} — RAAH`,
    description: fact ? fact.knownFor.en : en['hero.subtitle'],
    image: `${ORIGIN}/og-cover.jpg`,
    ld: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: c.name,
      description: fact ? fact.knownFor.en : undefined,
      url: `${ORIGIN}${path}`,
      inLanguage: 'en',
    },
    summary: summaryBlock(c.name, fact ? l3Lines({ en: c.name, fa: c.name, ps: c.name }, fact.knownFor) : []),
  });
}

// --- World: home + fixed pages ----------------------------------------------
const sectionTarget = (to) => {
  // Mirror of router.tsx routeToUrl for world routes (focus → path only).
  switch (to.name) {
    case 'world': return '/about-afghanistan';
    case 'worldGlance': return '/about-afghanistan/glance';
    case 'worldDoor': return `/about-afghanistan/${to.door}`;
    case 'worldShelf': return `/about-afghanistan/${to.door}/shelf/${to.shelf}`;
    case 'worldStory': return `/about-afghanistan/${to.door}/${to.slug}`;
    case 'worldTimeline': return '/about-afghanistan/story/timeline';
    case 'worldGallery': return '/about-afghanistan/gallery';
    case 'worldReading': return '/about-afghanistan/reading';
    case 'worldRecords': return '/about-afghanistan/records';
    case 'worldCredits': return '/about-afghanistan/credits';
    case 'worldMusic': return '/about-afghanistan/music';
    case 'worldFilms': return '/about-afghanistan/films';
    case 'worldSections': return '/about-afghanistan/sections';
    case 'worldMap': return '/about-afghanistan/map';
    case 'worldProvinces': return '/about-afghanistan/provinces';
    case 'worldProvince': return `/about-afghanistan/provinces/${to.province}`;
    case 'worldThemes': return '/about-afghanistan/themes';
    case 'worldRegister': return '/about-afghanistan/people/register';
    default: return '/about-afghanistan';
  }
};
const sectionLinks = SECTION_CARDS.map((c) => ({
  href: sectionTarget(c.to),
  label:
    (c.name
      ? c.name.en
      : c.nameKey
        ? en[c.nameKey]
        : c.doorName
          ? (DOORS.find((d) => d.id === c.doorName)?.name.en ?? '')
          : '') || c.id,
}));

/* ISSUE-AS-HOMEPAGE (hourly research run 38): the home's contents
 *  band in the prerendered HTML — the five picked stories as links
 *  in the no-JS summary, resolved with the same picks module and the
 *  same SOTD dedup the client renders, so the summary can never
 *  drift from the page. (The prerender emits meta + summary, not
 *  React markup — the brief's "rows in the prerendered HTML" is
 *  honoured through this summary, the mechanism that actually
 *  exists; see the run log.) */
const contentsLinks = M.picks
  .resolveContentsPicks(STORY_CARDS, M.idx.storyOfTheDay().slug)
  .map((c) => ({ href: storyUrl(c), label: c.title.en }));

addPage('/about-afghanistan', {
  title: `${en['world.name']} — ${en['world.tagline']}`,
  description: en['world.homeBandBody'],
  image: WORLD_OG,
  ld: collectionLd(en['world.name'], en['world.homeBandBody'], `${ORIGIN}/about-afghanistan`, sectionLinks),
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
  ]),
  summary: summaryBlock(en['world.name'], [esc(en['world.tagline']), esc(en['world.homeBandBody'])], [...sectionLinks, ...contentsLinks]),
});
addPage('/about-afghanistan/glance', {
  title: `${en['world.glanceTitle']} — ${W}`,
  description: en['world.glanceIntro'],
  image: galleryImage('afghanistan-map-cia'),
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
    { name: en['world.glanceTitle'], url: `${ORIGIN}/about-afghanistan/glance` },
  ]),
  summary: summaryBlock(en['world.glanceTitle'], [esc(en['world.glanceIntro'])]),
});
addPage('/about-afghanistan/sections', {
  title: `${en['world.sectionsTitle'].replace('{n}', String(SECTION_CARDS.length))} — ${W}`,
  description: en['world.sectionsIntro'],
  image: absWorld('sections/story-of-the-land.webp'),
  ld: collectionLd(en['world.sectionsTitle'].replace('{n}', String(SECTION_CARDS.length)), en['world.sectionsIntro'], `${ORIGIN}/about-afghanistan/sections`, sectionLinks),
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
    { name: en['world.sectionsTitle'].replace('{n}', String(SECTION_CARDS.length)), url: `${ORIGIN}/about-afghanistan/sections` },
  ]),
  summary: summaryBlock(en['world.sectionsTitle'].replace('{n}', String(SECTION_CARDS.length)), [esc(en['world.sectionsIntro']), esc(en['world.indexTitle']), esc(en['world.indexIntro'])], sectionLinks),
});
addPage('/about-afghanistan/story/timeline', {
  title: `${en['world.timelineTitle']} — ${W}`,
  description: en['world.timelineIntro'],
  image: WORLD_OG,
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
    { name: en['world.timelineTitle'], url: `${ORIGIN}/about-afghanistan/story/timeline` },
  ]),
  summary: summaryBlock(
    en['world.timelineTitle'],
    [esc(en['world.timelineIntro'])],
    TIMELINE.filter((e) => e.storySlug).slice(0, 40).map((e) => {
      const card = STORY_CARDS.find((s) => s.slug === e.storySlug);
      return { href: card ? storyUrl(card) : '/about-afghanistan/story/timeline', label: `${e.when.en} — ${e.title.en}` };
    }),
  ),
});
addPage('/about-afghanistan/gallery', {
  title: `${en['world.galleryTitle']} — ${W}`,
  description: en['world.galleryIntro'],
  image: GALLERY[0] ? galleryImage(GALLERY[0].slug) : WORLD_OG,
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
    { name: en['world.galleryTitle'], url: `${ORIGIN}/about-afghanistan/gallery` },
  ]),
  summary: summaryBlock(en['world.galleryTitle'], [
    esc(en['world.galleryIntro']),
    ...GALLERY.slice(0, 12).map((g) => esc(`${g.title.en} — ${g.note.en}`)),
  ]),
});
addPage('/about-afghanistan/reading', {
  title: `${en['world.readingTitle']} — ${W}`,
  description: en['world.readingIntro'],
  image: WORLD_OG,
  ld: {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', name: en['world.readingTitle'], description: en['world.readingIntro'], url: `${ORIGIN}/about-afghanistan/reading`, inLanguage: 'en' },
      ...BOOKS.map((b) => ({ '@type': 'Book', name: b.title, author: b.author, datePublished: b.year })),
    ],
  },
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
    { name: en['world.readingTitle'], url: `${ORIGIN}/about-afghanistan/reading` },
  ]),
  summary: summaryBlock(en['world.readingTitle'], [
    esc(en['world.readingIntro']),
    ...BOOKS.map((b) => esc(`${b.title} — ${b.author}, ${b.year}`)),
    ...SHELF.map((s) => esc(`${s.title} (${s.year})`)),
  ]),
});
addPage('/about-afghanistan/records', {
  title: `${en['world.recordsTitle']} — ${W}`,
  description: en['world.recordsIntro'],
  image: WORLD_OG,
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
    { name: en['world.recordsTitle'], url: `${ORIGIN}/about-afghanistan/records` },
  ]),
  summary: summaryBlock(en['world.recordsTitle'], [
    esc(en['world.recordsIntro']),
    ...RECORDS.map((r) => esc(`${r.honour.en} — ${r.who.en} (${r.year})`)),
  ]),
});
addPage('/about-afghanistan/credits', {
  title: `${en['world.creditsPageTitle']} — ${W}`,
  description: en['world.creditsIntro'],
  image: WORLD_OG,
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
    { name: en['world.creditsPageTitle'], url: `${ORIGIN}/about-afghanistan/credits` },
  ]),
  summary: summaryBlock(en['world.creditsPageTitle'], [esc(en['world.creditsIntro'])]),
});
addPage('/about-afghanistan/music', {
  title: `${en['world.musicTitle']} — ${W}`,
  description: en['world.musicIntro'],
  image: WORLD_OG,
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
    { name: en['world.musicTitle'], url: `${ORIGIN}/about-afghanistan/music` },
  ]),
  summary: summaryBlock(en['world.musicTitle'], [
    esc(en['world.musicIntro']),
    ...(M.media.QASIM_TRACKS ?? []).map((tr) => esc(`${tr.title.en} — ${tr.performer.en}`)),
  ]),
});
addPage('/about-afghanistan/films', {
  title: `${en['world.filmsTitle']} — ${W}`,
  description: en['world.filmsIntro'],
  image: FILMS[0]?.parts[0]?.poster ? absWorld(FILMS[0].parts[0].poster) : WORLD_OG,
  ld: {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', name: en['world.filmsTitle'], description: en['world.filmsIntro'], url: `${ORIGIN}/about-afghanistan/films`, inLanguage: 'en' },
      ...FILMS.map((f) => ({
        '@type': 'VideoObject',
        name: f.title.en,
        description: f.twin.en,
        thumbnailUrl: f.parts[0]?.poster ? absWorld(f.parts[0].poster) : WORLD_OG,
        contentUrl: f.parts[0]?.file ? absWorld(f.parts[0].file) : undefined,
        duration: `PT${Math.round(f.duration)}S`,
        inLanguage: 'en',
      })),
    ],
  },
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
    { name: en['world.filmsTitle'], url: `${ORIGIN}/about-afghanistan/films` },
  ]),
  summary: summaryBlock(en['world.filmsTitle'], [
    esc(en['world.filmsIntro']),
    ...FILMS.map((f) => esc(`${f.title.en} (${f.year}) — ${f.twin.en}`)),
  ]),
});
addPage('/about-afghanistan/themes', {
  title: `Themes — ${W}`,
  description: THEMES.map((t) => t.name.en).join(' · '),
  image: WORLD_OG,
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
    { name: 'Themes', url: `${ORIGIN}/about-afghanistan/themes` },
  ]),
  summary: summaryBlock('Themes', THEMES.map((t) =>
    esc(`${t.name.en} — ${STORY_CARDS.filter((s) => s.themes.includes(t.id)).length} stories`),
  )),
});
addPage('/about-afghanistan/people/register', {
  title: `Biographical Register A–Z — ${W}`,
  description: (SECTION_CARDS.find((c) => c.id === 'register')?.hook.en) ?? en['world.name'],
  image: WORLD_OG,
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
    { name: 'Biographical Register A–Z', url: `${ORIGIN}/about-afghanistan/people/register` },
  ]),
  summary: summaryBlock('Biographical Register A–Z',
    REGISTER_ROWS.map((r) => esc(`${r.name.en} (${r.years}) — ${r.breath}`)),
    REGISTER_ROWS.filter((r) => r.storySlug).map((r) => {
      const card = STORY_CARDS.find((s) => s.slug === r.storySlug);
      return { href: card ? storyUrl(card) : '/about-afghanistan/people/register', label: r.name.en };
    }),
  ),
});

// --- World: provinces ---------------------------------------------------------
const byProvince = SECTION_CARDS.find((c) => c.id === 'by-province');
const livingMap = SECTION_CARDS.find((c) => c.id === 'living-map');
addPage('/about-afghanistan/map', {
  // The map's static face: the province list — the whole section's
  // index. (MAP 2D REBUILD 2026-11-27: the poster image is deleted
  // with the 3D tiers; the section card image is the share face.)
  title: `${en['world.mapTitle']} — ${W}`,
  description: livingMap.hook.en,
  image: absWorld('sections/living-map.webp'),
  ld: collectionLd(en['world.mapTitle'], livingMap.hook.en, `${ORIGIN}/about-afghanistan/map`,
    PROVINCES.map((p) => ({ href: `/about-afghanistan/provinces/${p.id}`, label: provinceDisplayEn(p.id) }))),
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
    { name: en['world.mapTitle'], url: `${ORIGIN}/about-afghanistan/map` },
  ]),
  summary: summaryBlock(en['world.mapTitle'], [esc(livingMap.hook.en)],
    PROVINCES.map((p) => ({ href: `/about-afghanistan/provinces/${p.id}`, label: provinceDisplayEn(p.id) }))),
});
addPage('/about-afghanistan/provinces', {
  title: `${byProvince.name.en} — ${W}`,
  description: byProvince.hook.en,
  image: absWorld('sections/by-province.webp'),
  ld: collectionLd(byProvince.name.en, byProvince.hook.en, `${ORIGIN}/about-afghanistan/provinces`,
    PROVINCES.map((p) => ({ href: `/about-afghanistan/provinces/${p.id}`, label: provinceDisplayEn(p.id) }))),
  ld2: breadcrumbLd([
    { name: 'Home', url: `${ORIGIN}/` },
    { name: W, url: `${ORIGIN}/about-afghanistan` },
    { name: byProvince.name.en, url: `${ORIGIN}/about-afghanistan/provinces` },
  ]),
  summary: summaryBlock(byProvince.name.en, [esc(byProvince.hook.en)],
    PROVINCES.map((p) => ({ href: `/about-afghanistan/provinces/${p.id}`, label: provinceDisplayEn(p.id) }))),
});
for (const p of PROVINCES) {
  // The app's own EN display form (ProvincePage uses provinceDisplayEn;
  // provinceDisplayName(id, 'en') returns the raw id — it expects an
  // English name as input, not an id).
  const name = provinceDisplayEn(p.id);
  const stories = storiesOfProvince(p.id);
  const lead = stories[0];
  const path = `/about-afghanistan/provinces/${p.id}`;
  addPage(path, {
    title: `${name} — ${W}`,
    description: lead ? lead.hook.en : byProvince.hook.en,
    image: galleryImage(M.provinces.provinceImage(p.id)),
    ld: collectionLd(name, lead ? lead.hook.en : byProvince.hook.en, `${ORIGIN}${path}`,
      stories.map((s) => ({ href: storyUrl(s), label: s.title.en }))),
    ld2: breadcrumbLd([
      { name: 'Home', url: `${ORIGIN}/` },
      { name: W, url: `${ORIGIN}/about-afghanistan` },
      { name, url: `${ORIGIN}${path}` },
    ]),
    summary: summaryBlock(name, lead ? [esc(lead.hook.en)] : [esc(byProvince.hook.en)],
      stories.map((s) => ({ href: storyUrl(s), label: s.title.en }))),
  });
}

// --- World: doors + shelves + stories -----------------------------------------
const SHELF_KEYS = {
  stories: 'world.shelfStories',
  gallery: 'world.shelfGallery',
  listen: 'world.shelfListen',
  reading: 'world.shelfRead',
  facts: 'world.shelfFacts',
};
const storyDoors = DOORS.filter((d) => ['story', 'places', 'people', 'land', 'hands'].includes(d.id));
for (const door of storyDoors) {
  const stories = STORY_CARDS.filter((s) => s.door === door.id);
  const path = `/about-afghanistan/${door.id}`;
  addPage(path, {
    title: `${door.name.en} — ${W}`,
    description: door.line.en,
    image: `${ORIGIN}${door.image}`,
    ld: collectionLd(door.name.en, door.line.en, `${ORIGIN}${path}`,
      stories.map((s) => ({ href: storyUrl(s), label: s.title.en }))),
    ld2: breadcrumbLd([
      { name: 'Home', url: `${ORIGIN}/` },
      { name: W, url: `${ORIGIN}/about-afghanistan` },
      { name: door.name.en, url: `${ORIGIN}${path}` },
    ]),
    summary: summaryBlock(door.name.en, l3Lines(door.name, door.line),
      stories.map((s) => ({ href: storyUrl(s), label: s.title.en }))),
  });
  for (const shelf of Object.keys(SHELF_KEYS)) {
    const spath = `${path}/shelf/${shelf}`;
    addPage(spath, {
      title: `${en[SHELF_KEYS[shelf]]} — ${door.name.en} — ${W}`,
      description: door.line.en,
      image: `${ORIGIN}${door.image}`,
      ld2: breadcrumbLd([
        { name: 'Home', url: `${ORIGIN}/` },
        { name: door.name.en, url: `${ORIGIN}${path}` },
        { name: `${en[SHELF_KEYS[shelf]]} — ${door.name.en}`, url: `${ORIGIN}${spath}` },
      ]),
      summary: summaryBlock(`${en[SHELF_KEYS[shelf]]} — ${door.name.en}`, [esc(door.line.en)],
        shelf === 'stories' ? stories.map((s) => ({ href: storyUrl(s), label: s.title.en })) : []),
    });
  }
}
const seen = new Set();
for (const card of STORY_CARDS) {
  const path = storyUrl(card);
  if (seen.has(path)) console.warn(`prerender: duplicate story route ${path}`);
  seen.add(path);
  addPage(path, {
    title: `${card.title.en} — ${W}`,
    description: card.hook.en,
    image: storyImage(card),
    type: 'article',
    ld: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: card.title.en,
      description: card.hook.en,
      image: storyImage(card),
      mainEntityOfPage: `${ORIGIN}${path}`,
      inLanguage: 'en',
      publisher: { '@type': 'Organization', name: 'RAAH', url: `${ORIGIN}/` },
    },
    ld2: breadcrumbLd([
      { name: 'Home', url: `${ORIGIN}/` },
      { name: W, url: `${ORIGIN}/about-afghanistan` },
      { name: (DOORS.find((d) => d.id === card.door)?.name.en) ?? card.door, url: `${ORIGIN}/about-afghanistan/${card.door}` },
      { name: card.title.en, url: `${ORIGIN}${path}` },
    ]),
    summary: summaryBlock(card.title.en, [
      ...l3Lines(card.title, card.hook),
      esc(`${card.place.en} · ${card.era.en}`),
    ], [{ href: `/about-afghanistan/${card.door}`, label: (DOORS.find((d) => d.id === card.door)?.name.en) ?? card.door }]),
  });
}

// ---------------------------------------------------------------------------
// Emit: pages, 404, manifest, sitemap.
// ---------------------------------------------------------------------------
let bytes = 0;
for (const p of pages) {
  // The standalone home's path is '/' — its file IS the shell.
  const file = p.path === '/' ? join(DIST, 'index.html') : join(DIST, `${p.path}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, p.html);
  bytes += statSync(file).size;
}

const notFound = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>${esc(en['world.notFoundTitle'])} — ${STANDALONE ? W : 'RAAH'}</title>
    <style>
      body { margin: 0; background: #0B0E13; color: #F2F5F9; font-family: -apple-system, "Segoe UI", Roboto, sans-serif; }
      main { max-width: 42rem; margin: 0 auto; padding: 4rem 1.25rem; }
      h1 { font-size: 1.9rem; line-height: 1.25; }
      p { color: #B9C2CF; line-height: 1.7; }
      a { color: #7FB0F9; }
      .doors { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; }
      .doors a { border: 1px solid rgba(255,255,255,0.16); border-radius: 999px; padding: 0.6rem 1.1rem; text-decoration: none; }
    </style>
  </head>
  <body>
    <main>
      <h1>${esc(en['world.notFoundTitle'])}</h1>
      <p>${esc(en['world.notFoundBody'])}</p>
      <div class="doors">
        ${STANDALONE
          ? `<a href="/sections">${esc(en['world.sectionsTitle'].replace('{n}', String(SECTION_CARDS.length)))}</a>
        <a href="/">${esc(en['world.name'])}</a>`
          : `<a href="/about-afghanistan/sections">${esc(en['world.name'])}</a>
        <a href="/">RAAH — Afghanistan Bus Ticket Booking</a>`}
      </div>
    </main>
  </body>
</html>
`;
writeFileSync(join(DIST, '404.html'), notFound);

const manifest = {
  v: 1,
  pages: pages.map((p) => p.path),
  // The standalone worker knows no booking routes at all.
  app: STANDALONE ? [] : APP_STATIC,
  patterns: STANDALONE ? [] : APP_PATTERNS,
};
writeFileSync(join(DIST, 'routes-manifest.json'), JSON.stringify(manifest));

// Sitemap entries: prerendered pages carry their hash-driven
// <lastmod>; app-shell URLs carry none (see the Freshness section).
// SEO (run 21): pages with a real photo also carry one
// <image:image> entry — the hero, same absolute URL as og:image.
// Generic plates (WORLD_OG, og-cover) get none.
const sitemapEntries = [
  ...(STANDALONE ? [] : APP_STATIC.filter((p) => APP_SITEMAP.has(p)).map((p) => ({ loc: p, lastmod: null, image: null }))),
  ...pages.filter((p) => p.sitemap).map((p) => ({ loc: p.path, lastmod: p.lastmod, image: isPagePhoto(p.image) ? p.image : null })),
];
const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
  sitemapEntries.map((e) => {
    const img = e.image ? `<image:image><image:loc>${esc(e.image)}</image:loc></image:image>` : '';
    return e.lastmod
      ? `  <url><loc>${ORIGIN}${e.loc}</loc><lastmod>${e.lastmod}</lastmod>${img}</url>`
      : `  <url><loc>${ORIGIN}${e.loc}</loc>${img}</url>`;
  }).join('\n') +
  `\n</urlset>\n`;
writeFileSync(join(DIST, 'sitemap.xml'), sitemap);
// The public/ write-back feeds the NEXT integrated build's static
// copy — a standalone run must never overwrite it.
if (!STANDALONE) writeFileSync(join(PUBLIC, 'sitemap.xml'), sitemap);

// Persist the freshness manifest: dist/ for this build, public/ as
// the store the next integrated build reads (a standalone run must
// never overwrite it).
const seoManifestJson = JSON.stringify(seoNext, null, 2) + '\n';
writeFileSync(join(DIST, 'seo-lastmod.json'), seoManifestJson);
if (!STANDALONE) writeFileSync(SEO_MANIFEST, seoManifestJson);

console.log(
  `prerender: ${pages.length} pages (${bytes} B of HTML), app ${manifest.app.length} + ${manifest.patterns.length} patterns, ` +
  `sitemap ${sitemapEntries.length} URLs (${sitemapEntries.filter((e) => e.lastmod).length} with lastmod, ${sitemapEntries.filter((e) => e.image).length} with image), manifest ${manifest.pages.length} pages, ` +
  `seo-lastmod ${Object.keys(seoNext).length} entries`,
);
