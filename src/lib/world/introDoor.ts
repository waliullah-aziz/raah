/**
 * THE DOOR (owner's screen recording, 2026-12-01 17:15 Kabul):
 * his real flow is the booking home → the «Explore About
 * Afghanistan» card → the world home — and he saw NO intro and NO
 * liquid mark. Two things must cross that door with him, and
 * before this module nothing did:
 *
 * 1. THE ENTRY INSTANT. The world intro's stand-down rule measures
 *    from the document's birth (performance.now()) — right for a
 *    fresh load of the world home, wrong for a door tap minutes
 *    into a booking session: the tap IS the world home's frame
 *    one. markIntroDoor() stamps the tap; WorldIntro's stand-down
 *    measures from the stamp for door entries (a 4s window — the
 *    world shell itself needs time to arrive on a slow link, and
 *    the visitor is looking at the booking page or the skeleton
 *    meanwhile, never at world content already being read).
 *    WorldLayout peeks at the stamp to arm the hero choreography;
 *    WorldIntro consumes it when it decides. One stamp, one entry.
 *
 * 2. THE WARM ASSET. The intro's chrome mark used to start
 *    racing only when the world shell loaded — on a ~270 KB/s
 *    Afghan 4G link the veil lifted long before the mark could
 *    land. prefetchMarkAssets() warms it into the HTTP cache
 *    from the booking home: skipped once the session's intro is
 *    spent, and called at idle by the page that carries the
 *    door. PREFETCH ONLY — no booking behaviour changes: no
 *    visual, no logic, nothing but cache. (In the shader era the
 *    asset was a chunk + 241 KB texture and the warm-up was
 *    WebGL2-gated; since 2026-12-02 the mark is the owner's
 *    reference image and needs no gate.)
 */

/* WorldIntro's session-once flag — the same literal the intro
   guards (its probes read it there); read here only to skip a
   pointless warm-up once the session's one intro is spent. */
const SEEN_KEY = 'aa-intro-seen';

let doorAt: number | null = null;
let prefetched = false;

/** Stamp a booking→world door tap (performance.now() clock). */
export function markIntroDoor(): void {
  try {
    doorAt = performance.now();
  } catch { /* no clock, no stamp — the intro falls back to its document rules */ }
}

/** Read the stamp without spending it (WorldLayout's arming). */
export function peekIntroDoor(): number | null {
  return doorAt;
}

/** Read the stamp and spend it (WorldIntro's stand-down decides). */
export function consumeIntroDoor(): number | null {
  const v = doorAt;
  doorAt = null;
  return v;
}

/** Warm the intro mark's image into the HTTP cache (the shader
 *  era warmed its chunk + processed texture here, the 3D era its
 *  chunk; since 2026-12-02 the mark is the owner's reference
 *  image itself — WorldIntro.tsx — and an image is all there is
 *  to warm). */
export function prefetchMarkAssets(): void {
  if (prefetched) return;
  prefetched = true;
  try {
    if (typeof window === 'undefined') return;
    if (window.sessionStorage.getItem(SEEN_KEY)) return;
    const img = new Image();
    img.src = '/world-mark-reference.webp';
    const pool = new Image();
    pool.src = '/world-pool.webp';
  } catch { /* a prefetch is a courtesy — never an error on the booking side */ }
}
