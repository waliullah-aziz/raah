import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import { fileURLToPath, URL } from 'node:url';

/* SEPARATION BUILD (2026-11-28): one codebase, two deployments.
 * VITE_WORLD_MODE=standalone builds «About Afghanistan» as its own
 * site (scripts/build-standalone.mjs): the build script prepares a
 * world.html entry (the world's own root, src/main-world.tsx, and
 * the world's own shell identity) and this config points Rollup at
 * it and gives the PWA manifest the world's name + icons. The
 * integrated build is untouched: default entry, RAAH's manifest. */
const STANDALONE = process.env.VITE_WORLD_MODE === 'standalone';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      // 'prompt', never 'autoUpdate': a passenger mid-booking must NEVER be
      // force-reloaded by a new service worker. The app shows its own
      // "New version available" banner and reloads only on the user's tap.
      // (Lesson from GitHub research 2026-11-03: a trading app uses the same
      // rule because a refresh mid-trade is forbidden; same logic for a
      // half-finished ticket purchase.)
      registerType: 'prompt',
      manifest: STANDALONE
        ? {
            name: 'About Afghanistan',
            short_name: 'About Afghanistan',
            description: '6,000 years of history, crafts and customs — in English, Dari and Pashto.',
            theme_color: '#0B0E13',
            background_color: '#0B0E13',
            display: 'standalone' as const,
            start_url: '/',
            icons: [
              { src: '/world-icon-192.png', sizes: '192x192', type: 'image/png' },
              { src: '/world-icon-512.png', sizes: '512x512', type: 'image/png' },
              { src: '/world-icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
            ],
          }
        : {
        name: 'RAAH — Afghanistan Bus Ticket Booking',
        short_name: 'RAAH',
        description: "Afghanistan's digital bus booking platform — search routes, choose seats, pay cash at the company office.",
        theme_color: '#0B0E13',
        background_color: '#0B0E13',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: '/logo-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/logo-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/logo-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // RAAH is a single-page app with no real URLs (refresh lands on Home
        // by design), so the offline fallback IS the app shell itself.
        navigateFallback: 'index.html',
        // B3 (2026-11-26): real files must never be answered with the
        // app shell. A visitor who taps a Reading Room book opens the
        // PDF in a new tab — a navigation the fallback would otherwise
        // hijack to Home for anyone whose service worker is already
        // installed. No app route ends in a file extension or lives
        // under /world/ (the media root), so both patterns are safe.
        navigateFallbackDenylist: [/^\/world\//, /\.[a-z0-9]+$/i],
        // PERF-1: fonts are self-hosted now, so the old Google-Fonts
        // runtime rules are gone. woff2 joins the precache (revisioned
        // by Workbox, so a changed font file refreshes with the shell).
        // Supabase API traffic is NEVER cached (auth, seats, holds, prices
        // must always be live) — no runtime rule matches it, so it always
        // goes to the network.
        // PERF-3: webp joins the precache (the header brand tile is webp
        // now, so the offline shell must carry it). The three lockup /
        // wordmark PNGs are NOT referenced by any app code (they are
        // regenerable brand assets from brand-src/make_logo.py), so they
        // stay served on demand but leave the precache: ~98 KB a
        // first-time 2G/3G user no longer pulls in the background.
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,webp}'],
        globIgnores: [
          '**/logo-lockup.png',
          '**/logo-lockup-dark.png',
          '**/logo-wordmark-1024.png',
          // «About Afghanistan» media (23 MB of photographs, audio and
          // film) is NEVER precached — it loads on first view and is
          // browser-cached per visitor, per the world media law.
          '**/world/**',
          // SEPARATION BUILD (2026-11-28): the standalone site's PWA
          // icons serve on demand in both deployments — precaching
          // them would grow the integrated precache for files the
          // booking app never references.
          '**/world-icon-*.png',
          // PERF-4 (2026-11-05): the two staff dashboards leave the
          // precache. They render live database data (which is never
          // cached), so an offline copy is dead weight — and every
          // first-time passenger on 2G/3G was background-downloading
          // ~52 KB of staff-only code. They still load on demand,
          // online, the moment a staff member opens them.
          '**/AdminDashboardPage-*.js',
          '**/CompanyDashboardPage-*.js',
          // A11Y (hourly run 44): the shared dialog-trap hook is
          // imported ONLY by world code (WorldLayout / WorldHelper /
          // GalleryPage), so it leaves the precache with the rest of
          // the library chunks — it rides the StaleWhileRevalidate
          // rule below instead. Without this line Rollup's shared
          // chunk joined the manifest (51 entries, probe-perf red).
          '**/useDialogTrap-*.js',
          // INTRO MARK CHUNKS (2026-12-02): the silhouette-data
          // chunk Rollup splits for the intro mark is imported
          // ONLY by the world intro's lazy chunks (WorldIntro's
          // draw-mark) — a session-once moment a booking visitor
          // may never see. It loads on demand through the intro's
          // own race and rides the runtime caching family below
          // after first use. (The 3D-geometry era's Mark3D chunk
          // exclusion stood here until the same day; that chunk
          // no longer exists — the mark is the owner's reference
          // image, excluded by name further below.)
          '**/introMark-*.js',
          // ENG FIX 1 (2026-11-26, Engineering Council): the library's
          // code leaves the precache. The stories data chunks alone are
          // ~2 MB; with the world page chunks and the FA/PS dictionaries
          // the old precache was 71 entries / 4,142,744 B — a bus-ticket
          // visitor on 2G/3G background-downloaded the whole library
          // before searching for a ticket. These chunks are imported
          // ONLY by world pages (verified: StoryPage/MusicPage et al.;
          // provinces data only by the two world province pages), so
          // the booking shell never needs them. They are not gone —
          // the runtimeCaching rule below caches each one cache-first
          // the first time a visitor actually opens the library, so
          // world revisits stay fast and offline-capable per page
          // actually visited. Hashed filenames make a cached copy
          // permanently valid; a new deploy's new hashes fetch fresh.
          '**/stories-*.js',
          '**/provinces-*.js',
          // World data shared between world pages only (the map's
          // joins + the province gap notes) — same family as above.
          '**/mapData-*.js',
          '**/province-gaps-*.js',
          '**/WorldHome-*.js',
          '**/DoorPage-*.js',
          '**/StoryPage-*.js',
          '**/ProvincePage-*.js',
          '**/ProvincesPage-*.js',
          '**/GalleryPage-*.js',
          '**/ReadingPage-*.js',
          '**/CreditsPage-*.js',
          '**/RegisterPage-*.js',
          '**/TimelinePage-*.js',
          '**/FilmsPage-*.js',
          '**/ShelfPage-*.js',
          '**/SectionsPage-*.js',
          // ISSUE-AS-HOMEPAGE (hourly research run 38, 2026-12-01):
          // the search-index chunk is the shared LAZY chunk for the
          // finder overlay and the Sections story index — it
          // statically imports the whole corpus (cards, gallery,
          // timeline, …), so precaching it would drag the library
          // into the booking first-load set. It loads on demand
          // (search open, or the index band scrolling into view) and
          // the runtimeCaching rule below caches it cache-first after
          // its first use, like every other world chunk.
          '**/searchIndex-*.js',
          '**/MapPage-*.js',
          // MAP 2D REBUILD (2026-11-27): the 3D instrument chunk is
          // DELETED with the renderer (owner order 23:08) — the flat
          // SVG map rides inside the MapPage chunk above; there is
          // no LivingMap chunk to ignore or runtime-cache anymore.
          '**/MusicPage-*.js',
          '**/GlancePage-*.js',
          '**/RecordsPage-*.js',
          '**/ThemesPage-*.js',
          // PERFORMANCE PASS (2026-11-27): the corpus leaves the
          // ENTRY chunk (see App.tsx / bits.tsx) and becomes its own
          // lazy chunks — the card index, the timeline, the gallery
          // data, the books/films/records/register/media data, the
          // generated photo facts, the world chrome (layout, finder,
          // helper) and the shared UI module that renders them.
          // Same doctrine as ENG FIX 1 above: a bus-ticket visitor
          // never background-downloads the library; each chunk joins
          // the SWR runtime family below and caches on first real
          // use. The three lucide icon chunks named here are split
          // by Rollup out of the same graph change (they rode inside
          // the old entry; their only importers are lazy chunks),
          // so they travel with the family they serve. The precache
          // stays exactly 47 entries / 45 unique — the booking shell
          // alone, family-identical to before the pass.
          '**/bits-*.js',
          '**/cards-*.js',
          '**/timeline-*.js',
          '**/gallery-*.js',
          '**/reading-*.js',
          '**/records-*.js',
          '**/films-*.js',
          '**/media-*.js',
          '**/register-*.js',
          '**/photoFacts-*.js',
          '**/photoFacts.generated-*.js',
          '**/WorldLayout-*.js',
          '**/WorldSearch-*.js',
          '**/WorldHelper-*.js',
          '**/gapLog-*.js',
          '**/arrow-left-*.js',
          '**/arrow-up-right-*.js',
          '**/sparkles-*.js',
          // RE-DRESS BUILD 2 (2026-11-27): the girih emblem chunk —
          // imported ONLY by world pages (the remaining long-tail
          // pages; the in-scope surfaces no longer render emblems,
          // §5, which is what split it out of the page chunks).
          // A world-only chunk by the doctrine above: it leaves
          // the precache and joins the runtime family below.
          '**/SectionEmblem-*.js',
          // The FA/PS dictionaries are lazy by design (loaded only
          // when a visitor switches language); precaching them made
          // every first-time visitor pay for languages they may never
          // open. Same runtime rule caches them on first real use.
          '**/i18n-fa-*.js',
          '**/i18n-ps-*.js',
          // OWNER CORRECTIONS (2026-11-28): the taxonomy chunk
          // (provinces + story taxonomy, world data) split out of
          // the bits graph when the corrections build trimmed
          // bits.tsx's imports — Rollup made it a standalone chunk
          // and the broad glob precached it (48 entries). It is
          // world data by the doctrine above: out of the precache,
          // into the runtime family below. The precache returns to
          // exactly 47 entries / 45 unique.
          '**/taxonomy-*.js',
          // INTRO MARK ASSETS (2026-12-01 → 2026-12-02): the
          // intro mark's on-demand assets stay out of the
          // precache, browser-cached on first real use — the
          // shader era's processed texture (241 KB, retired
          // 2026-12-02 but still shipped in public/) and, from
          // the reference-image wave, the owner's own mark render
          // (world-mark-reference.webp, 202 KB lossless) that the
          // intro preloads when it plays. Same doctrine as the
          // families above.
          '**/world-mark-processed.png',
          '**/world-mark-reference.webp',
          '**/world-pool.webp',
          // LOGO-AS-OBJECT (2026-12-01): the dilated silhouette
          // mask is a FALLBACK asset (applied only if a proof
          // frame ever shows a rectangle — council ruling); it
          // still never belongs in the precache.
          '**/world-mark-mask.png',
        ],
        runtimeCaching: [
          {
            // SECTIONS FIX (2026-11-27, Part A — council find #1/#4):
            // the LIBRARY chunks — exactly the families globIgnores
            // keeps out of the precache above — move from CacheFirst
            // to StaleWhileRevalidate in the SAME cache: a visited
            // world page still renders offline from cache, and in the
            // background every revisit revalidates, so library text
            // is never more than one visit stale. (Diagnosis recorded
            // in the build report: the sections/card MODEL rides in
            // the precached entry chunk and is healed by the update
            // flow, not by this rule; this rule serves the chunks
            // that DO ride at runtime — dictionaries, story bodies,
            // world page chunks.) Scoped to the library families
            // only: booking assets fall through to the CacheFirst
            // rule below, byte-identical in behaviour.
            urlPattern: ({ sameOrigin, url }) =>
              sameOrigin &&
              /^\/assets\/(?:stories-|provinces-|mapData-|province-gaps-|taxonomy-|i18n-(?:fa|ps)-|WorldHome-|DoorPage-|StoryPage-|ProvincePage-|ProvincesPage-|GalleryPage-|ReadingPage-|CreditsPage-|RegisterPage-|TimelinePage-|FilmsPage-|ShelfPage-|SectionsPage-|MapPage-|MusicPage-|GlancePage-|RecordsPage-|ThemesPage-|SectionEmblem-|bits-|cards-|timeline-|gallery-|reading-|records-|films-|media-|register-|photoFacts-|photoFacts\.generated-|WorldLayout-|WorldSearch-|WorldHelper-|useDialogTrap-).*\.(?:js|css)$/.test(url.pathname),
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'raah-lazy-assets',
              expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            // ENG FIX 1 companion rule: any same-origin build asset
            // that is not precached (the library chunks and language
            // dictionaries above) is cached cache-first on first use.
            // Supabase traffic never matches (different origin, and no
            // rule may ever cache it — auth, seats, holds and prices
            // must always be live). /world/ media is not under
            // /assets/ and stays browser-cached per the media law.
            urlPattern: ({ sameOrigin, url }) =>
              sameOrigin && url.pathname.startsWith('/assets/') && /\.(?:js|css)$/.test(url.pathname),
            handler: 'CacheFirst',
            options: {
              cacheName: 'raah-lazy-assets',
              expiration: { maxEntries: 120, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  // SEPARATION BUILD: the standalone build's entry is the prepared
  // world.html (scripts/build-standalone.mjs writes it, builds, and
  // removes it); the integrated build keeps the default index.html.
  ...(STANDALONE
    ? { build: { rollupOptions: { input: fileURLToPath(new URL('./world.html', import.meta.url)) } } }
    : {}),
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
