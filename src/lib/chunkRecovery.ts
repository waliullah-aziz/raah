/**
 * STALE-SHELL RECOVERY (hourly deep research, run 15, 2026-11-30).
 *
 * The failure it heals — observed live 2026-11-30, proved by probe-stale-shell:
 * after a deploy, a tab still running the OLD shell navigates to a lazy route
 * (e.g. About) and requests an OLD-hashed chunk. The file is gone — Cloudflare
 * Pages serves only the current deployment, and Workbox cleanupOutdatedCaches()
 * deletes the old precache when the new worker activates (e.g. via another
 * tab's banner tap) — so the chunk 404s, React.lazy throws, and with no error
 * boundary the whole root unmounts: a blank black page with no recovery UI.
 *
 * The heal is the one Vite documents for exactly this case (vite.dev/guide/build,
 * "Load Error Handling"): Vite emits `vite:preloadError` when a dynamic import
 * fails. The listener reloads the page ONCE per 60-second window (sessionStorage
 * stamp, so a genuinely missing chunk can never loop the browser) — the reload
 * fetches the fresh shell, whose chunk manifest is current. If the fresh shell
 * fails too, the listener stays quiet and ChunkErrorBoundary shows the manual
 * Refresh instead.
 *
 * Mid-booking safety: the reload fires only when a chunk has ALREADY failed —
 * the page being navigated to never rendered, so no in-progress form state on
 * it exists to lose. The hold itself lives server-side (seat_holds), and the
 * banner's own SKIP_WAITING flow is untouched (this listener never touches the
 * worker). Installed from main.tsx + main-world.tsx, before any lazy chunk
 * can load.
 */

const STAMP_KEY = 'raah-chunk-reload';
const RELOAD_WINDOW_MS = 60_000;

export function installChunkRecovery(): void {
  if (typeof window === 'undefined') return;
  window.addEventListener('vite:preloadError', () => {
    try {
      const last = Number(sessionStorage.getItem(STAMP_KEY) || 0);
      if (Date.now() - last < RELOAD_WINDOW_MS) return;
      sessionStorage.setItem(STAMP_KEY, String(Date.now()));
    } catch {
      // sessionStorage unavailable (private mode, storage full): without the
      // stamp we cannot prove we have not looped, so do NOT reload — the
      // error propagates to ChunkErrorBoundary, which offers a manual Refresh.
      return;
    }
    window.location.reload();
  });
}
