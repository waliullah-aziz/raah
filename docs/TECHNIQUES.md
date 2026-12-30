# TECHNIQUES.md — Reusable techniques learned building RAAH

Skills that must never be lost. Each entry: what, why, where it lives.

## Email OTP verification (Supabase, typed code)
- Sign-up with confirmation ON returns a user but no session — that
  no-session state IS the signal to show the code screen
  (`src/lib/auth.tsx` `signUp` → `needsVerification`).
- Verify with `supabase.auth.verifyOtp({ email, token, type: 'signup' })`;
  resend with `supabase.auth.resend({ type: 'signup', email })`.
- Never show raw Supabase errors: map them to friendly localized strings
  (`AuthPage.tsx` `mapAuthError`, incl. "email not confirmed" → a
  "Verify now" jump instead of a dead end).
- Code field rules: digits only, `maxLength={6}`, `dir="ltr"`,
  `inputMode="numeric"`, `autoComplete="one-time-code"`, `autoFocus`,
  centered, letter-spaced. Paste of "123 456" works because non-digits
  are stripped on change.
- Resend needs a cooldown (30s here) with a live countdown, and resend
  must clear the previous error first.
- Server-side dependency: the confirmation email template must print
  `{{ .Token }}` or there is no typed code at all — only a link.
  Do NOT enable "Confirm email" before the app's code screen is deployed,
  or new signups strand in a half-state.
- Google sign-in bypasses this entirely (Google emails are verified).

## Local "today" (never UTC)
- `new Date().toISOString()` is UTC. In Kabul (+04:30) it returns
  yesterday before 04:30 local. Every user-facing "today" (search dates,
  date-input minimums, "today's trips" filters) must use
  `todayLocal()` in `src/lib/dates.ts`, which shifts by the device's
  timezone offset first. Server timestamps (paid_at, cancelled_at,
  checked_in_at, hold expiry) stay UTC — only displayed calendar dates
  go local.

## PWA service worker (vite-plugin-pwa, prompt-only updates)
- Use `registerType: 'prompt'`, never `'autoUpdate'`, for any app where a
  user can be mid-transaction: a new worker must wait and the app shows
  its own "New version available" banner; reload happens only on the
  user's tap (`updateServiceWorker(true)`). (Trading-app precedent: a
  refresh mid-trade is forbidden; same for a half-finished booking.)
- SPA rule: `workbox.navigateFallback: 'index.html'` is correct ONLY for
  a true single-page app. For server-rendered per-route apps it is a
  trap (it intercepts every navigation before other rules run).
- Never cache API traffic with a runtime rule: no rule matching the
  Supabase host means auth/seats/holds/prices always go to the network.
  CacheFirst is safe only for immutable things: hashed build assets
  (precache) and Google Fonts (runtime, 1-year expiry).
- Testing gotcha: a tab is NOT controlled by a newly installed worker
  until its next navigation. Test update prompts across a reload, not in
  the tab that installed the worker.
- Deploy caution: once a worker is live, it serves the cached shell on
  repeat visits. A bad worker version is sticky — that is why the first
  PWA deploy needs the owner's explicit word, and why the banner (not
  auto-reload) is the update path.

## RTL Arabic-script label rule (2026-11-04)
Arabic-script letters join; any letter-spacing breaks the joins, and the
script has no capitals, so uppercase styling is meaningless in Dari/Pashto.
Tailwind's tracking/uppercase utilities beat an inherited body rule, so the
fix must be an UN-LAYERED rule (un-layered author CSS beats the utilities
layer) scoped to `[dir="rtl"]`:
`[dir="rtl"] .tracking-wider, .tracking-wide, .tracking-widest { letter-spacing: 0; }`
`[dir="rtl"] .uppercase { text-transform: none; }`
Keep the brand out: the RAAH wordmark is Latin text already written in
capitals with intentional tracking — it uses .font-brand and an arbitrary
tracking value, so neither reset touches it. Emphasis in RTL labels comes
from weight/size, never tracking/caps. Gate: computed letter-spacing = 0px
and text-transform = none on a Dari search-form label, English unchanged.

## 2026-11-05 — Retry scoping rule (error-state pattern)
- A "Try again" button is safe only on pages whose failed fetch is read-only. Rule: retry re-runs the page's existing fetch, clears the stale error BEFORE setting loading (never flash the old message), and preserves the user's query/filters (retry re-runs the identical request; the user re-enters nothing).
- Never add blind retry to a page that creates or holds state: seat holds (SeatSelection), payments (Checkout), bookings/tickets, or staff writes. Those need per-page, hold-aware recovery designed separately — not the shared ErrorState action prop.
- Gate the retry with a fail-once mock: the first fetch fails, the error screen must show the button in the page's language, and clicking it must show real results. Assert on what the page actually renders (trip count/fare), not on data the card never displays (e.g. company name is not on the trip card face).

## 2026-11-05 (daily5) — Retry is scoped per OPERATION, not per page
Refines this morning's retry scoping rule: the unit of safety is the
operation, not the page. A funnel page hosts both a read (its load) and
a write (its action). Retry attaches to the read only:
- SeatSelectionPage: the load (fetchTrip + fetchMyHolds = SELECTs) gets
  Try again via a retryKey state in the load effect's deps; the hold
  placement (handleContinue -> holdSeats) gets none.
- TicketPage: the load gets Try again ONLY when the load itself failed
  (a loadFailed flag set in the catch). A booking that truly does not
  exist renders the not-found state with NO button — retrying a fact
  cannot help, and offering it teaches users the button is decorative.
- CheckoutPage: no retry anywhere near booking creation — unchanged.
Gate pattern: fail-once mock on the read, assert the button, click,
assert the real content (seat map heading / ticket ref) is back.

## 2026-11-05 (daily5) — Mock rule for maybeSingle (rig)
@supabase/postgrest-js maybeSingle() sends a plain `Accept:
application/json` and unwraps the array client-side (0 rows -> null,
1 -> row, >1 -> "JSON object requested, multiple (or no) rows
returned"). A rig mock that keys object-vs-array off the pgrst.object
Accept header therefore MISFIRES for maybeSingle queries. Rule: any
id-filtered (eq.) query in a mock returns a ONE-row array; list queries
return their full arrays. (Cost one debug cycle before this was seen.)

## 2026-11-05 (daily5) — Precache membership rule
A chunk belongs in the Workbox precache only if it can do something
offline. Pages that render live database data (staff dashboards today)
fail that test — Supabase traffic is never cached, so their shells are
dead weight in a first-time user's background download. Exclude them
with globIgnores (hashed-name globs survive rebuilds); they still load
on demand online. Measure via the build's own precache report
(entries + KiB) before/after.

## 2026-11-05 (daily5) — Brand marks are exempt from lossy compression
Palette quantization (PIL FASTOCTREE 256) bands a metallic gradient
logo visibly (logo-512 test: -84% size, unacceptable banding). Flat-art
assets may quantize; gradient brand art may not. Verify by reading the
optimized image side-by-side with the original before adopting — file
size alone is not the gate.

## 2026-11-05 (daily5) — localStorage recents that survive id remaps
RAAH's city ids change between the built-in fallback list and the live
rows. Anything persisted across sessions (recent searches) must store
the city's NAME (the stable key the remap itself uses) and resolve the
id again at render time against live-then-fallback lists — never store
the raw id. Unresolvable entries render nothing.

## 2026-11-05 (daily5b) — on-device saved copy revives a failed load
When a read-only page's data is exactly what a user will need with NO
signal (a ticket at a terminal), persist the rendered snapshot to
localStorage on every successful load (keyed by the entity id, with a
savedAt stamp). On load failure, revive the snapshot instead of the
error state — but ALWAYS label it as a saved copy with its save time
and a live-retry action; the database stays the only truth. Regenerate
derived art (the QR) from its stored payload rather than storing the
rendered image. Guard the revival on id match so one booking's copy
can never render under another's page.

## 2026-11-05 (daily5b) — share chain: native sheet, else clipboard
navigator.share where the platform offers it; on AbortError do
nothing (the user cancelled); on any other failure — or no share API
at all — fall back to navigator.clipboard.writeText and flip the
button label to a transient "Copied" confirmation (~2s). The share
text is built only from data already on screen (route, date, time,
seats, ref) in the UI language; RTL texts avoid embedded arrows —
write the direction in words so bidi cannot scramble it.

## 2026-11-05 (daily5b) — print isolation for document pages
A page that IS a document (ticket, receipt) gets one .print-area
element. @media print: hide everything with visibility (layout-safe),
show only the print area, pin it to the page origin, re-point the
theme tokens at the light document skin inside the print block (paper
is light in both themes), set print-color-adjust: exact on the area
(brand bands and QR keep their colours), and kill animation/transition/
opacity/transform inside it so nothing can print mid-fade.
Gate it with emulateMediaType('print') + computed-visibility probes,
not by eye alone.

## 2026-11-05 (daily5b) — gazetteer display maps for coded geography
Fields the DB carries in English only (province) get a client-side
display-name map + a `provinceDisplayName(value, lang)` helper next to
cityDisplayName: grouping/keys/matching stay on the stored English
string; only the rendered word localizes. Include the localized names
in search haystacks so users can search in their own script.

## 2026-11-05 (daily5b) — retry wiring for effect-based dashboard loads
Dashboards that load via a useEffect Promise.all + catch → ErrorState
get retry by adding a retryKey state to the effect deps and giving the
error state the common ErrorState action (clear the error, set
loading, bump the key). Same per-operation scoping as everywhere else:
the retry re-runs the page's initial READS only; tab-level writes and
mutations never gain a retry from this pattern.

## 2026-11-05 (design5) — press feedback on the independent `scale` property
A transform-based press (Tailwind active:scale-*) silently never
renders on any element whose entrance animation fills forwards:
fadeRise's final keyframe owns `transform` forever and beats the
cascade. The house press is therefore `.press` in index.css — it sets
the independent `scale` property (0.98 while :active), which composes
with transform instead of competing for it, so it lands on animated
cards, lifted cards and plain rows alike. Its transition list
restates the shared properties' timings (transform/box-shadow/
border/background at lift durations, scale/color at hover duration)
so elements carrying .card-lift or transition-all keep one coherent
motion. Rule of thumb: press = `.press`, never active:scale on an
animated element.

## 2026-11-05 (design5) — asymmetric View Transition language
Same-document View Transitions take their choreography from CSS:
old root leaves in 160 ms on an accelerating fade (vtLeave), new
root arrives in 280 ms on --ease-expo (vtArrive), opacity only
(snapshot transforms soften text). html.still and
prefers-reduced-motion set both animations to none — the CSS half of
the instant-swap promise for the tier the router's JS check cannot
see.

## 2026-11-05 (design5) — loader patience (.loader-appear)
A loader that resolves in under ~200 ms should never be seen.
.loader-appear holds the loader's layout from frame one (no page
jump) but keeps opacity 0 for 200 ms, then fades in on fadeOnly /
--dur-base / --ease-standard. Pair with layout-matched skeletons
(.shimmer) only where the layout is known and repeated (search
results, companies grid); unfamiliar one-off waits keep the spinner,
just patient.

## 2026-11-05 (design5) — segmented thumb (.seg-thumb)
For a two-option segmented control: equal-width grid segments, ONE
absolutely-positioned thumb span (inset-inline-start 4px, width
calc(50% - 4px)) that glides via transform on --ease-spring; state
lives in data-active, and a [dir="rtl"] rule negates the travel so
the glide mirrors physically. Labels only trade colours. Buttons
keep no background of their own.

## 2026-11-05 (anim10) — key-remount one-shots
To replay a CSS one-shot on a state change, key the element by the
value it celebrates (seat count, passenger count, an incrementing
click counter) and let React remount it: the keyframe runs once on
mount, costs zero JS per frame, and needs no WAAPI bookkeeping.
Rule: the VALUE itself never tweens (a fare mid-tween is a fare
that does not exist) — animate the independent `scale`/`rotate`
property around the already-true value.

## 2026-11-05 (anim10) — captured-duration drain bar
A countdown you can SEE drain: a fill with a linear scaleX
animation whose duration is set inline, once at mount, to the
real remaining seconds (captured in state at first render of the
banner — never re-derived per tick, or the bar restarts). Origin
follows reading direction (left LTR / right RTL). In the calm and
still tiers and under reduced motion the bar is display:none and
the digits alone carry the truth.

## 2026-11-05 (anim10) — FLIP needs surviving DOM
FLIP (measure → invert → play) is the efficient way to animate a
reorder, but only when the same elements exist before and after.
A list that deliberately remounts on state change (RAAH's results
list is keyed by tab+sort so results re-enter instead of silently
reshuffling) gives FLIP nothing to measure — don't force it;
give the remounted list a good entrance instead. Check for a
keyed remount before proposing FLIP anywhere.

## 2026-11-05 (color4) — semantic colors are text first
A semantic token that ever renders as a word ("Paid", an error
sentence, an amber warning line) must pass WCAG AA (4.5:1) against
EVERY surface it can land on — page, white, tertiary — in BOTH
themes, measured, not eyeballed. RAAH's light success/error/amber
text all failed AA while looking "fine" (4.07 / 4.21 / 3.21 on the
page). The graphic form of the same hue (a route line, a dot) is
not text and keeps the bright value; split the token (--route-glow
stays #F5B544, --amber-text deepens) instead of dimming the graphic
or leaving the word unreadable.

## 2026-11-05 (color4) — one family, audited by grep
A "one blue family" law breaks silently when a decorative token
drifts to a neighbouring hue (the ambient field had become indigo
#5E5CE6, hue ~241°, vs lapis ~216°). Audit: grep the built CSS for
every rgb()/hex that is not in the token list; any second family
found gets folded back to the family's own values. Same check for
focus states: measure the indicator against every real surface
before "fixing" it — an alarming ratio can be a combination the
theme never renders (accent-strong on light surfaces), and changing
a passing state is its own regression.

## Liquid Glass via gated SVG backdrop displacement (2026-11-06)
- `backdrop-filter: url(#id)` works ONLY in Chromium, and in
  Firefox it renders a TRANSPARENT HOLE. Gate twice: CSS rules
  keyed off `html[data-lg="svg"]`, and JS sets that attribute
  only after a Chromium UA check. Never ship the reference
  ungated. Safari/Firefox get the layered-blur CSS rung.
- Fold cap: displacement scale must stay ≈ the rim bezel width
  (17–20px). Uncapped (scale 44 in the spike) folds content
  into mirrored text; capped = Apple's clean lens compression.
- Maps at 0.5× resolution keep all measured fidelity and halve
  generation cost; generate per shape (w,h,radius,theme) and
  cache — refit on ResizeObserver (debounced, skip Δ≤2px) and
  on theme flips only.
- TRAP: `document.querySelectorAll('[data-lg]')` matches the
  `<html>` element itself once JS sets the rung attribute on
  it. Skip documentElement in surface scans or the first scan
  throws and aborts.
- TRAP: a press-hold rig test must scroll the target into view
  first — CDP touch events outside the visual viewport are
  silently dropped (mouse events are not), which fakes a
  "lens doesn't engage" failure.
- A/B before blaming a visual effect for jank: bench the
  pre-change build in the same rig. This rig has no GPU
  (SwiftShader), so at 6× CPU throttle the BASELINE app also
  collapses (~6 FPS home) — the throttle starves the software
  rasterizer itself and cannot discriminate one backdrop
  surface. At 1× the bent build measured equal or better than
  baseline (home avg 56.9–57.1 vs 51.1).
- Rig screenshots of backdrop-filter need the mock-data page
  actually scrolled: the bend only reads when real content
  passes under the surface (footer text through the dock is
  the clearest proof frame).

## 2026-11-06 (session2) — shared viewport gate for infinite loops
- One module-level IntersectionObserver for every gated element, never
  one per component: 42 CityScene plates share a single observer
  (`src/lib/sceneGate.ts`). List components that each create their own
  observer pay one callback per element per scroll event; the shared
  one pays one.
- The observer toggles a class (`.scene-off`) on the scene root; CSS
  does the pausing (`.anim-scene.scene-off * { animation-play-state:
  paused }`), the same switch as the existing `.is-scrolling` rule —
  no inline style writes, so the tier CSS stays the single authority
  on what rests.
- Two gates stack: viewport (IO) + `visibilitychange` (tab hidden).
  Either gate alone leaves the other leak open.
- Threshold 0 with rootMargin '100% 0px' (±1 viewport): a ratio
  threshold is a fraction of the target's own area, and a target
  taller than the viewport can never reach it.
- Default state is RUNNING: `.scene-off` is only ever added after
  IntersectionObserver exists. No IO support, or
  prefers-reduced-motion, -> the module does nothing (fail-open).
- Measure with `document.getAnimations()`: count iterations ===
  Infinity AND playState === 'running' at several scroll depths.
  Registration count never drops (the animations still exist); the
  RUNNING count is the metric. Cities: 151 running at every depth
  before, 24/28/10 (top/mid/bottom) after — the visible handful
  plus the ±1-viewport pre-warm band.

## 2026-11-06 (session2) — tier kill-lists must be complete by construction
- A kill-list that names classes (`.glass*`) leaks the day a new
  surface uses a different mechanism — the audit found Tailwind
  `backdrop-blur-*` utilities surviving `.calm` because the list
  never named them. The fix is an attribute selector
  (`.calm [class*="backdrop-blur"]`) so the tier law holds for any
  future chip without another edit.
- Kill the FILTER, not the translucency: the cost being removed is
  the per-frame backdrop re-sampling, and a 75%-opaque background
  stays legible without blur. Forcing a solid background too would
  change the look and can break light-theme contrast (white text
  on a forced light solid). The `.glass` chrome keeps its solid-bg
  swap because its background is far more transparent.
- Audit the tier with a computed-style census, not by reading
  classNames: count elements whose computed `backdrop-filter` is
  not `none`, in each tier. Home calm went 4 -> 0; full tier
  stayed 5 (the sanctioned set).

## 2026-11-07 (session3) — stat-icon colour discipline: neutral tile, semantic hue only
- TailAdmin's MetricCard proves the pattern: the icon tile is NEUTRAL
  (grey tile, grey glyph) and colour is spent only on the semantic trend
  badge (success/error). RAAH's version of the same law: every stat icon
  takes the lapis tint tile (`text-[var(--accent)]` on
  `bg-[var(--accent)]/10`); a hue survives only where the NUMBER itself
  is semantic — money earned stays success-green, rating stars stay amber
  (stars are amber by universal convention). Counts, times and plain
  labels never earn a hue. The audit's "borderline" $ glyph is settled:
  revenue is money, so green is semantic there, not decoration.
- Audit the family in TSX, not CSS: the purple `#bf5af2` and indigo
  `#5e5ce6` hues hid in `className` strings where the CSS grep audit
  could never see them. Standing rule from Session 3: the one-family
  audit greps `text-[#...]` / `bg-[#...]` / `text-purple|violet|pink|
  orange|teal|cyan|sky|indigo|blue-` across `src/pages` + `src/components`
  and every hit must justify itself as semantic or brand.
- Brand colour as identity, never as flood: a company colour may own a
  small surface (64px tile, avatar, `color22` tint chip) but never a
  full-bleed band — white text on an arbitrary company colour has no
  contrast guarantee. The smoked wash is `color-mix(in srgb,
  <company-color> 35%, var(--bg-secondary))` as a gradient overlay on the
  theme surface (color-mix is already in the codebase; an invalid colour
  just makes the overlay transparent and the base surface still shows).
  Text on the washed hero uses theme tokens, never white.
- Section markers are rows, not cards: a group header carrying two lines
  of text must not wear a card (border + bg + radius) — it reads as an
  unloaded card. Marker grammar: label + count + flex-1 hairline + the
  lapis/amber tick.

## 2026-11-08 (session4) — width-band grid rule: never half-track a field
- A multi-field search form below the desktop band goes to a 3-track
  grid `sm:grid-cols-[1fr_auto_1fr]` (From / swap / To in one row),
  NOT a 2-col grid where the swap button eats a whole track and From
  shrinks to ~125px. Row 2: one-way Date spans 2 tracks
  (`sm:col-span-2 lg:col-span-1`, conditional on !roundTrip) + Search
  in track 3; round-trip Date/Return/Search fill the 3 tracks. At lg
  the one-row layout returns. The Search button is `w-full lg:w-auto`
  so it fills its track below lg.
- Measure the clip, don't eyeball it: canvas `measureText(placeholder)`
  at the select's computed font vs `clientWidth - paddingLeft -
  paddingRight`. Before: From 125px wide, text 87px, avail 69px ->
  clips. After: 222px, avail 166px -> fits. Probe at 768/834/1024/1280
  + FA.
- Header nowrap discipline: nav buttons + sign-out get
  `whitespace-nowrap shrink-0`; a wrapped label shows up as a 56px
  button next to 36px siblings (scrollHeight can't catch it — the
  button grows to fit; compare heights). Icon-bearing nav labels hide
  below xl (`hidden xl:inline`, `title=` keeps the name for the
  icon-only state); brand tagline hides at lg+ (`lg:hidden`, phones
  keep it); account email hides below xl (avatar-only). Why all of
  it: header content is capped by max-w-7xl, so at 1280 a signed-in
  header can never fit brand + 7 labels + lang + theme + account +
  sign-out — measure the widths, don't trust the audit's sketch (it
  didn't fit at 1280 either). After: overflowX 0 at 1024 (was 160),
  all buttons 36px at 1024/1280/1440 EN + 1280 FA.
- RTL leading-icon rule, generalized: any absolutely-positioned
  leading icon inside a field uses `start-*` + `ps-*` (never
  `left-*`/`pl-*`); symmetric glyphs (pin, calendar, lock, mail,
  search) do NOT flip — only directional icons do (already
  `rtl:rotate-180`). Sweep the whole app, not one page: the same
  defect lived in Home (4x), Routes/Cities search boxes,
  CompanyProfile date, Admin/CompanyDash search, Auth (7x). Probe:
  icon distance from the inline-start edge must be 14px in EN and
  FA alike.
- Popover anchor rule: absolutely-positioned popovers/menus anchored
  to a trigger use `end-0`, not `right-0` — in RTL the passengers
  popover hung 6px off the viewport (left -6) because `right-0`
  anchors to the trigger's right edge and extends left. (The lang
  dropdown was probed and is fine — its button sits far enough from
  the edge.)
- Number+unit in RTL needs `dir="ltr"` isolation: "1792 m" inside
  Dari text renders as "m 1792" (bidi reorders the spaced unit). Wrap
  the value in `dir="ltr"` (elevation on CityGuide / RouteDetail /
  Home city card / CitiesIndex). Same rule applies to any "N unit"
  string with a space.
- Plural-aware count labels (Session 5, F9): one `plural(key, count,
  params?)` helper on the language context picks `${key}.one` when the
  count is singular, otherwise the base key. Only English inflects the
  count noun — Dari/Pashto nouns do not change with number, so their
  `.one` keys carry the same word as the plural form (parity kept, no
  English singular can leak in). The rule is the EN-only slice of
  Intl.PluralRules ('one' vs 'other'; the ICU/plural-message pattern
  surveyed on GitHub). Apply to every key where a noun follows the
  number — count keys AND stat-card labels under a big number ("1
  Companies" is the same bug as "1 places"). Keys with no noun after
  the number ('Upcoming ({count})') keep plain t(). The pre-existing
  seats.seatLineSingular/Plural pair stays as-is (already correct).
- Path-measured SVG markers (Session 5, F11): an SVG illustration
  whose markers must sit ON a curve gets a real viewBox and positions
  computed from the path itself via getPointAtLength in a layout
  effect — never eyeballed left/top percentages (the old 70%/45%
  markers did not sit on the curve, and the viewBox-less path ran to
  x=720 inside a ~360px viewport and exited the right edge). Centre
  the DOT on the point; put a label chip in a separate element below
  it — centring a dot+label stack centres the stack, so the dot ends
  up a half-stack-height above the point (measured: 22px). A vehicle
  marker floats just above the line (bottom edge on the road) so at
  0%/100% it never swallows the endpoint dot.
- Rig mock single-detection (Session 5): supabase-js 2.57.4 sends
  `Accept: application/json` even for maybeSingle calls — the old
  rigs' Accept-header detection (`application/vnd.pgrst.object`)
  never fires in this environment, so a maybeSingle query answered
  with an array throws "JSON object requested, multiple (or no) rows
  returned" and the page shows the friendly load error. Detect
  single-object queries by URL instead: `/(^|[?&])(id|booking_id)=eq\./`
  on the query string (param literally named `id` — `origin_city_id`
  must NOT match). Applies to bookings/trips/companies/profiles/
  routes/payments; list queries keep arrays.
- Identity strings never wrap (Session 5, F13): a booking ref, code
  or token gets `whitespace-nowrap` everywhere it renders (band,
  footer, scan mode) plus a size step-down on phones; the neighbouring
  flexible content yields instead (company name gets min-w-0 +
  truncate). Probe: computed whiteSpace === 'nowrap' AND rendered
  height === one line-height, on the audit's exact breaking ref.

## 2026-11-10 (session6) — verdict-classified re-audit (Dept G)
- A re-audit proves fixes; it does not believe them. Every finding from
  the previous audit gets one of three verdicts — FIXED / STANDING /
  OWNER-GATED — and each verdict carries an evidence PAIR: a screenshot
  of the surface plus a probe measurement (computed style, census
  count, rendered text). A screenshot alone is a claim; screenshot +
  census is a verdict (the testivai lesson: pixel diffs without DOM +
  style data are noise-chasing; with them they are verdicts).
- A fix is marked FIXED only when the re-capture proves it. An intended
  visual change re-baselines the shot explicitly in the audit note —
  the agent never silently approves its own baseline.
- Stabilized captures: freeze motion before shooting (.still tier is
  the freeze). If the FPS watchdog demotes a walk to calm+still
  mid-run, the note says so plainly — those shots are layout-true but
  motion-rested, never presented as full-tier evidence.
- Sweep manifest: the audit matrix (pages × themes × languages ×
  tiers × widths) is written down as hidden_files/elite-audit-manifest.md
  and re-used verbatim by the next Dept G sweep, so census tables
  compare like-for-like across audits. A sweep without a manifest is
  a fresh-eyes walk, not a regression sweep.

## 2026-11-10 (session6) — rig click rule: never scrollIntoView before navigation
- A rig click helper must NOT call scrollIntoView before clicking a
  link that navigates. The scroll position set by scrollIntoView
  survives the View Transition navigation (the router's scrollTo(0)
  loses to the transition's scroll handling), so the destination page
  opens scrolled (measured: scrollY 177, exactly the guide plate's
  height) with its top hidden. A real finger tap never scrolls first,
  so this is a rig-only artifact — but it produces false "missing"
  findings (this audit's guide plate). Navigation clicks are tap-style
  (el.click() with no scrolling); scrollIntoView stays only for
  in-page actions (e.g. picking a seat).
- Staff role string is `company_staff` (auth.tsx:168), not `company`.
  A rig that signs in a "company" role silently loses every staff nav
  item and reports "nav not found" — an app defect that does not exist.
- Fault-injection scope: the cities-500 mock exists to prove the
  Home/Search fallback only. Staff pages must run with cities OK
  (production returns 42 rows); running them under the fault finds
  only the rig's own failure mode — except when that failure mode
  exposes a real missing fallback (Admin, N3), which is the point.

## 2026-11-11 (session7) — stops gazetteer: the third geographic map
- Cities (42, name_fa/name_ps) and provinces (34, PROVINCE_NAMES) already had display maps; the researched routes' intermediate towns were the third class — towns that are NOT cities. The gazetteer is one `Record<englishName, {fa, ps}>` (STOP_NAMES, 12 entries) beside them in cities.ts, with one `stopDisplayName(name, lang, liveCities?)` that checks the live list, then the built-in list, then the gazetteer, then falls back to the English name — never blank, never invented. A rig pre-flight proves the map complete: every distinct stop across routeFacts is covered by a city or the gazetteer, and no gazetteer key is unused. Display-only, like its two siblings: keys, matching and guide links stay on the English name; a town with no guide entry renders as plain text.
- Gazetteer spelling rules (pinned in the code comment): Dari compounds join with ZWNJ (قره‌باغ), Pashto uses a space for two-word names (قره باغ) and keeps -آباد as one word (سیدآباد, like Asadabad/Faizabad), Pashto ې/ټ/ګ follow the city list (جلرېز like ګردېز, درونټه like کوټ). Darunta/Jalrez spellings are Wikipedia-grounded; Salang's Pashto matches routeFacts' own highway string.

## 2026-11-11 (session7) — the gaf rule: Pashto ګ is U+06AB, Dari گ is U+06AF
- They are different letters, not font variants. A global replace swapping them corrupts every Pashto ps value that carries a /g/ (this session did exactly that to 11 characters and repaired it line-by-line). NEVER run a scripted replace across Arabic-script strings without a codepoint check first. Verification rule: after any edit touching fa/ps strings, assert no U+06AF sits inside a `ps: '...'` value and no U+06AB sits inside a `fa: '...'` value.
- Rig corollary: Arabic-script test expectations must be asserted by codepoint, never by eye — گ (U+06AF) vs ګ (U+06AB) are visually near-identical and the eye will pass the wrong one. The rig's string assertions ARE the codepoint check, provided the expected strings themselves were typed/verified by codepoint (this session's first run failed exactly because the expectation was right and the app was wrong — the gate working as designed).

## 2026-11-11 (session7) — routeArrow: journey arrows point along the reading direction
- A hardcoded → between two city names points back at the origin on Dari/Pashto pages (hero read "کابل → مزار شریف"). `routeArrow(lang)` returns ← for fa/ps, → for en; applied to every rendered origin→destination line (route detail hero + dest button, bookings, checkout, seats, ticket, tracking, city guide, company dashboard ×7 incl. a select option, company profile, routes index, terms link) and the two .ics calendar titles. The strip's own arrow already mirrored with `rtl:-scale-x-100`; plain-text titles need the character itself. RouteLine aria-labels stay language-neutral (Session 6, N2) and are not touched. Icon arrows use the house pattern `rtl:rotate-180` (CompanyProfile route-row ArrowRight fixed in the same change).

## 2026-11-12 (session8) — locale-clock rule: formatTime follows the UI language
- A booking page speaks the region's clock, not the visitor's. `formatTime(time, lang?)` keeps English on the old hand-rolled 12-hour reading ("3:20 PM", byte-identical) and gives Dari/Pashto the locale's own 24-hour clock via `Intl.DateTimeFormat(uiDateLocale(l), { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })` — fa-AF/ps-AF default to h23, so the explicit hourCycle only pins the default. Gregorian calendar + Latin digits come free from the same `u-ca-gregory-nu-latn` tag formatDate already uses (bare fa-AF would give the persian calendar + arabext digits). Trimmed-ICU safety needs no fallback: the worst case is still "15:20" in Latin digits, never a leaked "PM". Times are local wall-clock strings — departure is 15:20 where the bus leaves, never converted. `formatDuration(minutes, lang?)` mirrors it: EN "8h 20m", FA "8 ساعت 20 دقیقه", PS "8 ساعته 20 دقیقې" (Pashto counted forms, per the dictionaries; Dari/Pashto nouns don't inflect — Session 5). Both resolve the language via `activeUiLang()` like formatDate, so no call-site changes and no new dictionary keys. Census rule that found the last two leaks: grep for `toLocaleTimeString('en-US'` and hand-built `${pad(getHours())}` — any clock render that bypasses formatTime is a leak.
- CORRECTION to the session7 record above: the CompanyProfile route-row ArrowRight was recorded as fixed in session7; it was not (no flip class in the source). Fixed in session8 with `rtl-flip`. A log line is not proof — the gate's computed-transform probe is.
- Forward-cue arrow census: every `ArrowRight` usage must carry `rtl-flip` or `rtl:rotate-180` (grep proves it; import lines are the only exceptions). Plain icons take `.rtl-flip` (index.css: `[dir="rtl"] .rtl-flip { transform: scaleX(-1) }`); icons with a hover translate take the composed Tailwind pattern `rtl:rotate-180 rtl:group-hover:-translate-x-*` because .rtl-flip sets `transform` directly and would kill the hover motion.
- Rig: match the FULL button label in probes ('مشاهده مسیرها', not 'مسیرها' — the substring matches nav items first); when the target button nests inside another button, select the svg by its own class (svg.lucide-arrow-right), not the first svg in the subtree. fullPage screenshots render below-fold Reveal sections blank — scroll the real viewport with window.scrollTo for below-fold shots; scrollIntoView on a heading can be undone by the page's scroll handling.

## 2026-11-13 (session9) — bidi-isolated lists: seat numbers never reorder
- A comma-separated Latin-digit list inside an RTL sentence renders in visual order ("2, 1") because the commas/spaces are neutral and take the surrounding RTL direction. Rule: every seat list is an identity string — isolated, never reordered. On screen: wrap it in `<Ltr>` (`src/components/Ltr.tsx`, a plain `<span dir="ltr">` — the EnglishApp pattern); in plain text (share/SMS/.ics/i18n interpolation): `seatListPlain()` (`src/lib/bidi.ts`) wraps the list in LRI U+2066 … PDI U+2069 (W3C: isolates, never the legacy RLE/LRE embeddings). `seatList()` sorts ascending and joins with ', ' — every call site used to hand-roll `.join(', ')`, so the census rule is: grep for `seats.join` — the only survivors are the QR payload (machine string, byte-stable) and the helper itself. The QR payload, booking ref and phone numbers are the same class of value (identity strings, never reordered) — any new one gets the same treatment.
- CORRECTION to the session8 record: CompaniesPage's "nested button" does not exist — the card is the only `<button>` and viewRoutes is a `<span>`. Verify a claimed markup defect by grep before touching it.

## 2026-11-13 (session9) — fares are identity strings too: formatAFN isolates itself
- The same bidi rule as the seat list: "3,000 AFN" renders "AFN 3,000" in RTL (weak digit run + strong Latin code). The fix lives in formatAFN() itself — it returns the value wrapped in LRI U+2066 … PDI U+2069 — because all 43 call sites (JSX spans and t() interpolations) render through it, and a string helper has no element to put dir="ltr" on. The isolates are invisible and harmless in EN (an LTR run inside an LTR paragraph is a no-op) and in plain-text contexts. Any new "number + Latin unit" formatter gets the same treatment at its source; the Session 4 dir="ltr" rule stays the pattern for element-wrapped values (elevations). Proof rule for this class: measure glyph boxes (left of first digit < left of first letter), never trust innerText — innerText reports logical order, the eye sees visual order.
- Rig rule: a mock must carry the join keys the app groups by (booking_seats rows need booking_id or fetchBookings attaches nothing — the ticket page hides this because it queries seats directly). Never type invisible Unicode controls literally — use \u escapes and verify by codepoint (this session typed LRI/PDI and got U+2028/U+2029).

## 2026-11-14 — Dept G re-audit #2: phone numbers are identity strings too (N5)
- A phone number is an identity string like a seat list, a fare, or a ticket ref: it
  never reorders. A leading '+' is a NEUTRAL character — inside RTL prose it takes
  the surrounding direction and lands at the wrong end ("93700000000+"). Fix: every
  bare phone render goes inside <Ltr> (dir="ltr" isolates the run), and every tel
  <input> carries dir="ltr". Sites fixed in one sweep: TicketPage passenger phone +
  company-phone fallback; CompanyDashboard manifest line, sell-summary company phone,
  passengers-table phone cell, check-in result phone; CompanyProfile company phone +
  driver phone; tel inputs on Checkout, Auth sign-up, staff Sell. Gate: glyph-box
  probe — the '+' glyph's left edge must be LEFT of the first digit's (Session 9
  method, applied to phones).
- Re-audit classification rule (from SreekeshOkky/regress + AI-diff-analysis): a
  re-audit CLASSIFIES diffs — UNCHANGED / INTENTIONAL (re-baseline the shot) /
  REGRESSION (fix before deploy) / STANDING. A diff with no verdict is not a finding.
  A 1–2px scroll shift is noise (shift-tolerant comparison), not a regression.
- Rig rules added: (1) the staff role string is 'company_staff' — 'company' is not a
  role and silently hides the dashboard nav (the lesson was in the Session 6 note but
  the file was never fixed — fix the FILE, not just the note). (2) Mock booking_seats
  must be filtered by the requested booking_id (eq. and in.() both); a second mock
  booking needs its own seat row or its card renders a bare "Seats:". (3) Probes must
  select the ELEMENT THAT CARRIES THE STYLE — the F4 probe read the site header and
  reported identical values for two different companies. (4) clickText is
  case-sensitive: the label is 'Sign In', not 'Sign in' (same class as Session 9's
  'View ticket' lesson). (5) Seat holds persist across flows in one rig process —
  each flow that selects seats uses a distinct seat number.

## 2026-11-15 — real-URL routing: every page has an address
- The router is a two-way map, not a library: `routeToUrl(RouteState)` and `routeFromUrl(pathname, search)` in `src/lib/router.tsx`; `navigate()` is the single choke point, so every call site keeps working unchanged. `navigate` pushes history (skipping a push when the URL is already the target — no duplicate entries for re-searching the same trip); a `popstate` listener restores the page the URL names without pushing. The initial route is parsed from `window.location` at module load, so a refresh or a shared link lands on the page, not Home. View Transitions still wrap every change. Unknown or incomplete URLs fall back to Home (a mistyped shared link lands on a real page, never a dead end) — and the URL stays as typed (soft landing; assert the PAGE, not a '/' pathname).
- Slugs come from the English name (`citySlug`/`cityBySlug` in `src/lib/cities.ts`) — English names are the stable key everywhere (cityByName, routeFacts, STOP_NAMES). A route pair joins with '-' and splits by trying every hyphen split against the known 42 slugs — deterministic because all 42 slugs are unique and none is a prefix of another (the rig's static pre-flight proves both every run). Search state travels as query params (`/search?from=kabul&to=mazar-i-sharif&date=…&return=…&company=…&passengers=…`); ids (trips, bookings, companies) ride as path segments; a live UUID passes through a search param untouched when the id is not a fallback id.
- Cloudflare Pages SPA fallback (from GitHub research + live curl, 2026-11-15): Pages auto-detects SPAs — with NO top-level `404.html` in dist, any unrecognized path serves index.html with 200. Do NOT add a `/* /index.html 200` rule to `_redirects`: current Pages builds reject it as a redirect loop and ignore it. Never add a top-level 404.html either — it switches the native fallback off and every deep link 404s.
- Cache-poisoning guard (found live the same day): a missing `/assets/*.js` answered 200 HTML with `Cache-Control: public, max-age=31536000, immutable` — a stale index.html or a deploy-window request can cache HTML under a JS URL for a year and white-screen the app (two repos report this exact failure on Pages). Guard: `public/assets/404.html` — a missing asset must answer 404 (Pages forces no-store on 404s) instead of the shell. Verify after every deploy that a missing asset returns 404; if Pages ever stops honoring the file, remove the dead guard and record it.
- Deep-link search remap (`resolveCityId` in `src/lib/cities.ts`): a deep link — and every guide/route page — carries a built-in fallback id, while the live rows carry database UUIDs, and `fetchTrips` queries routes by city id, so a fallback id finds NO trips on the real database (this was also a latent live bug: guide-launched searches returned zero trips). SearchPage resolves both ids by English name once the live list lands (the HomePage line-336 pattern) and the fetch effect re-runs on the resolved ids. The rig mock proves it by filtering the routes table on the eq params like real PostgREST — fallback ids return nothing until the remap.
- Name prefill rule: a person's name NEVER comes from their email address. Checkout's passenger name and the company-profile review name used to prefill with `email.split('@')[0]` ("waliullahaziz786" would print on the ticket). Both now prefill from `user.user_metadata.full_name` (saved at signup) and stay empty when there is none — never the email prefix. Syncs when auth lands, never overwrites typing (touched flag). The phone field is deliberately NOT prefilled (PHONE NUMBER RULE).
- Rig rules added: (1) `waitForText` must cover h3 — 'Select your seats' and the search company name are h3s, and the first R4 run timed out on pages that had rendered fine. (2) A mock seat_holds GET must be STATEFUL (POST stores rows with expiry, GET returns them, DELETE clears) — the seat page pre-selects MY held seats, so a fixed hold for the picked seat makes the flow's click DESELECT it. (3) EN renders "7:00 AM", not "07:00" (Session 8's byte-identical EN clock) — wait for the rendered string. (4) A one-frame paint artifact (amber dot at the hero's top-left edge, seen once in the R1 screenshot) that does not reproduce in three fresh captures is a transient, not a defect — log it, don't chase it. (5) gzip sizes differ by the FILENAME in the gzip header — compare same-named files, or a 4-byte "change" is header noise (this session's CSS "growth" was exactly that).

## 2026-11-16 — Auth-link landings (return-to + token-arrival routing)
- **Rule: the OAuth response owns the URL, you own the route.** Supabase puts its tokens in the URL hash, and the dashboard allow-list only guarantees the bare origin as `redirectTo` — so the return address stays the origin and the route is remembered in sessionStorage (`raah:returnTo`) before the OAuth call, then restored when the session lands. This is the unanimous pattern across Supabase apps on GitHub (intelinside, cong-platform, ExtensionShield, neuronary — whose comment settles it: "a #route there would collide with the OAuth response; remember the route ourselves").
- **Land only on a token arrival, only once, only with a session.** The landing fires when the page load actually carried auth tokens (`#access_token` or `?code=`) AND a session is present, guarded to run once per load (getSession and onAuthStateChange can fire in either order by flow). A plain reload with a session never moves the passenger; a password/OTP sign-in (no tokens in the URL) leaves the page's own navigation in charge.
- **Recovery is a different arrival, never the bookings landing.** A `type=recovery` token arrival goes to the set-new-password form, not to the passenger's bookings — the two landings must be distinguished by the token `type`, not just by "a session appeared".
- **Consume the return-to only on a token arrival.** A stale value from an abandoned OAuth attempt must never fire on a later ordinary sign-in. Validate on read (same-origin path only) and map auth-page targets to the user's own page (AuthPage bounces a signed-in user off sign-in/sign-up anyway).
- **Booking rule for the default landing:** after sign-in, a reservation service shows your reservations, not the marketing homepage (DeepSync's first-screen rule: if everyone clicks away to the same page, that page should be the landing). RAAH's default is My Bookings.
- **Rig rule: a bare token hash with no seeded session still creates a session** — the hash IS the session for supabase-js. The real no-session case is an error/denied link (`#error=access_denied`), not a token hash. And a recovery arrival DOES fire PASSWORD_RECOVERY in the rig (mocked auth) — assert the form, not the home page.

## 2026-11-17 — Server-side booking creation (migration 013, preparatory)
- **The price must not exist as a parameter.** A SECURITY DEFINER function that takes a total and "validates" it can still be lied to; the function that takes NO price and reads the fare from the locked trip row cannot. Flight (duc150905/Flight) compares client quote vs server quote and rejects on mismatch; RAAH's fare is one number on the trip row, so comparison adds an attacker-controlled parameter for zero benefit — recompute, don't compare. The receipt returns the server's total and the client displays THAT (never its own math) — the honest version of "the first price is the price you pay" (CMA/Trainline drip-pricing rule).
- **Lock the inventory row, then read the price.** `SELECT ... FROM trips WHERE id = ... FOR UPDATE` serializes concurrent bookings for that trip; the fare read and the seat checks below cannot race. One trip per booking means no lock-order table to maintain (Flight locks instances/fares/seats in id order for the same reason).
- **Idempotency belongs in the function.** `pg_advisory_xact_lock(hashtextextended(uid || ':' || key))` + a stored `(user_id, idempotency_key)` unique index; a retry returns the original receipt, a replay with different contents raises `booking.requestConflict`. This also fixes the live double-tap/retry duplicate-booking weakness (today the seat UNIQUE only saves the seats, not the booking row).
- **NULL is not false — the office-sale bug.** `NOT (company_id = my_company_id() OR is_admin())` silently passes when `my_company_id()` is NULL (a passenger): `NULL = x` is NULL, `NULL OR false` is NULL, `IF NULL` is false. The harness caught a passenger making a paid office sale. Rule: every boolean gate over a nullable helper uses `IS NOT DISTINCT FROM` (or an explicit `IS NULL` branch) — never `=`/`<>` on a value that can be NULL. Same trap in `NOT IN` lists: a NULL channel/method passes a `NOT IN` check silently; validate NULLs explicitly first. Audit every `IF` over a nullable expression the same way.
- **Close the direct path in the same migration.** Dropping the `insert_own_bookings` policy + revoking INSERT for `authenticated` is what makes the function the fix; without it a direct API caller still books at any total ≥ 0. Consequence: the migration and the wired client are ONE atomic deploy — applying either half alone breaks booking. The migration header says so in capitals.
- **Short machine error codes, mapped client-side.** `booking.authRequired` / `.invalid` / `.tripUnavailable` / `.seatTaken` / `.notStaff` / `.requestConflict` / `.inventoryChanged` (the last for 23505/40001/40P01/55P03) — the client maps them through `friendlyError`, so a passenger never sees raw SQL text (the F1 rule).
- **PGlite proof lessons:** (1) `db.query()` rejects multi-statement SQL ("cannot insert multiple commands into a prepared statement") — migrations go through `db.exec()`. (2) The `auth.users` stub needs every column a trigger reads — `raw_user_meta_data jsonb` for the 007 signup trigger, which auto-creates profile rows on user insert (seed with metadata, then UPDATE roles — never INSERT profiles that already exist). (3) `count(*)` comes back as a JS number in PGlite, not a string — compare with `Number(...) === n`. (4) A hold's expiry cannot be faked by UPDATE — the 010 CHECK (`expires_at > created_at`) forbids a past expiry; simulate an elapsed hold with `SET session_replication_role = 'replica'` (disables the clamp trigger) and a backdated created_at/expires_at pair.

## 2026-11-18 — Accessibility layer in the re-audit (axe-core + keyboard walk)
- **axe-core is a rig dependency, never a shipped one.** `shots-cache/axe-core.min.js` (v4.10.3, MPL 2.0) is injected per page with `page.addScriptTag({content})`, then `axe.run(document, {runOnly: {type: 'tag', values: ['wcag2a','wcag2aa']}})`. The pattern is pamelafox/axe-playwright-python's `axe.run(page)` in puppeteer form. No Playwright migration, no new npm dep in the app. Run it on the same pages the screenshot sweep covers, so every violation has a shot to look at.
- **Automated scans are the floor (~30–40%), not the ceiling.** Every guide says so (A11Y Project checklist, manifest.ly pre-release template, Human Standards). The manual half is a keyboard-only walk: Tab through the primary flow, Shift+Tab back, Enter/Space to activate, Escape to dismiss. A stop counts only if the focus ring is VISIBLE (computed outline-style/width or a box-shadow ring — `:focus-visible` ≥3:1, the Session color4 baseline) and focus never lands on `document.body` mid-flow (a lost-focus stop is a bug, not a pass).
- **Classify every axe violation, don't just count them.** Verdicts: REAL (fix before deploy — a primary-flow AA failure gates the release, per the manifest.ly triage rule), INTENTIONAL (a documented design-token choice, e.g. a muted tone that passes AA for its size/role — re-measure before claiming it), FALSE POSITIVE (mock data, e.g. a test company name or a decorative element axe flags because the rig's mock lacks an alt the real data has). A violation with no verdict is not a finding — same rule as the visual diffs since audit 2.
- **Triage by flow, not by count.** An AA failure on sign-up / search / seats / checkout (the booking flow) blocks; the same class of issue on a secondary page (About, legal) goes on the backlog with a target date. Zero violations on a page is not a claim of "accessible" — it is a claim of "no automated findings on this page today".
- **Rig rule: inject axe AFTER the page settles.** `addScriptTag` on a page still running Reveal animations can catch elements mid-transition and report stale targets; the rig screenshots first, waits, then scans. And axe's `color-contrast` rule needs the real computed background — a scan run while a skeleton is showing reports the skeleton's colours, not the page's.

## 2026-11-19 — Search filter honesty (single-price rule + track bounds)
- **A filter control that cannot filter is a lie, not a decoration.** When every result shares one fare, the price slider's only possible effect is harm: its track spanned 0–10,000 whatever the data was, so dragging below the fare emptied the whole list. Rule (Pixso slider guide + WooCommerce single-price rule + RAAH's own Bus Type precedent of hiding a filter section when it cannot filter): when min == max, state the one price and render no slider; when fares differ, the slider stays. The fare shown comes from the DATA (the tab's trips), never from the filter state — a stale `priceRange` from the other tab must never mislabel it. The filter predicate itself is untouched.
- **Track bounds are the data bounds.** Pixso: "define the range before styling the track" — its example track runs exactly min–max of the data. RAAH's old track (0–10,000) put the thumb at ~20% for the maximum value: the visual position lied about the value. Clamp `min`/`max` to the tab's fares; keep the 0–10,000 fallback only for the empty-list case (the slider still renders then). The gate probes the DOM values (`input.min`/`max`/`value`), not the pixels.
- **The plural family has stragglers — sweep it, don't spot-fix it.** Session 5's `plural()` covers the count-key family, but two call sites still used plain `t()` with a bare plural noun: `results.tripsCount` ("1 of 1 trips") and the Home passenger button ("1 Passengers"). Both are fixed now (new `tripsCount.one` key × 3; `search.passengers.one` already existed — the call site just never used `plural()`). Rule: a count + noun rendering must go through `plural()`; when adding a count label, grep the family for plain-`t()` stragglers first. NOTE: a key's `.one` variant can pre-exist while the call site ignores it — check the call site, not just the dictionary. (Also: an edit that adds a `.one` key which already exists produces a TS1117 duplicate-property error — typecheck catches it, but grep the key first.)
- **FA/PS `.one` keys are parity-only.** `plural()` picks `.one` only when `lang === 'en'` — FA/PS `.one` keys are never rendered; they exist so the key-set parity diff stays empty. Their values copy the base key verbatim (Session 5 convention). Do not "fix" FA/PS wording through `.one` keys — it would be dead text.
- **Rig rule: reset module-level mock state per flow.** `currentProfile` persisted across flows, so an admin flow leaked its role into the next flow's home shot (extra admin nav icons, misread at first as a product change). `newPage` now defaults the profile to passenger whenever the flow does not name a role. Same class as the stateful seat_holds lesson: any module-level mock variable needs an explicit reset, or a later flow silently tests the wrong state.
- **Rig rule: assert what the page renders, not what you assume it renders.** The first F6 run waited for the booking ref on the Tracking page — the page never shows a ref (its h1 is "Journey Status"). Same class as audit-3's "nav not found" (wrong role string) and Session 12's "assert the booking CARD, not the heading". Read the page source for the wait string before writing the flow.

## 2026-11-20 — Dari wording pass (counted nouns + fa-AF date order)
- **Persian counted nouns are always singular — the base key, not the `.one` key.** The Session 5 comment said "Dari/Pashto nouns do not change with number" and froze FA base keys in the PLURAL form ('مسافران'). That was backwards: the rule is that a noun after a number NEVER takes the plural marker (سه کتاب, never سه کتاب‌ها — learnpersianonline, UT Austin Persian Online, DOAJ number-phrase paper, GNU gettext trans-fa thread: "Nouns followed by a number are never different"). So a counted FA base key must itself be singular ('مسافر'), with the `.one` twin carrying the same word. The `.one`-only-for-EN mechanic is unchanged; the correction is in the BASE value. Counted uses and bare labels must be DIFFERENT keys when they disagree: `search.passengers` ('مسافران') stays for the popover heading + Passengers tab (bare category labels, plural correct), while counted uses go through the new `search.passengersCount` (FA 'مسافر'). Alibaba.ir does exactly this split: the selector is labelled "تعداد مسافران" (the count), the count phrase is number + singular, category uses stay plural ("جنسیت مسافران").
- **Stat labels are counted units, not headings.** A stat card's label is the unit of the big number above it — the code proves it, because EN inflects these labels via `plural()` + `.one`. So FA stat labels singularise too: companiesStat 'شرکت', passengersServed 'مسافر خدمت‌گرفته', statActiveBookings 'رزرو فعال', statTripsToday 'سفر امروز'. Exception that proves the rule: `admin.totalBookings` stays 'مجموع رزروها' — the plural is governed by مجموع ("total OF bookings"), not by the displayed number, and the key is also used as a bare label via plain `t()` (AdminDashboardPage:228). A key shared between a counted use and a bare use needs splitting (see `search.passengers` above), not a coin flip.
- **ICU's fa-AF SHORT-month pattern is month-first — compose FA dates by hand.** `toLocaleDateString('fa-AF-u-ca-gregory-nu-latn', {weekday:'short', month:'short', day:'numeric'})` gives "شنبه، نومبر 21" (month before day). But fa-IR short gives "21 نوامبر" and fa-AF LONG gives "شنبه 21 نومبر" — day-first in both, which is the Persian convention. Only the fa-AF short pattern is the outlier. Fix: `formatToParts` + hand-compose `${weekday}، ${day} ${month}` (same shape as the existing PS hand fallback). The month SPELLING (نوامبر vs نومبر) varies by ICU version — assert the ORDER in the rig (`/21\s*(نوامبر|نومبر)/` and not the reverse), never the spelling. PS dates are NOT touched: PS numeral/date agreement is flagged for a native-speaker check (Ayaan), not guessed at — same as the PS 'مسافر' vs 'مسافرین' counted-phrase question.
- **Rig rule: exact-element label assertions on dashboards.** A body-wide `!t.includes('شرکت‌ها')` fails on the admin page because 'شرکت‌های برتر بر اساس درآمد' also renders there ('شرکت‌های' contains 'شرکت‌ها' as a substring). Assert on elements whose trimmed textContent EQUALS the label (`hasExactLabel`), the same trap class as the audit-3 amber probe (mock returned the wrong company). And: the company-dashboard nav must be CLICKED — a staff profile lands on Home, not the dashboard; waiting for the dashboard heading without the click passes vacuously because the nav item itself contains the text.

## 2026-11-21 — The date echo (native input + localized print-back)
- **A native date input's display belongs to the OS, not the page.** Chrome docs: "Web authors have no way to change the date format" — the format comes from the operating system's setting; the value is always yyyy-mm-dd. Formgong (Nov 2026, tested): "If you need dd/mm/yyyy on screen for everyone, show it next to the field." So the fix for a Latin "11/20/2026" on a Dari page is never a `lang` attribute or CSS — it is an echo printed next to the field in the passenger's own words.
- **Display Jalali, store Gregorian — the regional consensus.** react-multi-date-picker (996 stars) and darvix-persian-date-kit both state it as their first line: the picker displays Jalali, the value stays Gregorian. RAAH already stores Gregorian everywhere (trips, bookings, DB); the echo keeps that split — the Shamsi twin is a display line, never a second source of truth.
- **Echo = the proven stack, packaged.** BookingsPage already stacks `formatDate + ShamsiLine + RelativeDayLine` under a trip date; Checkout/Search/Ticket use the same pieces. `DateEcho` (components/ui.tsx) is that stack under a date *input*: localized Gregorian with weekday (EN gains a weekday the native control never shows), Shamsi twin in FA/PS, relative word within 7 days. No new i18n keys — all three pieces are dictionary/Intl-backed, so trimmed-ICU Android builds cannot fall back to English. Renders nothing when the field is empty. Display-only: no value, validation, navigation or booking logic changes.
- **A full Jalali picker is a step of its own, not a tiny fix.** Calendar grid + keyboard handling + RTL + a new dependency, fighting the native mobile picker (the best date UI on a cheap Android). Do not smuggle it into an echo session; propose it separately if Ayaan ever wants the calendar itself in Shamsi.

## 2026-11-22 — Re-audit discipline: expiring HOLD verdicts + wcag21aa queued
- **A HOLD verdict expires after three sweeps without a fresh probe.** From GG-25/axebudget (\"freezes existing WCAG violations into an expiring debt ledger and fails CI only on new violations or budget overruns\"): a frozen verdict is a debt with a deadline, not a permanent pass. RAAH's audit ledger already freezes findings with verdicts; the new rule is that any finding not re-probed in three consecutive sweeps must be re-probed before it can be claimed HOLD again. Re-audit #4 re-baselines the whole ledger by re-probing everything — the next sweeps may skip a finding for at most two runs.
- **Full visual regression is a nightly-shape pass, not a per-change gate.** From stacklesson.com's visual/a11y strategy: snapshot components, not full pages, for low maintenance; run the full pass nightly; block only on critical/serious. RAAH's manifest + mocked fixtures (cities/trips/bookings stabilised per flow) is exactly the fixture discipline the guide asks for — the mock is what makes the same shot comparable sweep to sweep. The gate stays: axe critical/serious on a primary flow blocks; secondary-page findings go on the backlog.
- **The E2E axe layer should grow to wcag21aa — queued, not smuggled.** frontend.beauty's CI layers run wcag2a+wcag2aa+wcag21aa; RAAH's rig runs wcag2a+wcag2aa only. wcag21aa adds 2.1 criteria (reflow, non-text contrast, orientation) that the current sweep cannot see. Adding a tag changes the baseline, so it is a separate sweep decision, not a line slipped into this one.
- **A remediation gate re-scans; it never trusts the fix's own report.** From web-accessibility-a11y.com: the gate \"re-scans rather than trusting the transform's own report of success\". Same as RAAH's standing rule — FIXED needs a probe measurement + a screenshot in the sweep that claims it, never the builder's word in the session that made it.

## 2026-11-23 — The echo belongs on staff forms too (TimeEcho)
- **A native `<input type="time">` is OS-owned exactly like `type="date"`.** Formgong (Nov 2026, tested): the value is always HH:MM, the display is the operating system's. So a staff member on a US-locale phone sees "08:00 AM" on a Dari page, and no `lang` attribute or CSS changes it. The fix is the same print-back as DateEcho: a `TimeEcho` under the input, rendering `formatTime` (EN keeps "8:00 AM"; FA/PS get the pinned 24-hour "08:00" — the regional convention, stated outright by hesabyar's `updateClock` comment: "Time always 24h latin digits (unchanged by language)"). No new keys, no new pattern, no new dependency; renders nothing when the field is empty.
- **Staff tools print the Jalali twin too.** Yaldashafaq123/school-management-system (Afghan school HR attendance, staff-facing) converts to Jalaali for its staff and carries the comment `"fa-IR-u-ca-persian" isn't guaranteed`, so it uses `formatToParts` + a manual Gregorian→Jalali fallback — the same defensive shape as RAAH's ShamsiLine, independently arrived at. The lesson: the echo is not a passenger nicety; anyone reading a date on an Afghan phone in Dari/Pashto needs the same print-back. After this session every native date/time input in the app has an echo (Home ×2, Company Profile ×1, staff trip form ×2) — grep `type="date"` / `type="time"` to prove coverage when adding a new one.
- **A closed `<select>` proves nothing about its options.** The Sell/Passengers trip selects show "Choose a trip..." while closed — that is the placeholder, not an empty list. The options (`upcomingTrips`, active + future) are in the DOM. Before claiming an empty select, probe `select.options.length` or open it; a screenshot of a closed select is not evidence either way. Same class as the "assert what the page renders" rig rule.
- **Rig rule: `pkill -f` on a preview command line SIGTERMs your own shell.** The pattern matches the shell's own command string. Kill a preview by port (`fuser -k 4341/tcp`) or by exact PID, never by a `pkill -f` pattern that appears in your own command line (re-learned 2026-11-23; first recorded 2026-11-19).

## 2026-11-24 — Honest ratings: no number without a review
- **A seeded default rating is an invented number.** `companies.rating DEFAULT 4.0` meant every company was born rated 4.0, and `fetchCompany`'s `reviews.length > 0 ? mean : company.rating` fallback printed that seed beside "0 reviews". Rule: a displayed rating is the mean of real review rows when `review_count > 0`; with 0 reviews the surface shows "New" (EN "New", FA «جدید», PS «نوی») — no stars, no number. A 0.0 fallback is worse than no number: five empty stars read as "rated zero".
- **The count must travel with the average.** List/search surfaces showed the seed because `fetchCompanies`/`enrichTrips` never loaded review counts. Fix at the fetch layer, not the page: one extra `reviews` SELECT (company_id + rating, grouped client-side) per loader, attaching `review_count` + `avg_rating` to every company object. Any surface that can show a rating must receive both fields; a `reviewCount` of `undefined` (a caller that forgot the stats) renders "New" — fail honest, never fail invented.
- **Sort keys must encode "unrated", not "4.0".** The Search "sort by rating" comparator ranked an unreviewed company as a 4.0. Unrated sorts last with key −1 (below every real 1–5 average); two unrated companies compare equal and keep their time order.
- **Averages average the rated only.** The Admin platform average divided the sum of stored seeds by all companies. It now averages `avg_rating` over companies with `review_count > 0`; with none rated it shows "–", the app's existing missing-value mark (same as fleet_size `?? '-'`).
- **Threshold choice, on record:** Airbnb waits for 3 ratings before showing stars; RAAH shows at ≥1, because RAAH reviews are one-per-user-per-company (migration 010) and the count is always printed beside the number ("4.5 · 2 reviews") — the count is what keeps a 1-review 5.0 honest. If fake-review risk ever appears, revisit the threshold, not the rule.
- **Migration 014 pattern (preparatory, like 013):** `rating` drops its default and NOT NULL, unreviewed rows backfill to NULL. The client never depends on the migration — display derives from review rows either way — so the migration can land later without a client change. Never delete the column in the same step as the display fix: the column may still be referenced by old SQL/admin flows; removal is a separate cleanup after 014 is applied and verified.
- **Rig rule: parse PostgREST filters from the decoded value, never from `u.search`.** supabase-js percent-encodes the filter (`company_id=in.%28co1%2Cco2%29`), so a regex on `u.search` for literal `(` / `,` never matches. `u.searchParams.get()` returns the decoded value (`in.(co1,co2)`) — parse that. (Caught 2026-11-24: the old regex silently returned null and the mock answered unfiltered, which hid the bug until the grouping saved it.)
- **Rig rule: a mock table handler must honour eq. vs in.(...) shapes.** PostgREST returns a single object for `eq.` and an array for `in.(...)`. Returning one object for an in-list throws inside `fetchBookings`/`enrichTrips` (`.map` on a plain object) and kills admin/staff/search loads with a blank page — three flows failed at once on 2026-11-24 before the mock was fixed. The product was fine; the mock was not.
- **Rig rule: probe the card, not the smallest div holding the name.** On Home the name + established-year div holds the name but not the rating row, so a smallest-container probe asserts against a fragment. Find the name element, take `closest('.card')`, probe that. Same class as the audit-3 amber probe (wrong element) and the Session 5 smallest-div lesson.
- **Rig rule: assert what the surface shows, not the number behind it.** Companies cards show stars only (no numeric value), so a rated card has no "4.5" string anywhere — assert the filled-star count (`svg.text-amber-400`, 5 for a 4.5 average) instead of the number. The first cycle5s2 run failed F1/F5 on exactly this.

## 2026-11-25 — WCAG 2.1 AA sweep: one shared tag set + the two manual halves
- The axe tag list lives in ONE place now: `shots-cache/axe21.mjs` exports
  `AXE_TAGS_21AA = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']` and
  `axeScan21(page, name)`. Every rig that scans accessibility imports it —
  no more inline tag lists that drift, and no silent class ever goes
  unevaluated again (the 2.1 class was never evaluated before this step
  because the old inline list stopped at 2.0). The rule: a tag set grows
  only by a named step (wcag22aa is a separate future step, never smuggled
  into a 2.1 change).
- Axe cannot check all of 2.1 AA. The sweep carries the two manual halves
  beside the automated run: (1) REFLOW 1.4.10 — a 320px viewport probe
  (the smallest Afghan phone is the reference width, not 390): page
  overflowX must be 0 and the primary control must sit inside the
  viewport; (2) NON-TEXT CONTRAST 1.4.11 — measure UI-component boundaries
  as WCAG contrast ratios in the page (relative-luminance formula, 3:1
  floor for a boundary); the seat map is the surface where it matters,
  and state must differ by more than hue (selected = filled + white text
  + shadow, held = amber tint, booked = greyed, number always present).
- TEXT SPACING 1.4.12 probe: inject the WCAG override values
  (line-height 1.5, letter-spacing 0.12em, word-spacing 0.16em, paragraph
  margin 2em) and prove no content is lost — overflowX 0 and the primary
  CTA fully visible. A page that survives the override survives a user's
  own stylesheet.
- Rig lesson: a backgrounded `vite preview` started with plain `&` dies
  when the exec session ends — start it with `setsid nohup ... < /dev/null`
  so the preview outlives the shell that launched it.

## 2026-11-26 — Responsive images at scale (research takeaway, queued — NOT shipped)
- **Native `loading="lazy"` is the whole lazy-loading story for `<img>`.** From verlok/vanilla-lazyload (the canonical lazy-load library, read in full): its `use_native` hybrid mode hands lazy loading to the browser when available. RAAH already does this on world images (bits.tsx) with zero JS — do NOT adopt a lazy-load library to solve a solved problem.
- **`sizes` belongs in the markup, never set by JavaScript.** vanilla-lazyload deliberately does NOT auto-derive `sizes` from CSS: "the sizes attribute is useful to eagerly load responsive images when it's expressed in the markup, not when it's set by javascript." When RAAH adds responsive heroes, the `sizes` value ships in the JSX, computed from the layout, not measured at runtime.
- **The gap this sweep measures:** world images have loading="lazy" but NO srcset/sizes, NO decoding="async", NO width/height attributes. The two honest tiers (card ≤60 KB, hero ≤150 KB) exist as separate files, but a 390px phone downloads the same hero file as a desktop. Queued adaptation: a 640w hero variant per story served via srcset+sizes. Measure first (the audit5 imgbytes probe records per-page image bytes at 390px), then build.
- **Design-stream caution:** the museum-efficiency search surface was mostly content-farm copy with unverified percentages — not cited as evidence. The one checkable signal: the Met Open Access progressive-enhancement archetype (semantic HTML + responsive images first; WebGL only when motion is OK and hardwareConcurrency > 4; strict lazy on offscreen exhibits; a manual low-bandwidth toggle). RAAH already does the first two halves.

## 2026-11-26 — Rig: live-site audits through the egress relay
- **Chromium cannot use the VM egress proxy directly.** The proxy requires Proxy-Authorization on CONNECT, which Chromium sends only after a 407 — and this proxy answers an unauthenticated CONNECT with a non-tunnel response, so Chromium dies with ERR_TUNNEL_CONNECTION_FAILED (curl works because it sends auth preemptively). Fix: `shots-cache/egress-relay.mjs` — a dependency-free Node relay on 127.0.0.1:18081 that injects Proxy-Authorization from the environment and pipes the tunnel. Credentials are read from env at runtime, never written to disk. The rig launches with `--proxy-server=http://127.0.0.1:18081`. Start the relay BEFORE the rig and verify with `curl -x http://127.0.0.1:18081 https://raah.dpdns.org/` (expect 200).
- **The relay's plain-HTTP handler must never set a Host header against the proxy authority.** Node throws ERR_INVALID_ARG_VALUE and the whole relay process dies — the first version died on Chrome's component-update ping (clients2.google.com). Plain HTTP now gets a clean 404; CONNECT tunnels carry all real traffic.
- **`/tmp` does NOT persist across exec sessions in this environment.** Two files vanished between calls. Rig logs, probes and results live in `~/workspace/shots-cache/` (or the goal hidden_files), never /tmp.
- **A backgrounded `vite preview` started with plain `&` dies with its shell — and so does any `setsid nohup` child of an exec session that gets interrupted.** Start long-lived helpers with `setsid nohup ... < /dev/null` and verify the PID is alive in a LATER exec call before depending on it.
- **Probe the echo, not the input's parent.** DateEcho/TimeEcho sit BESIDE the input's wrapper, not inside it: on Home the input is inside `div.relative` (icon + input) and DateEcho is the field container's direct span child; on the staff form there is no relative wrapper and the echo is the input's own parent's direct span child. The audit4 probe read `inp.parentElement` spans and always returned '' — the lesson ("DateEcho is the input wrapper's NEXT sibling") was recorded but never applied to the probe. The audit5 probe tries the parent first, then the grandparent, and asserts non-empty text.

## 2026-11-27 — Dense-header rule + rig mock-session rule
- **Dense-header rule (N6 fix shape).** When a header overflows at one breakpoint, demote the recoverable identity text, never the action: the account email hides below 2xl (avatar + profile surface still carry the identity); Sign Out keeps its label. Precedent: Session 6's `dense` nav items (labels icon-only until 2xl). Research backing: "labels can be shortened — but the full meaning must be recoverable" (responsive-paradigms). The fix must be proven by probe measurement at 1280/1440 across roles, never by eyeballing the class change.
- **Rig mock session MUST carry `expires_at`.** A rig session object without `expires_at` is treated as expired by supabase-js: it attempts a refresh with the fake refresh token, the mock 401s it, and the session is dropped — the rig then falsely "proves" the app is signed out (this session burned three runs before the diff found it). Never hand-write the mock session: copy gate2's literal (`access_token`, `refresh_token: jwt + '-refresh-token'`, `expires_at: now+3600`, `expires_in: 3600`, full user object). Bisect rule, relearned: when a rig fails and the reference rig passes, diff the harness files before theorizing about the product.
- **A screenshot "missing logo" is a claim, not a finding.** The 1280px screenshots looked logo-less at thumbnail scale; the DOM probe showed `/logo-mark.webp` loaded (natural 200×160, visible ~46px) and a pixel-brightness check confirmed the bright mark is in the frame. Verify with a probe before reporting a visual absence.

## 2026-11-28 — Header identity demotion + row-action nowrap (N6 / Cancel-trip)
- **The email is the demotable identity piece in a header.** Precedent read in full (the-evolution-of-todo Header.tsx): the author deliberately switched the header identity from userEmail to userName — avatar + short name carry identity; the long email string is what breaks the cluster at tight breakpoints. RAAH's rule: demote the email a breakpoint (xl → 2xl), never the action (Sign Out keeps its label); the full email stays recoverable in the account menu and on the profile surface ("full meaning recoverable"). Prove with probe measurement at 1280/1440/1536 across roles, never by eyeballing the class.
- **Row-action buttons get `whitespace-nowrap` — the documented answer.** copyprogramming 2026 best practices ("vertical-align: middle and white-space: nowrap to prevent text wrapping") and the DataTables forum answer agree: nowrap on the action column keeps one-line buttons. Guard (KnowNote): never force nowrap onto a FIXED-width label (it clips) — the RAAH Cancel-trip button is not fixed-width; verify EN/FA/PS at 390px (Pashto is the longest label) and widen the action cell if nowrap crowds the row instead of shrinking the label. The 44px touch target is preserved by the nowrap (height unchanged).

## 2026-11-29 — Header reveals are measured, never defaulted (N7 research)
- **Pick a reveal breakpoint from the measured failing width, never from the default scale.** OpenConstructionERP's SupportUsButton (read in full): a labelled header button pushed the page to 1307px at a 1280 viewport (1401px in Uzbek); the fix gates the label behind `hidden 2xl:inline-flex` with an icon-only twin, and the author's comment records WHY 2xl: "xl is 1280 exactly, the width that fails." RAAH's N7 failing widths were 1536 AND 1750, so 2xl (1536) was itself a failing width — the reveal would have had to sit past 1750. Rule: the breakpoint follows the measurement; a framework default is not evidence it fits.
- **Staggered reveals by priority (stylekit header.tsx).** Different chrome pieces return at different breakpoints (search label at xl, the kbd hint only at 2xl). Never reveal two header groups on the same breakpoint — that is exactly how N7's pile-up happened (three dense labels + the email all returning at 2xl).
- **Demoted labels survive as title/tooltip (mastra DataListTopCellSmart).** The long/short swap keeps the full text reachable via tooltip; RAAH's dense nav buttons already carry `title={item.label}` — check that on every future demotion.
- **Removal beats staggering.** N7's actual end: the Big Change Wave A1 moved the dashboards into the account menu and the email out of the header entirely, so the 2xl band has only ONE reveal left (the world label) and the header is capped at max-w-7xl — verified overflowX 0 at 1280/1440/1536/1750/1920 in EN/FA/PS. When a header is crowded, removing a group from the row is a stronger fix than re-timing its reveal.

## 2026-11-29 — One-line trust lines: measure the string, don't guess the wrap
- **A hero trust line that wraps to 2 lines at 390px reads as a clipped sentence on first paint** (the second line hides behind the fixed bottom nav — measured: EN line 764–806 vs nav top 780; FA fully hidden). The fix is a wording trim measured in the real container, not a spacing hack: inject the candidate string into a hidden span with the paragraph's computed font and compare against the available width (358px − icon). Trimmed `hero.cashLine` (drop "the company" / "شرکت" / "د شرکت"): EN 354→299px, FA 356→316px, PS 358→308px — one line in all three languages with 22–39px spare.
- **Do NOT chase a fold straddle with spacing trims.** The remaining FA gap (line 26px under the nav at 390×844) comes from the taller FA hero stack (3-line Shamsi date echo); buying it back would mean touching 5 hero spacings and fighting the deliberate S6-14/B-01 fold budget, and it would still fail on shorter phones. Logged as a fold-budget item for the next hero pass instead.

## 2026-11-30 — The fold reserve rule (hero fold pass)
- **Budget a hero by subtraction from the viewport, never by content height.** Truella/prep: `min-height: 100dvh` with the fixed nav cleared by explicit top padding. RAAH's form: hero budget = viewport − header − bottom nav − reserve, and the reserve is a measured number in the budget, not something content discovers by overflowing.
- **The reserve is nav-height + ~16px, sized for the tallest language.** redive_linebot (LIFF phone-first pages): "the main area reserves that height plus 16px so the last block is never covered." RAAH's 2026-11-30 pass targets cash bottom ≥8px above the nav top in Dari (the tallest stack — 3-line Shamsi echo), which also clears English by 31px and Pashto by 53px. A fold gate that passes in English only is not a pass.
- **One token for nav height (queued, not built).** SaltNet: keep overlays aligned with `--nav-bar-height` + `--nav-bar-padding-bottom` (safe-area aware) instead of fixed offsets, so a nav-height change can never silently re-break the fold. RAAH's nav height is still a measured constant in the rigs; the token is a future step.
- **100vh is broken for fold budgets by design** (iPhone 15: 100vh = 852px, ~745px actually visible with toolbars — ~100px silently off-screen). `svh` is the fold-budget ceiling; `dvh` reflows as chrome collapses and moves the CTA. The old JS `--vh` hack is superseded; no JS measurement for a static fold budget.
- **Trust belongs just above the CTA (queued alternative).** Airbnb puts trust inline on the card at the decision point; PRYDE puts price/cancellation terms just above the CTA. Moving RAAH's cashLine inside the search card above the Search button would reclaim its full 37px from the hero stack — but it drops the Search button ~29px in Dari (751 → ~780, onto the nav), breaking the S6-14 promise. It is a design-pass candidate, not a spacing fix: only with the button position re-gated.
- **A deferred "don't hack at it" note is not a ban on the deliberate pass.** The 2026-11-29 TECHNIQUES entry ("Do NOT chase a fold straddle with spacing trims") was against ad-hoc hacking at the S6-14/B-01 budget; the 2026-11-30 pass IS the deliberate budget revision that note deferred to — per-element measurement before and after, a stated reserve target, and no type-size/tracking change for any script. The distinction matters: measured revision, not a hack.
- **A mock's wrong field name prints "NaN AFN" — check the column before reporting a price bug.** The funnel rig's booking mock used `total_price`; the real column is `total_amount` (NOT NULL, migration 001). `formatAFN(undefined)` renders NaN. When a mocked price reads NaN, verify the field against the migration first.

## 2026-12-01 — Per-story JSON split (first-story-weight Step 1)
- **A story read should download the story, not its section.** One story body is ~3–4 KB gz; its section JS module was 191–285 KB gz. Split: a build-time generator (`scripts/story-data.mjs`) writes one `public/world/data/<slug>.json` per story from the section modules (esbuild-bundle a temp entry, run it in Node, emit + read-back-verify each file), and the page fetches exactly one JSON (`src/lib/world/storyData.ts`, `fetchStoryBody` — never throws, checks `response.ok` AND a JSON content-type). The slug is validated against the card index first, so an unknown slug never fetches. Prebuild runs the generator; `predev` runs it too for dev parity (files persist on disk after first generation). Result: 301 JSONs, 3.2 MB total, avg 10.7 KB; 0 `stories-*.js` chunks in dist; index gz flat (170,904 B vs 170,917 B live baseline).
- **A generator that writes content gets a structural gate, not a prayer.** `story-data.mjs` fails the build on duplicate slug, missing slug, no sections, no facts, no recorded sources, non-array credits/related — and verifies every file by read-back/parse/slug check. It wipes the output dir first (no orphan JSONs) and REPORTS card-index reconciliation, never silently fixes it. Two generator lessons: (1) never print a ~3 MB bundle dump to stdout — `execFileSync`'s 1 MB buffer dies ENOBUFS; write it to a temp file; (2) a gate that fires on shipped data is a content finding, not a reason to relax the gate silently — the "exactly three facts" rule caught 10 real shipped stories with 1–2 facts (e.g. `logar-onions` has 2), so the rule became "non-empty" and the 10 are a warning for the content queue.
- **Service-worker rules for JSON data (from the GitHub research).** Never precache `.json` (the cautionary tale: a precached `seed.json` that never updates); denylist `/data/` from `navigateFallback`; JSONs go to the network with the route's revalidation default (here `/world/` 4h). Verify by parsing the built `sw.js`, not by reading the config — the config is a claim, the manifest is the fact. Content-hashed filenames were considered and REJECTED as over-engineering for data that changes rarely; the 4h must-revalidate window is the staleness mitigation. Hover/scroll prefetch was considered and REJECTED — desktop-hover only, touch never prefetches paid data.
- **Generated data is not hosted media — keep it out of the media census.** `WORLD_MEDIA_BYTES` rides in the index chunk, so every byte counted by the media walk re-hashes the 171 KB gz index chunk for returning visitors. `scripts/world-stats.mjs` now skips `public/world/data` (with a comment saying why). The story-edit half of the index-churn problem is fixed; media changes still churn it (see the non-determinism note below).
- **Index-chunk hash churn is a real, measured thing.** Identical-tree rebuilds produced four different index hashes in one session — because `WORLD_MEDIA_BYTES` changed when one 24,449-byte file vanished from `public/world/` between builds (3717 → 3716 files, unidentified, most likely an hourly-run temp/replaced photo). Any `public/world` change re-hashes the index chunk. Not a correctness problem; a cache-churn fact to remember when a deploy's bundle hash differs from the build's.
- **Hooks never live below an early return (React #300).** StoryPage's resume hooks sat below `if (missing || !card) return <NotFoundPage />`. Any story whose body fails to load re-rendered with fewer hooks → React error #300 ("Rendered fewer hooks than expected") → the error boundary's "Something went wrong" instead of the page's own 404. The unknown-slug case passed only because the early return fires on the FIRST render there (hook counts stay consistent). The rule: all hooks above every early return; if a hook's effect only applies to the loaded state, guard inside the effect (`if (!body) return`), never by placement below the return. Proved structural, not timing: even a 3s-delayed failure threw #300 before the fix; after the hoist, abort + instant-404 + slow-404 all render the clean 404.
- **A rig "failure" is a claim until the page is read.** Rig A's S6/S7/S8 fails were all probe bugs (wrong 404 regex, wrong input selector) — the page was correct in all three. S8's fail was the exception: the probe was right and the page was genuinely broken (the #300 above). The discipline: read the page state the probe reports (the 404 text was present in S6; the error screen was present in S8), don't just count the PASS.

## 2026-12-02 — Dept G re-audit #6 (verify-only; live 47d678cc / index-Bdg4ZGbB.js)
- **A CSS `background-image` is never lazy.** `WImg`'s LQIP underlay (`bits.tsx:727`, same URL as the `<img>`) fetches eagerly the moment the element is in the render tree — the `loading="lazy"` on the `<img>` beside it is defeated. Measured: gallery 228 images / 6.8 MB on first paint at 390px (audit #5: 31 / 865 KB); only 16 images within viewport+1250px. Any future placeholder/underlay must not carry the full-size URL (tiny placeholder, IO-gated background, or drop the underlay below the fold). Audit finding N8; fix queue item 1.
- **A1 changed the navigation contract — rigs must follow.** Since Nov 28 there is no top-level 'Home' / 'My Bookings' / 'Admin' / 'Company' link: Home is the logo, the rest live in the account menu (`button[aria-label="Account"]`). A rig that clicks them stalls silently on checkout (audit #6's dark walk). Direct URLs (`/bookings`, `/tickets/<id>`, `/tickets/<id>/track`, `/admin`, `/company`) are the robust path; the menu path is the user path — probe both. Never fall back to the header `nav` when `.glass-nav-bottom` is absent: its 4th item is "About Afghanistan" and silently navigates to the world.
- **A word-level census cannot verdict spelling.** Pashto morphology (case, number) produces both yeh spellings legitimately: دي (plural "are") vs دی (singular "is"/"he"); لومړي (oblique) vs لومړی (direct). Adjudicate per occurrence with a speaker or lexicon; never census, never replace (audit finding N9 — the brief's "yeh-variant census = 0" gate is withdrawn).
- **Every probe carries its bundle.** The audit rig reads the `index-*.js` resource name from `performance` on every probe, so a mid-sweep deploy flip is visible per shot. Ported the F3 playState filter the same way (`animsRunningReal` / `animsInfiniteRunning`) — paused animations are still listed by `getAnimations()`.
- **Pseudo-localized overflowX probe (adopted from alirezarezvani/claude-skills RTL reference).** Strings +100% for ≤10 chars, bracketed, on Home/Search/Seats/Checkout at 390px — a "Book now" surviving pseudo-expansion survives real FA/PS growth; any plain-ASCII string in the pseudo pass flags a hardcoded English leak. Queued for the next sweep.
- **The `.one` plural twins are EN-only by design.** `plural()` gates `.one` on `lang === 'en'` (i18n.tsx:1163, the Kunar-defect comment) — FA/PS dictionaries legitimately lack the 8 `world.*Count.one` keys. The audit manifest's "expect 0 missing" parity rule needs the `.one` exemption alongside `ltr`.
- **CLDR's fa-AF abbreviated December is "دسم".** Node's own ICU proves it (fa-IR short is "دسامبر"). A FA date echo reading "۲ دسم" is correct, not a clipped month — do not "fix" it; the month spelling stays whatever the device's ICU says (api.ts comment).
