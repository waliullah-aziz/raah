// Viewport gate for city-scene loops — elite audit F3 (Session 2, 2026-11-06).
//
// The problem: the Cities page renders 42 CityScene plates, each with
// ~3-4 infinite CSS loops (twinkle, beacons, glint, flocks, drift,
// sway, road traveller) — 151 infinite animations registered and RUNNING
// even when their card is ten screens below the fold. The compositor
// pays bookkeeping + battery for motion nobody can see.
//
// The shape (researched 2026-11-06, github-research-log.md):
//  - thepKz/minthep-portfolio `js/core.js` initAnimGate: ONE shared
//    IntersectionObserver for every gated element, threshold 0, plus a
//    `visibilitychange` listener; the two gates stack into one
//    animationPlayState write. RAAH adapts it to its own class-based
//    pause switches: the observer toggles `.scene-off` on the scene
//    root and CSS does the pausing (`.anim-scene.scene-off *`), the
//    same pattern as the existing `.is-scrolling` switch — no inline
//    style writes, no per-element observers.
//  - AstralSightStudios/AstroBox-NG: list components must share ONE
//    observer instance (42 scenes, 1 observer — never 42).
//  - wlsdks/ontology-atlas + mathomhouse: the two gates are independent
//    and stack; rest is free.
//  - MartinSA04 measured the same fix at 70.2 -> 0.5 ms/s off-screen.
//
// Rules:
//  - rootMargin '100% 0px' = play within ±1 viewport of visibility,
//    rest outside it (roadmap spec). Threshold 0: a ratio threshold is
//    a fraction of the target's own area and a tall target can never
//    reach it (minthep's 0.15 trap).
//  - Default state is RUNNING: `.scene-off` is only ever added by this
//    module, after IntersectionObserver exists. No IO support, or
//    prefers-reduced-motion (CSS already rests the loops there) -> the
//    module does nothing and scenes behave exactly as today (fail-open).
//  - Only CityScene roots are observed (roadmap scope). StepScenes and
//    GuardsLamp are single-screen elements, not loop farms.
const ROOT_MARGIN = '100% 0px 100% 0px';

const observed = new Set<Element>();
const visible = new Set<Element>();
let observer: IntersectionObserver | null = null;
let listening = false;

function paint() {
  const awake = document.visibilityState !== 'hidden';
  for (const el of observed) {
    el.classList.toggle('scene-off', !awake || !visible.has(el));
  }
}

function ensureObserver(): IntersectionObserver | null {
  if (observer) return observer;
  if (typeof IntersectionObserver !== 'function') return null;
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return null;
  }
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      paint();
    },
    { threshold: 0, rootMargin: ROOT_MARGIN },
  );
  if (!listening) {
    listening = true;
    document.addEventListener('visibilitychange', paint, { passive: true });
  }
  return observer;
}

/** Start gating one scene root. Safe to call for any element; no-ops
    when the gate cannot run (see module rules). */
export function observeScene(el: Element): void {
  const io = ensureObserver();
  if (!io) return;
  observed.add(el);
  // Start rested: the observer's first callback corrects visible scenes
  // before the next frame, so below-fold scenes never run a frame.
  el.classList.add('scene-off');
  io.observe(el);
}

/** Stop gating one scene root (unmount). Restores the running state. */
export function unobserveScene(el: Element): void {
  observed.delete(el);
  visible.delete(el);
  el.classList.remove('scene-off');
  if (observer) observer.unobserve(el);
}
