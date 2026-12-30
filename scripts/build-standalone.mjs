// SEPARATION BUILD (2026-11-28): build «About Afghanistan» as its
// own site into dist-world/ — its own origin (afghanistan.qd.je),
// root paths, no booking routes, no RAAH branding. The integrated
// dist/ is never read or written by this script, so the two
// deployments can be built and shipped independently.
//
// The standalone entry is a prepared world.html: index.html with
// the entry script swapped to src/main-world.tsx and the shell's
// identity rewritten to the world's own. Every substitution is
// asserted — a drifted index.html fails this build loudly instead
// of shipping RAAH branding on the world's site.
import { execFileSync } from 'node:child_process';
import { cpSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'dist-world');
const WORLD_HTML = join(ROOT, 'world.html');
const env = { ...process.env, VITE_WORLD_MODE: 'standalone', PRERENDER_OUTDIR: 'dist-world' };
const run = (cmd, args) => execFileSync(cmd, args, { cwd: ROOT, env, stdio: 'inherit' });

function prepareWorldHtml() {
  let html = readFileSync(join(ROOT, 'index.html'), 'utf8');
  const sub = (from, to) => {
    if (!html.includes(from)) throw new Error(`standalone shell: pattern not found: ${from.slice(0, 70)}`);
    html = html.replace(from, to);
  };
  // The entry: the world's own root, no booking graph.
  sub(
    '<script type="module" src="/src/main.tsx"></script>',
    '<script type="module" src="/src/main-world.tsx"></script>',
  );
  // Identity: the world's mark is the favicon; its name and its own
  // one-line description (world.homeBandBody, verbatim) replace
  // every RAAH string in the head.
  sub(
    '<link rel="icon" type="image/png" href="/favicon.png" />',
    '<link rel="icon" type="image/svg+xml" href="/world-mark.svg" />\n    <link rel="icon" type="image/png" href="/world-icon-192.png" />',
  );
  sub('<link rel="apple-touch-icon" href="/logo-180.png" />', '<link rel="apple-touch-icon" href="/world-icon-180.png" />');
  sub(
    '<title>RAAH — Afghanistan Bus Ticket Booking</title>',
    '<title>About Afghanistan — The land · The people · The story.</title>',
  );
  sub(
    '<meta name="description" content="RAAH is Afghanistan\'s bus ticket booking platform. Search intercity routes, choose your seat, book online and pay cash at the company office." />',
    '<meta name="description" content="6,000 years of history, crafts and customs — in English, Dari and Pashto." />',
  );
  sub('content="RAAH — Book Bus Tickets Across Afghanistan"', 'content="About Afghanistan"');
  sub(
    'content="Search intercity bus routes across Afghanistan, choose your seat, and book in minutes. Pay cash at the company office."',
    'content="6,000 years of history, crafts and customs — in English, Dari and Pashto."',
  );
  // RUN 22 (2026-11-30): run 21's SEO build made the shell og:image
  // absolute (https://raah.dpdns.org/og-cover.jpg); the relative
  // pattern below stopped matching and the standalone build died
  // here. Match the absolute URL run 21 ships.
  sub('content="https://raah.dpdns.org/og-cover.jpg"', 'content="https://afghanistan.qd.je/world/og-world.jpg"');
  sub('<meta property="og:site_name" content="RAAH" />', '<meta property="og:site_name" content="About Afghanistan" />');
  // RAAH's Search Console verifications are not the world's.
  html = html.replace(/\s*<meta name="google-site-verification"[^>]*>/g, '');
  // The booking knowledge graph becomes the library's own.
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@graph": [
          { "@type": "Organization", "name": "About Afghanistan", "url": "https://afghanistan.qd.je/", "logo": "https://afghanistan.qd.je/world-icon-512.png" },
          { "@type": "WebSite", "name": "About Afghanistan", "url": "https://afghanistan.qd.je/", "inLanguage": ["en", "fa", "ps"] }
        ]
      }
    </script>`,
  );
  if (html.includes('"name": "RAAH"')) throw new Error('standalone shell: booking JSON-LD survived');
  // No Supabase on the standalone site — drop its preconnects.
  html = html.replace(/\s*<link rel="(?:preconnect|dns-prefetch)" href="https:\/\/rmsygifqxpsnhafpgyba\.supabase\.co"[^>]*>/g, '');
  // The world's RTL face is always Estedad on its own site.
  sub(
    "l.href = location.pathname.indexOf('/about-afghanistan') === 0\n            ? '/fonts/estedad-arabic.woff2'\n            : '/fonts/vazirmatn-arabic.woff2';",
    "l.href = '/fonts/estedad-arabic.woff2';",
  );
  // Every path is a world path here: the world boot always shows.
  sub("if (window.location.pathname.indexOf('/about-afghanistan') === 0) {", 'if (true) {');
  // The booking boot skeleton never ships on the world's site.
  html = html.replace(/<div class="boot" id="raah-boot"[\s\S]*?(?=\s*<div class="wboot" id="world-boot")/, '');
  if (html.includes('id="raah-boot"')) throw new Error('standalone shell: booking boot survived');
  writeFileSync(WORLD_HTML, html);
}

// Fresh output: a stale dist-world could smuggle integrated files in.
rmSync(OUT, { recursive: true, force: true });
prepareWorldHtml();
try {
  // 1. The generated world-stats module (the integrated prebuild step).
  run('node', ['scripts/world-stats.mjs']);
  // 2. The app bundle in standalone mode (vite.config points Rollup
  //    at world.html and gives the PWA manifest the world's identity).
  run('npx', ['vite', 'build', '--outDir', 'dist-world']);
} finally {
  rmSync(WORLD_HTML, { force: true });
}
// The emitted entry is world.html; on its own origin it is index.html.
// The service worker's precache names it too — rename it there as well.
renameSync(join(OUT, 'world.html'), join(OUT, 'index.html'));
const swPath = join(OUT, 'sw.js');
const sw = readFileSync(swPath, 'utf8');
if (!sw.includes('world.html')) throw new Error('build-standalone: sw.js does not name world.html — precache rename unsafe');
writeFileSync(swPath, sw.replaceAll('world.html', 'index.html'));
// 3. Prerendered world pages at root paths (full-body summaries),
//    a world-only routes manifest, sitemap and 404.
run('node', ['scripts/prerender.mjs']);
// 4. The standalone worker: the same helper core, the adapter whose
//    canonical host is afghanistan.qd.je. Deploys must ship this
//    file as dist-world/_worker.js (cf.py's _worker.js form field).
cpSync(join(ROOT, 'worker/_worker.standalone.js'), join(OUT, '_worker.js'));
// 5. Prune the booking brand: public/ ships wholesale into both
//    dists, but nothing of RAAH's brand may ride on the world's site.
for (const f of [
  'favicon.png', 'favicon.svg', 'favicon.ico',
  'logo-180.png', 'logo-192.png', 'logo-512.png', 'logo.svg',
  'logo-mark.png', 'logo-mark.webp',
  'logo-lockup.png', 'logo-lockup-dark.png', 'logo-wordmark-1024.png',
  'logo-lockup.svg', 'logo-white.svg',
  'og-cover.jpg',
]) {
  rmSync(join(OUT, f), { force: true });
}
console.log('build-standalone: dist-world ready');
