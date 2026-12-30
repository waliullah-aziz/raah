// «About Afghanistan» — world configuration (architecture §6.4).
// One codebase, two deployments, chosen at build time by
// VITE_WORLD_MODE (SEPARATION BUILD, 2026-11-28):
//   integrated — the world lives inside RAAH under /about-afghanistan
//                on raah.dpdns.org (the original deployment);
//   standalone — the world IS the site: it lives at the root of its
//                own origin, afghanistan.qd.je, with no booking
//                routes and no RAAH chrome (scripts/build-standalone.mjs).
// Components never hard-code a prefix or an origin — they read them
// here (the router included).
const MODE = (import.meta.env.VITE_WORLD_MODE as string | undefined) ?? 'integrated';
const STANDALONE = MODE === 'standalone';

export const WORLD = {
  mode: MODE,
  standalone: STANDALONE,
  basePath: STANDALONE ? '' : '/about-afghanistan',
  canonicalOrigin: STANDALONE ? 'https://afghanistan.qd.je' : 'https://raah.dpdns.org',
  raahOrigin: 'https://raah.dpdns.org',
  /**
   * The AI helper endpoint (POST /ask) — the ONLY place the helper's
   * address lives. The endpoint holds the Gemini key as a secret;
   * the key never ships to the browser. Both deployments serve it
   * same-origin from their own _worker.js (the Pages advanced-mode
   * adapter over worker/helper-core.js): integrated production
   * reaches it at the absolute canonical URL below; the standalone
   * build posts to its own origin's /ask.
   */
  helperEndpoint: STANDALONE ? '/ask' : 'https://raah.dpdns.org/ask',
} as const;

/** Absolute path of a world page, e.g. worldPath('/places/minaret-of-jam'). */
export function worldPath(path: string): string {
  return `${WORLD.basePath}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Public URL of a world media file, e.g. worldMedia('gallery/jam-wide-card.webp'). */
export function worldMedia(path: string): string {
  return `/world/${path}`;
}
