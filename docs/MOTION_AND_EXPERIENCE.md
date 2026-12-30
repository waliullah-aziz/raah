# Motion & Experience Charter — RAAH

The standing spec of RAAH's dedicated Motion & Experience designer-engineer.
Design System v1 §6 set the physics; Design v2 §9 set the choreography; this
charter owns **how the whole app moves and feels**, permanently. The daily
build sessions apply this lens to every change. If a motion decision is not
covered here, the answer is: calmer, shorter, and on-token.

## 1. The role

One specialist owns motion quality and smoothness across the whole product —
not as decoration, but as the feeling of competence. A booking app used on
buses, on cheap phones, on slow Afghan networks either feels instant and calm
or it feels broken. Motion is where that feeling is decided.

Mandate: audit → unify → polish. Never redesign identity (see DESIGN_SYSTEM.md)
— refine how the existing identity moves.

## 2. Principles

1. **One timing language.** Every duration and easing in the product comes
   from the motion tokens (§3). A gesture must feel identical wherever it
   happens. Two easings for the same gesture is a bug.
2. **Motion explains, never decorates.** Movement answers "where did that
   come from / where did it go". If it doesn't teach, it doesn't move.
3. **Calm at payment.** The closer to money, the quieter the motion. At
   checkout: clarity only, gentle cascades, no playfulness.
4. **Instant is a feature.** Switches (theme, language, tabs, toggles) apply
   immediately. Crossfade ≤ 300ms or nothing. Never re-choreograph a page
   because a setting changed.
5. **The phone is the product.** Low-end Android on 3G is the reference
   device. If it can't hold 60fps there, it doesn't ship.
6. **Content can never be trapped invisible.** Any hidden-then-shown pattern
   needs a timed fallback reveal. (The Reveal safety law, §7.)
7. **RTL is a first-class direction.** Motion mirrors: draw origins, gradient
   directions, and directional icons follow the reading direction.

## 3. The token system (single source of truth)

Defined once in `src/index.css` `:root`, exposed to TSX through
`tailwind.config.js` (`transitionDuration` / `transitionTimingFunction`
extensions read the same vars). **Change a value in one place; the whole
app's feel moves together.**

| Token | Value | Owns |
|---|---|---|
| `--ease-standard` | cubic-bezier(0.25, 0.1, 0.25, 1) | Default curve: hovers, fades, page entry, presses |
| `--ease-spring` | cubic-bezier(0.32, 0.72, 0.35, 1) | Sheets, expansions, modals, bottom bar |
| `--ease-out` | cubic-bezier(0.22, 0.61, 0.36, 1) | Entrances that travel: reveals, lifts, pops |
| `--dur-press` | 100ms | Pointer-down feedback |
| `--dur-fast` | 150ms | Tiny swaps |
| `--dur-hover` | 200ms | Hover states, buttons, inputs, popovers |
| `--dur-base` | 300ms | Page entry, standard transitions, modals |
| `--dur-complex` | 500ms | Route-line draw, data-bar fills |
| `--dur-hero` | 600ms | Hero entrance only |
| `--dur-reveal` | 700ms | Scroll-reveal travel |
| `--dur-lift` | 350ms | Card hover lift |
| `--dur-seat` | 120ms | Seat select pop |
| `--dur-shimmer` | 2s | Skeleton sweep |
| `--dur-pulse` | 2s | Ambient glow pulse |
| `--stagger-grid` | 60ms | Per-item step, card grids |
| `--stagger-list` | 40ms | Per-item step, dense lists |
| `--stagger-max` | 6 | Never stagger past this many items |

TSX spellings: `duration-press/fast/hover/base/complex/hero`,
`ease-standard/spring/out`. In CSS: `var(--dur-*)`, `var(--ease-*)`.
Stagger pattern (the only allowed form):

```tsx
style={{ animationDelay: `calc(var(--stagger-grid) * ${Math.min(idx, 6)})` }}
```

Raw millisecond literals in new code are defects. (Pre-token literals that
equal a token value are tolerated in untouched code; convert on contact.)

## 4. The utility vocabulary (index.css)

| Class | Motion | Use for |
|---|---|---|
| `.animate-page` | fadeRise, base/standard | The App shell page transition, keyed per route |
| `.animate-fade-in` | fadeRise, base/standard | Default entrance: cards, banners, sections (alias of fadeRise — there is ONE fade+rise keyframe) |
| `.animate-crossfade` | fadeOnly, base/standard | In-place swaps: rotating labels, icon swaps, accordion answers, list rows appearing |
| `.animate-slide-up` | slideUp 30px, hero/standard | Hero entrance, the ticket card — nowhere else |
| `.animate-scale-in` | scaleIn .92→1, base/spring | CENTERED surfaces only: modals, auth card, success marks |
| `.animate-pop` | popIn .96→1, hover/out, origin top-right | ANCHORED surfaces: dropdowns, popovers — grows from the anchor corner |
| `.animate-bar-in` | barIn translateY(100%)→0, base/spring | The mobile bottom bar (re)appearing |
| `.reveal` / `.is-in` | +18px rise, reveal/out | Scroll-reveal via the `Reveal` component only |
| `.card-lift` | −4px lift + shadow, lift/out | The single hover-depth language for content cards |
| `.seat-pop` | scale 1→1.12→1, seat/standard | Seat selection confirmation |
| `.route-line-draw` | scaleX draw, complex/standard | RouteLine track; origin flips under `[dir="rtl"]` |
| `.route-traveler` | translateX glide, route cycle | Hero RouteLine light; mirrors under `[dir="rtl"]` |
| `.route-dest-ring` / `.route-origin-halo` | scale + fade, route cycle | Arrival / departure beats on the hero RouteLine dots |
| `.ambient-glow-a/b` | opacity breath, 9s/13s alternate | Site-wide living background (App shell) |
| `.shimmer` | gradient sweep, shimmer/linear | Skeleton blocks |
| `.delay-*` | animation-delay 0–500ms | Fixed entrance choreography (hero), NOT list stagger |

Press language: filled buttons `active:scale-[0.98]`, secondary/ghost/seats
`active:scale-95`–`[0.97]`. One filled button per screen (Design v1 §7) —
its press is the loudest micro-motion allowed.

## 5. Per-component rules

- **Page transitions.** One fade-rise (`--dur-base`) keyed by route, in the
  App shell. The router scrolls to top instantly (`behavior: 'auto'`) BEFORE
  the new page paints — never animate scroll on navigation.
- **Hero RouteLine.** The track draws once (`--dur-complex`); rotating city
  pairs swap with `.animate-crossfade` (a rise would read as a hop). The
  gradient mirrors in RTL (`rtl:bg-gradient-to-l`): lapis at origin, amber
  at destination, in both directions. Rotation interval 3.5s — do not shorten.
  On top of the draw, the **Route Journey** keeps the hero line alive: a
  halo breathes off the origin dot, a light (`.route-traveler`) glides the
  track, and a ring (`.route-dest-ring`) receives it at the destination —
  one shared `--dur-route` cycle, transform + opacity only, traveler
  mirrors under `[dir="rtl"]`. Hero only: cards, tickets and empty states
  keep the still line.
- **Ambient breath (App shell).** Two radial glows fixed behind the whole
  app (`.ambient-glow-a/b`) breathe on mismatched 9s/13s opacity cycles —
  felt, never noticed. Opacity only; alphas stay at whisper level
  (`--ambient-a/b`); off under reduced motion. Do not add blur filters,
  moving gradients, or further ambient layers.
- **Dropdowns & popovers** (language menu, passengers): `.animate-pop`,
  never `.animate-scale-in`. No exit animation — menus close instantly.
- **Mobile menu** (header): `.animate-fade-in` on open, instant close.
- **Modals** (dashboard dialogs): `.animate-scale-in`, centered origin.
- **Accordions** (FAQ): chevron rotates on `duration-base ease-standard`;
  the answer mounts with `.animate-crossfade` (no height animation — height
  is a layout property, §6). Instant close is correct.
- **Seat map.** Select = `.seat-pop` + fill. Hover/press from the base
  interactive rule. Summary rows enter with `.animate-crossfade`. Frequent
  repeated taps get micro feedback only — nothing accumulates.
- **Checkout.** Cards cascade in reading order, one `--stagger-grid` step
  each (summary → step 1 → baggage → step 2 → total). Submit buttons show
  an in-button spinner while working (Design v1 §6) — never a bare text swap.
  The hold countdown: digits only, tabular numbers, NO animation on the
  digits themselves; the banner enters with `.animate-fade-in` once.
- **Loading.** After first paint, skeletons beat spinners (Design v1 §6):
  `.shimmer` blocks shaped like the real layout so content lands without a
  jump (reference: Search and Seats skeletons). `LoadingSpinner` remains
  only for the Suspense fallback and brief overlays.
- **Bottom nav.** `.animate-bar-in` on (re)appearance; active state is a
  color change (`duration-hover`) + the amber dot fading (`duration-base`).
  Items take the micro-press (`active:scale-95`, same transition). It never
  animates on route changes where it stays mounted.
- **Header scroll shadow.** At rest the header is a flat hairline; past
  ~8px of scroll it gains the floating shadow tier. The shadow lives on a
  dedicated layer inside the header and only its **opacity** transitions
  (`duration-base`) — the §11.3 pattern. The scroll listener is passive,
  rAF-throttled, and flips one boolean; it never animates anything itself.
- **Search panel focus.** The hero search card's hairline warms to lapis
  on `focus-within` (border-color only, `duration-base`) — focus feedback
  without a shadow animation (§6.1).
- **Theme switch.** Body, `.card`, `.glass` crossfade on
  `--dur-base`/standard — the whole screen changes light together. The
  toggle icon swaps with `.animate-crossfade`. Nothing else may animate.
- **Language switch.** Instant text + direction swap. No page re-entry, no
  fades — the user changed a setting, not a place. All directional motion
  (route draw, gradients, `rtl-flip` icons) follows the new direction.
- **Tracking page (known exception).** The journey marker and progress bar
  glide on a 3s linear `transition-all` over `left/top/width`. It is a
  slow functional simulation, exempt from the token scale; do not imitate
  this pattern elsewhere (transform-only rule, §6). Revisit if it is ever
  rebuilt: drive it with transform instead.
- **Filter chips & dense controls.** Micro feedback only (color, ≤200ms).
  Design v1 §8: no animation beyond micro feedback on frequent actions.

## 6. Performance laws

1. Animate **transform and opacity only**. Never width/height/top/left/
   margin in a transition or keyframe (the Tracking exception is grandfathered,
   not precedent). Box-shadow is permitted only where it already exists
   (card-lift, pulse-glow) — it repaints; do not add new shadow animations.
2. No `blur()` filter animations, no background-position animations except
   the shimmer sweep, no animating gradients.
3. Static glow: the ambient + hero glows are background-image. They NEVER
   move. Zero repaint cost is the point. Since the Butter Pass (§11) the
   ambient glow lives on a fixed, composited pseudo-element layer — the
   one sanctioned exception to "never move" is the hero band's 12px
   scroll-locked drift (§11), which is compositor-driven transform, not
   a repaint.
4. Stagger is capped (`--stagger-max: 6`). A 40-row list must not become a
   2-second waterfall.
5. Infinite animations are rationed: boot ring (pre-app), spinner,
   shimmer, one live-dot pulse, pulse-glow. Nothing else loops.
6. Every animation must survive a mid-range phone at 60fps; when in doubt,
   shorten it before you ship it.

## 7. Accessibility laws

1. `prefers-reduced-motion` disables ALL non-essential motion: the global
   base-layer rule, the per-class opt-out list in index.css, the Reveal
   force-visible rule, and the boot-splash guard in index.html. Any new
   animation utility MUST be added to the reduced-motion opt-out list in
   the same change — no exceptions.
2. **Never trapped invisible:** every opacity-0 start needs a timed
   fallback (Reveal's 1.2s safety timeout is the model). If a new pattern
   hides content, it ships with its fallback or it doesn't ship.
3. Motion never carries meaning alone: a state change shown by movement
   must also be visible at rest (color, text, or icon).
4. Focus states are instant. Never animate `:focus-visible`.

## 8. RTL laws

1. Draw/slide origins follow reading direction (`.route-line-draw` flips
   via `[dir="rtl"]`; new directional animations must ship their flip).
2. Gradients that tell the route story mirror (`rtl:bg-gradient-to-l`).
3. Directional icons use the `rtl-flip` utility or `rtl:rotate-180`.
4. Vertical motion (rises, lifts, bar-in) is direction-neutral — safe as-is.
5. Popover origins are physical (menus anchor with `right-0` in both
   directions), so `.animate-pop`'s top-right origin is correct in RTL too.

## 9. Pre-flight checklist (run on EVERY build)

- [ ] No new raw `ms`/`s` durations or `cubic-bezier(...)` literals in CSS or TSX — tokens only.
- [ ] No new keyframes duplicating an existing motion (check §4 first).
- [ ] Transform/opacity only in new animations; no layout-property animation.
- [ ] Stagger uses the calc pattern and is capped at `--stagger-max`.
- [ ] Dropdowns use `.animate-pop`; modals use `.animate-scale-in`; in-place swaps use `.animate-crossfade`.
- [ ] New animation utilities added to the reduced-motion opt-out list.
- [ ] Any opacity-0 start has a timed fallback reveal.
- [ ] RTL: directional motion mirrors; route-story gradients flip.
- [ ] Loading states added or changed use skeletons, not new spinners.
- [ ] Submit buttons show an in-button spinner while working.
- [ ] Theme/language switches gained no new animation.
- [ ] No `background-attachment: fixed` anywhere; no live `backdrop-filter` on a fixed/sticky element at mobile widths (§11).
- [ ] Any scroll-driven enhancement keeps a fully-visible base state and a working non-SDA fallback (§11).
- [ ] Below-fold sections on long pages carry `content-visibility` (never the hero, never above the fold).
- [ ] `npm run build` + `npm run typecheck` green; bundle deltas noted.

## 10. Record of the founding unification (2026-11-01)

State before: five easings in play (token-less CSS curves, Tailwind's
default (0.4, 0, 0.2, 1), bare `ease`, `ease-in-out`, `linear`); durations
scattered 120–700ms off-scale; `fadeIn` duplicating `fadeRise`
byte-for-byte; an un-layered global transition rule silently overriding
layered component/utility transitions on buttons/links/inputs; folk-number
staggers (15–100ms), mostly uncapped; `.shimmer` defined but unused while
Search/Seats showed full-page spinners; popovers scaling from center over
400ms; the RouteLine gradient running backwards in RTL; checkout steps
fading in one flat block; submit buttons without spinners; theme switches
fading only the body; the boot spinner ignoring reduced motion.

Shipped in the founding run: the token system (§3) in `:root` +
tailwind.config; every CSS animation utility refactored onto tokens;
`fadeIn` merged into `fadeRise`; the global interactive rule moved into
`@layer base` on tokens; `.animate-pop`, `.animate-crossfade`,
`.animate-bar-in` added; `.reveal` unified to one easing; Search + Seats
skeletons; checkout cascade; in-button spinners (checkout, seats); seat
summary crossfades; RouteLine RTL gradient mirror + crossfading labels;
theme crossfade extended to cards/glass + icon crossfade; bottom-bar
entrance; CityGuide cards moved to `.card-lift`; all list/grid staggers
in the app converted to the capped calc pattern; boot-splash
reduced-motion guard.

## 11. The Butter Pass (2026-11-01) — jank laws

Owner's verdict on the live site: "a bit laggy." His target: an
experience, a feeling — scrolling like moving through a video; clean,
never a mess; satisfying. A deep-research pass (2026-11-01) ranked the
causes and the fixes; this section is the durable law it produced. The
core insight: **butter is mostly subtraction** — nothing expensive
repaints while scrolling — **plus motion locked 1:1 to scroll
position**, which is what reads as "through a video."

### The jank laws

1. **`background-attachment: fixed` is BANNED.** It forces a
   whole-viewport repaint on every scroll frame (Chrome's own paint
   profiling shows the signature). A fixed backdrop is built as a
   `position: fixed` pseudo-element layer instead — composited once,
   never repainted. (Ambient glow: `#root > div::before`,
   `transform: translateZ(0)`, `z-index: -1` inside the shell's
   stacking context.)
2. **No live `backdrop-filter` on viewport-attached elements on
   phones.** A fixed/sticky element's backdrop changes every frame, so
   its blur is re-rasterised every frame — the first thing a weak GPU
   drops. Below 768px, `.glass` and `.glass-panel` go near-opaque
   solid (`--bg-secondary`), no filter. Desktop keeps glass on the
   header and the hero search panel only. Small in-flow chips
   (`backdrop-blur-sm` over photos/cards) are exempt: tiny, static,
   painted once. New rule for builders: before adding a blur, ask
   "does it move with the viewport?" — if yes, it needs the mobile
   solid treatment in the same change.
3. **Shadows on scroll-heavy surfaces stay small.** One soft shadow
   per card, visible falloff ≲16px (a big blur pulled in by negative
   spread counts by its falloff, not its blur number), plus zero-blur
   rings which paint like borders. `.card-lift`'s hover shadow keeps
   the tokenized `box-shadow` transition — accepted deliberately: it
   is hover-only (a pointer event, not a scroll event), and touch
   devices never run it. If a shadow ever needs to animate *during*
   scroll, it moves to an opacity-faded `::before` or it doesn't move.
4. **Off-screen work is skipped, not done cheaper.**
   `content-visibility: auto` (`.cv-section`, `.cv-grid`, always with
   a `contain-intrinsic-size: auto …` estimate) on below-fold home
   sections and long index grids. NEVER on the hero or anything above
   the fold.
5. **No blanket `will-change`, no `translateZ(0)` hacks** beyond the
   one sanctioned glow layer. Layer explosion on a memory-poor phone
   is itself jank.

### The SDA pattern (scroll-driven animations)

CSS `animation-timeline` is the house technique for scroll-linked
motion — compositor-driven, 0 KB, immune to main-thread stalls.
Sanctioned uses:

- **Hero drift** (`.sda-drift` on the hero glow band): 12px of
  translateY across the first ~720px of scroll. Caps: ≤12px travel
  for content and glow bands, no rotation, no zoom, transform only.
- **Reveal variant** (`.reveal-sda`): the `Reveal` component swaps to
  it when `CSS.supports('animation-timeline: view()')` and the user
  allows motion; entrances (`view()` timeline, `entry 0% → 45%`) are
  then scrubbed by scroll position itself.
- **Sky parallax** (`.ambient-glow`, owner order 2026-11-02): the
  fixed glow layer migrates −56px across the full page scroll —
  background depth while going down.
- **Girih parallax** (`.sda-drift-pattern`, owner order 2026-11-02):
  the hero pattern floor lags the scroll by 36px across the hero's
  exit; its wrapper is oversized (`-inset-10`) so the travel never
  exposes an edge. Background light/texture may travel further than
  the content cap — the cap binds content, not the sky.

**Binding rule (probe-caught, 2026-11-02):** scroll timelines bind
with `scroll(root)`, never bare `scroll()`. Bare `scroll()` binds the
NEAREST ancestor scroller — the hero section's `overflow-hidden`
makes it a never-scrolling scroller, which left `.sda-drift` frozen
at its first frame from the Butter Pass until a computed-transform
probe caught it. Any new SDA use must be probe-verified at two
scroll depths before it counts as shipped.

**Fallback law (non-negotiable):** SDA is progressive enhancement
only, always behind `@supports` and
`@media (prefers-reduced-motion: no-preference)`. The base state of
every SDA class is FULLY VISIBLE — hiding lives inside the keyframes,
never in a base rule waiting for a timeline. Where SDA is absent, the
IntersectionObserver `Reveal` (with its 1.2s safety reveal) is the
fallback, and content is never worse than calm and static.

### Considered and deferred: Lenis / GSAP

- **Lenis — deferred.** It smooths *wheel* input; by its own default
  (`syncTouch: false`) it does nothing for touch scrolling, and our
  audience is touch-first on Android. It would add ~4–6 KB and a rAF
  loop to change nothing for the people who actually use RAAH. Revisit
  only if desktop wheel feel becomes a stated priority, and then
  desktop-gated, `syncTouch: false`, reduced-motion defaults intact.
- **GSAP ScrollTrigger — deferred.** ~34–45 KB buys pinning/scrubbed
  scenes; no such scene is designed, and pinning fights the
  task-driven user (NN/g scrolljacking findings). Reveals and drift
  are already covered at 0 KB by SDA + IO. Revisit only alongside a
  specific designed scene, lazy-loaded per route, `useGSAP` cleanup.

### Measurement honesty

Bundle deltas and grep audits are reported every pass; **FPS is not
claimed from a build**. Smoothness is confirmed only by a real-device
pass (mid-range Android, paint flashing + FPS meter while scrolling)
or the owner's phone. Until then, every claim is "the known jank
sources are removed," never an invented frame rate.

## 12. Record of the Elevation Pass (2026-11-02)

Owner's brief: "$10,000 project level" design, animation, smoothness —
executed as refinement of the existing identity, never a redesign.

Shipped: the **Route Journey** on the hero line (traveler + origin halo +
destination ring, §5) and the **Ambient Breath** behind the app (§5),
ordered by the owner the same morning; **Sora display voice** extended
from the wordmark to the hero headline, `PageHero`/section titles, home
section headings, and the checkout/bookings/ticket titles (Design §9);
hero cascade retimed (search card `delay-300 → 400`, so the eye lands
badge → headline → line → search); **scroll-aware header shadow**
(opacity-faded layer, §5); **route hairline** signing the footer and
threading How-It-Works (§5, Design §9); search panel `focus-within`
lapis hairline; bottom-nav micro-press + dot converted to `duration-base`;
`theme-color` meta synced to the in-app theme. Pre-flight (§9) run:
tokens only, transform/opacity only in new motion, both new looping
patterns already in the reduced-motion opt-out (added the same change
they shipped in), no opacity-0 traps, RTL-safe (the hairline and the
traveler both mirror or are direction-neutral).

**Expansion II (same day, owner's "100x" order — more of everything,
delivered inside the same laws):** the ambient glows gained a slow
**drift** (transform-only, 26s/34s, on the composited layer — §5's
"never move" is amended by owner order to "breathes AND wanders, still
never repaints"); **liquid glass** deepened (static sheen gradient +
bright top edge on `.glass`/`.glass-panel` — paint once, the mobile
blur discipline untouched); a **scroll-progress** route-gradient bar at
the header's top edge (JS rAF → transform); a **route marquee** under
the stats bar (46s linear crawl, set duplicated, RTL-mirrored, hover
pauses, reduced-motion off); **quick-route chips** in the hero (one tap
to a real search); **CountUp** stats (IO-triggered, 900ms ease-out,
reduced-motion lands on the number); a **back-to-top** glass orb;
**card sheen** sweeps on the home grids (transform-only ::after); and
the home grids converted from section-level reveals to **per-card
Reveal cascades** (capped stagger). Every new loop is in the
reduced-motion opt-out; every new scroll effect is transform/opacity.

**Living Background + 60fps verification (owner orders, 2026-11-02
~10:27–10:45).** The owner asked for real movement in "the black wall
behind the text" — gradient, glow, dust, particles — visible while
scrolling, and separately ordered everything verified at 60fps.
Shipped:
- **Aurora wash** (`.aurora`): an oversized three-lobe gradient sky
  panning on a 46s alternate cycle — gradient baked into the layer,
  transform only. Opacity token `--aurora-op` per theme.
- **Dust fields** (`.dust-a/.dust-b` wrappers + `.dust-*-field`):
  70 fine + 26 larger motes. Each field is ONE dot element whose
  box-shadow list paints the whole field once into a single
  composited layer. Wrappers take SDA scroll parallax at different
  rates (−40px vs −102px across the page — layers separate as you
  scroll); fields take slow time drifts (55s/38s). Color token
  `--dust` per theme. **Rule: particles are CSS layers, never JS or
  canvas** — a particle system on the main thread is how "alive"
  backgrounds go to die on budget phones.
- **60fps hygiene fixes:** the skeleton shimmer was rewritten from
  background-position (repaint per frame) to a translating sheen
  layer (transform); the dead `.animate-pulse-glow` (box-shadow
  animation, unused) was deleted. Remaining audit surface: all
  keyframes transform/opacity only; mobile glass already goes
  solid ≤767px; the only scroll listeners are the two rAF transform
  writers (progress bar, header shadow).
- **Measured (headless rig, software rendering — a floor, not the
  phone):** full-page scroll glide 59.8–59.9 avg fps, p95 frame
  16.8ms, ≥99.6% of frames inside the 60fps budget; idle with all
  ambient motion 60.0; CPU throttled 4× (budget-phone simulation)
  58.8. A/B bisect (sky extras off vs on): 60.0 vs 59.9 — the entire
  living background costs ~0.1fps. Gate shots 76/77/78 (dark hero,
  dark mid-page, light hero) + living-background-scroll.gif; dust
  probes at scroll 1500: sky −15.7 / dustA −5.2 / dustB −18.6 —
  three rates, proven.

**Liquid Glass reflection (owner order, 2026-11-02 ~10:34).** The
owner pointed at Apple's Liquid Glass: as you scroll, the upper
glass catches a touch of moving reflection. Shipped as
`.glass-reflect`: a specular band (theme tokens `--reflect-1/2`)
painted once into an oversized ::before inside an overflow-hidden
span, sandwiched above the glass background and below its content
(z −10 inside the chrome's own stacking context). Header + bottom
bar are `.glass-reflect-live`: the band traverses on the scroll
timeline across the first 1600px, then rests — an FPS bisect at 4×
CPU throttle showed a permanently-moving band costs raster in
software rendering, so the traverse is bounded; the back-to-top orb
and the search panel keep the static band at zero cost. Dust scroll
travel widened the same hour at the owner's word (far field −102px,
near field −230px across the page) so the motes visibly stream.
Probes: reflect −252 → −70 → −44.5 (resting), dustA −49 / dustB
−114 at scroll 2900. Shipped-build glide still 59.6–59.9 avg fps,
p95 16.8ms, zero long tasks. Gate: 82-reflect-traverse.png (the
band at three depths) + reflect-and-dust-scroll.gif.

**Reactive glass correction (owner rejection, 2026-11-02 ~10:41).**
The owner killed the painted band on sight: a real reflection must
be "in time with the environment — with the colors", changing with
content, scroll speed, and interaction, the way Apple's Liquid
Glass does. He was right; the band was theatre. Replaced with the
actual mechanism:
- `.glass-chrome` on the header + bottom bar ONLY: real
  `backdrop-filter` sampling (desktop keeps .glass blur 20px; the
  ≤767px solid rule gains a scoped exception — blur 14px +
  saturate 170% over `--glass-chrome-bg`, a more translucent tint),
  so the chrome's color IS whatever is passing beneath it, per
  frame, at any speed. Panels/cards stay solid on mobile.
- **Velocity light** (`.glass-react`): Header owns a wake-on-scroll
  rAF loop that writes `--glass-vel` from live scroll speed (fast
  attack, smooth decay); the chrome's luminous wash opacity and the
  dust surges read it. Bug caught in testing: never reset the
  delta baseline inside the scroll handler — scroll events fire
  after the position changed, which zeroes the measurement.
- **Dust intermix (same order):** two sliding sheets read as fake
  too. Now FOUR fields × three nested layers (scroll wrapper /
  velocity surge / time drift): A −102px, B **+110px the other
  way**, C −170px, D −240px with a slow 1.3° rotational drift
  (origin mid-field). Per-field surge multipliers (−16/+11/−26/−7px
  × velocity) make fields separate in different directions during a
  fling and settle back at rest. 170 motes total, still one
  box-shadow-painted layer per field.
- Probes: scroll 3000 → A −50.8 / B +31.3 / C −94.7 / D −123.7;
  fling surge B +9.9 vs C −23.4 simultaneously (exactly 0.9 × their
  multipliers); --glass-vel 0 → 0.9 in ~150ms of fling, decaying
  smoothly. FPS: full stack glide 59.0, p95 16.8ms (bisect A/B/C —
  an alarming 54/32 run mid-hour was VM contention from running the
  rig inside the build's own exec chain; on a quiet machine the
  deltas between all-on and all-off are noise). Gate: 84 (header
  visibly blue-tinted by its sampled backdrop), 85 (hero dust),
  dust-intermix-scroll.gif.

**Glass strength pass (owner order, 2026-11-02 ~10:49: "capacity
is low — more reflective, more sensitive to light, to reaction, to
the area around it, exactly like iOS").** Presence in iOS glass
comes from highlights, not opacity, so:
- **Refractive rim** on `.glass-chrome`: bright top bevel (inset
  1px, white .38), lit inner border (white .10), dimmer lower edge
  — static paint.
- **Specular cap** (`.glass-chrome::before`, z −10 sandwich): a
  white wash pooling at the top of the glass, dissolving by 68%.
- **Deeper sampling:** saturate 190% both themes; mobile blur
  14 → 16px (desktop stays 20px).
- **Reaction amplified:** velocity wash alphas .17/.05 → .30/.10;
  loop attack ×1.15, decay ×0.90, boost uncapped to 1.0 at
  vel/30 — mid-fling capture shows both bars lit lapis at
  --glass-vel 0.949, calm at rest (88-rest-vs-fling.png).
- **Press bloom** (`.glass-press`): nav tabs + header icon buttons
  dip to scale .93 with brightness 1.35 while touched — the iOS
  control flex. (Replaced the tabs' plain active:scale-95.)
- FPS: unthrottled glide 58.8, p95 16.8ms, zero long tasks with
  everything on. The 4×-throttle A/B (blur on 43.1 / off 32.8 /
  on-repeat 35.6) proves throttle-mode numbers in the software rig
  are VM weather, not signal — the same-condition spread exceeds
  any feature delta; on-device the blur is GPU hardware work.

**Dark tint correction (owner order, minutes later: "too bright —
dark liquid glass, like a dark tint on a fully reflective
glass").** The strength pass overshot into luminous. Final recipe:
BODY dark, EDGES bright. `--glass-chrome-bg` deepened to
rgba(8,10,14,0.78) (light theme 0.72); saturation settles at 175%;
rim bevel .38 → .30 (the hairline stays the brightest thing on the
bar); specular cap .13 → .07; velocity wash back to .16/.05 with
the boost capped at 0.85 — at full fling the bars now take a lapis
*sheen over darkness* instead of lighting up. Gate:
89-dark-glass-rest-vs-fling.png. This is the settled glass recipe;
further changes need a new owner word.

**Cool-light final (owner orders, 2026-11-02 ~10:54–10:56).** The
owner flagged the remaining WHITE light in the glass — it broke
the theme. Final language, settled by Muse's own design call after
the owner handed the reins back ("you design better than me — do
something that matches with the web"): **the glass contains no
white light at all.** Every highlight is family: rim bevel and
inner border in lapis tints, the specular cap DELETED outright (it
was the white glow on top he kept seeing), the velocity wash
rebuilt as deep lapis (46,124,246 → 30,90,220), press bloom = cool
drop-shadow glow instead of white brightening, --glass-edge cooled
site-wide. Velocity tracking tightened (attack ×1.3, decay ×0.86)
for millisecond-following response. The bars now read as smoked
night glass lit only by the site's own blue — one world, one light.
Gate: 91-noglow-rest-vs-fling.png.

**Scroll wind + logo light (owner spec, 2026-11-02 ~10:58).** The
owner's precise particle law: flow speed must be proportional to
scroll speed — slow scroll, slow particles; fast scroll, fast
particles. The SDA parallax + surge did not satisfy it, so the
`.dust-vel` layers are now driven by a **scroll wind**: an App-level
rAF loop (wake on scroll, sleep at rest, reduced-motion exempt)
integrating smoothed signed scroll velocity into each field's own
offset — rates −0.10 / +0.07 / −0.13 / −0.16 (C also drifts
sideways), wrapping inside a 264px span so the flow never ends.
Measured: page at ~270px/s → field flow 29px/s; page at ~2400px/s
→ 178px/s. Glide with the wind running: 57.7–59.9 avg fps, p95
16.8ms, zero long tasks. **Logo light** (same order): `.logo-shine`
wraps the header/footer marks; a lapis gleam band, masked by the
mark's own alpha so the light exists only inside the metal of the
R, traverses on the scroll timeline across the full page (probe:
−65px → −2px at half-page; RTL mirrored). Gate:
scroll-wind-speeds.gif (slow creep, then a fling).

**Logo light, corrected (owner, minutes later):** the traversing
gleam read as "a ray coming from the side" — rejected. The light
now lives INSIDE the mark: the masked ::after is one huge soft
radial light source (130% size, no edges anywhere) drifting ±7%
diagonally across the full page scroll, so the R's own blue/white
highlights redistribute as if light were playing across polished
metal. Nothing enters, nothing exits; there is no visible band.
Probe: (−3.5px, −2px) at top → (0, 0) at half-page. Gate:
94-logo-light-drift.png.

**Calm + phone diet (owner verdict on the live build, 2026-11-02
~11:27: "very laggy" on his phone, and "wayyy too bright and
colorful — childish"; asked for only a little difference).** Two
moves, no redesign. (1) *Restraint:* aurora opacity 1 → 0.5 (light
0.55 → 0.3), aurora lobes and ambient glows cut ~30%, dust color
and field opacities down across the board, the glass velocity wash
0.22 → 0.15. Same design, grown-up volume. (2) *Phone diet*
(≤767px, appended last in the cascade): dust fields C and D retire,
the aurora stops panning, the fields' time-drift pauses, and the
chrome blur drops 16px/175% → 12px/150% — blur over moving content
is the priciest paint on a phone GPU. The wind and parallax stay,
so the sky stays alive. Lesson recorded: the headless rig reads
~60fps on code a real phone GPU chokes on (backdrop blur over
perpetually moving layers); the owner's thumb is the only FPS
meter that counts, and mobile gets a diet by default from now on.
Gate: 95-calm-hero-dark.png, 96-calm-scroll-dark.png. Deployed by
Muse (f94f4b18) with robots.txt + sitemap.xml for the stale-Google
result (the pages.dev subdomain had a previous owner — a Pakistani
shirt brand, indexed 2020; Google still shows their ghost).

## 13. Record of the Design-5 session (2026-11-05) — five additive laws

Shipped under the owner's one-by-one order, after the round-2
product session closed (deployment a34e2dcd; research note
hidden_files/research-2026-11-05-design5.md). Additive only —
nothing above this line was rewritten.

- **Leave fast, arrive gently.** Page transitions are asymmetric:
  the old view exits in 160 ms on an accelerating fade, the new
  view arrives in 280 ms on --ease-expo, opacity only. In the
  still tier and under reduced motion the swap is instant.
- **Press on the `scale` property, never transform.** A filled
  entrance animation owns `transform` forever and silently kills
  transform-based press feedback. The house press is `.press`
  (scale .98 while :active) — it composes with lift and entrance
  alike, on every tappable card, pill and row.
- **A segmented control has ONE thumb that moves.** Equal segments,
  the thumb glides on --ease-spring (mirrored in RTL); labels only
  trade colours. Two buttons swapping backgrounds is not a
  segmented control.
- **Loaders are patient.** A wait under ~200 ms shows nothing:
  loaders hold layout but stay invisible until the wait is real
  (.loader-appear), then fade in. Skeletons only where the layout
  is known and repeated — elsewhere the lamp, kept patient.
- **Reveal is coverage, not a home-page feature.** Long reading
  pages (city guides) choreograph their sections with the same
  Reveal engines; the header stays the still peak.

## §14 — One-shot feedback language (2026-11-05, ANIM-10)
- **State changes answer once, then rest.** A seat tap nods the
  total; a count change pops the digit; the swap icon turns. Each
  fires exactly once per user action (key-remount), on the
  independent `scale`/`rotate` properties, inside 150–300 ms.
  Nothing loops for feedback's sake.
- **Real time drains in real time.** The hold bar's duration IS
  the remaining hold, captured once — never a decorative timer.
  Where motion rests (calm/still/reduced motion), the bar
  disappears and the digits carry the same truth alone.
- **Urgency is a settle, not an alarm.** Real low-seat counts get
  one two-beat settle synced to their card's entrance. No colour
  change, no pulse, no loop — attention with dignity.
- **Ceremony is one ring.** Booking success earns a single ring
  out of the seal and nothing else — no confetti, ever.
- **Reading pages move at reading speed.** Guide heading markers
  are scrubbed 1:1 by scroll (SDA); the base state is the finished
  mark, so every tier and every browser shows the truth.

## 15. Liquid Glass — the material system (Flagship Session 1, 2026-11-06)

> **REVERTED 2026-11-06 — owner verdict after phone + laptop trial: the glass does not look good on this website. The exact pre-glass style was restored and redeployed (739f558e, bundle index-CSYRBbDt.js). This section is kept as the record of what was built and why it came down; nothing in it is live.**

One material language across the whole front end, built from the
measured dossier (`hidden_files/research-2026-11-06-liquid-glass-
efficiency.md`, HYBRID architecture) under the owner's order of
2026-11-06 01:16: **bending is realtime** — live during scroll
and motion; the only governor is the per-device FPS watchdog.

- **True bent glass (Chromium, runtime-gated).** Fold-capped
  SVG displacement (displacement scale ≈ rim width, so content
  compresses at the rim like Apple's lens and never folds) on
  the functional layer only: the floating dock (`lg-dock`), the
  segmented thumb (`lg-thumb`), the desktop header (`lg-header`
  ≥1024px). Maps are generated at 0.5× from an SDF squircle
  (kube.io's math, Glisse's technique) and cached per shape.
  backdrop-filter url() rules key off `html[data-lg="svg"]`,
  which only `src/lib/glass.ts` may set, and only after the
  Chromium check — Firefox/Safari can never receive the
  reference (Firefox renders a transparent hole from it).
- **The rim is one system.** Glisse's iOS-measured rim light
  (shine 0.13 dark / 0.30 light) is rasterized per shape in
  lapis tint — never white light — cached, and shared as
  `--lg-rim` by every glass surface: dock, header, mobile menu,
  language dropdown, passenger popover, update banner,
  back-to-top orb, ticket seal. Opt-in via `data-lg-rim`.
- **One recipe, tokenized.** `.glass`, `.glass-panel`,
  `.glass-chrome` and the `.glass-mat` utility share a single
  background stack — generated rim layer, bend band, two sheen
  gradients — driven by `--glass-rim-hi/lo`, `--glass-sheen-1/2`,
  `--glass-bend-hi/lo`. Content cards receive the same band as
  static paint (true displacement stays on the functional
  layer, per the dossier and Apple HIG).
- **The CTA lens.** Press-and-hold on a primary action
  (`data-lg="cta"`) springs it to scale 1.045 on `--ease-spring`
  while its displacement ramps 16 → 30 (the fold cap lifts for
  the held moment); on the full tier the lens switches to the
  dispersion filter (channel copies displaced ×1.07/1.0/0.93,
  screen-blended — a lapis/ice fringe, never rainbow). Release
  springs back in 220ms. Non-Chromium / calm: a brightness
  bloom only. Still tier: nothing.
- **Tiers.** Full = as above. Calm (the owner's phone class) =
  dock and thumb still bend live (proven at 6× throttle on the
  isolated technique); the blur floor rests as before. Still =
  baked rim PNG over solid, zero backdrop passes. Non-Chromium
  = the CSS rung (same tokens, layered blur+saturate+rim).
- **The watchdog is the governor.** One sampler per page load
  (house thresholds, never loosened: >35% of frames >26ms →
  demote to css; >50% >42ms → demote to baked) writes the
  verdict to `localStorage raah-glass`; a demoted device starts
  demoted on every future visit and no other device is touched.
- **The thumb's ink.** The segmented thumb is smoked glass now
  (`--glass-thumb-bg/ink`), retiring Finding 8's neutral-ink
  thumb; the active label takes `--glass-thumb-ink` in both
  themes.

## §16 — Viewport gate for scene loops + complete tier kill-list (2026-11-06, elite roadmap Session 2)

- **The gate.** City-scene loops run only within ±1 viewport of
  visibility. One shared IntersectionObserver (`src/lib/sceneGate.ts`)
  toggles `.scene-off` on each CityScene root; CSS pauses it
  (`.anim-scene.scene-off * { animation-play-state: paused }`), the
  same switch as `.is-scrolling`. A `visibilitychange` gate stacks
  on top (hidden tab rests too). Threshold 0, rootMargin
  `100% 0px 100% 0px`. Default state is running — the class is only
  ever added after the observer exists, so no-IO and reduced-motion
  environments behave exactly as before (fail-open).
- **Why one observer.** 42 plates sharing one observer costs one
  callback per scroll event; one observer per plate would cost 42.
  The gate module owns the Set of observed roots and the paint pass.
- **Measured.** `document.getAnimations()`, iterations === Infinity
  AND playState === 'running', at three scroll depths on Cities:
  151 -> 24 (top) / 28 (mid) / 10 (bottom). Registration never
  drops — the running count is the metric.
- **Tier law, completed.** The calm/still kill-list used to name
  only `.glass*` classes, so Tailwind `backdrop-blur` utilities
  (hero badge, quick-route chips, icon tiles) kept sampling blur
  in calm. The rule is now construction-complete:
  `.calm [class*="backdrop-blur"]` (and `.still`), so a future
  chip can never leak again. Kill the filter, not the
  translucency: the cost removed is per-frame re-sampling, and
  the 75%-opaque backgrounds stay legible without blur. Census:
  Home calm 4 -> 0 backdrop surfaces; full tier unchanged at 5.
- **Untouched by design.** Visible scenes keep their loops in the
  full AND calm tiers (the owner's twin orders); `.still` still
  kills every loop; the Home Explore stage still rotates with its
  scene alive. StepScenes and GuardsLamp are single-screen and
  are not gated (not loop farms).
