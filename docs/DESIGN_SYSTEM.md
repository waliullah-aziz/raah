# RAAH Design System v1 — "The Night Road"

Built from: Apple HIG analysis, Linear/Stripe/Airbnb/CRED design teardowns, booking-flow research (Baymard, redBus), and GitHub design-system practice (design tokens, CRED NeoPOP). Research report: workspace/research_notes/raah-ui-design-research-20261101-1227/report.md.

## 1. Character — what people feel but can't name

RAAH means "the road / the way" (راه). The feeling: **the calm of a night highway** — dark, quiet, one warm line of light showing the way. Three signature details, repeated everywhere until they become the brand:

1. **The Route Line** — a thin line with city dots (origin ●───● destination) that appears in the hero, on every trip card, on the ticket, in empty states, and as the journey progress line. It is functional (it shows the journey) and it is the logo's family. People will recognize RAAH by this line without knowing why.
2. **Lapis** — one accent color: lapis lazuli blue, Afghanistan's own stone. Used like Apple uses its blue: sparingly, for the ONE main action per screen, links, the route line's glow. Never decoration-spam.
3. **The Girih Whisper** — true girih geometry (five tiles, 36° family, constructed as SVG linework — derived by construction, never AI-generated) at 3–8% opacity, single color, only in brand zones (hero floor, auth side, ticket header strip, empty states). Rationed like an accent (≤10% of any screen).

Voice: calm, plain, honest. Personality lives in empty states, loading, and success moments. At payment, only clarity.

## 2. Imagery law (owner's order)

- NO AI-generated images. NO stock photos pretending to be real (a stock bus is not the company's bus).
- The product is the imagery: the route line, the seat map, the ticket.
- Real photos enter only when a real company supplies its own bus/logo at onboarding (companies.logo_url exists for that day).
- Texture = girih SVG + one atmospheric gradient zone per screen (hero only, like Stripe/Linear).

## 3. Color tokens (60-30-10: 60% ground, 30% surface, 10% lapis)

Dark theme (primary — the night road):
- --bg: #0B0E13 (never pure black) · --bg-secondary: #10141B · --bg-tertiary: #171C26 · --bg-elevated: #1E2531
- --text-primary: #F2F5F9 · --text-secondary: #A7B0BE · --text-tertiary: #6B7686
- --border-subtle: rgba(255,255,255,0.08) (hairlines, not shadows — Linear rule)
- --accent (lapis): #2E7CF6 · --accent-strong: #4C93FF (on-dark) · --accent-ink: #FFFFFF on filled buttons
- --route-glow: #F5B544 (warm amber — the road light; ONLY for the route line's destination dot, the hold countdown, and tiny wayfinding moments; never buttons)
- --success: #34C77B · --warning: #F5B544 · --error: #FF6B5E

Light theme (day road):
- --bg: #F5F6F8 (Apple's #F5F5F7 family) · surfaces #FFFFFF / #ECEEF1 · text #16181D (never pure black) · muted #5C6672 · hairline #D9DCE2
- --accent: #0B63E5 (lapis deepened for contrast) · amber darkened #B97E10 for text use

Contrast law: body text ≥ 4.5:1, large/bold ≥ 3:1, aim 7:1 for body. Prices and times always --text-primary, tabular numbers.

## 4. Typography

- Stack: -apple-system, "SF Pro Text", Inter, "Segoe UI", Roboto — system-first (fast on Afghan connections, native feel). No webfont downloads in v1.
- Scale (Apple Dynamic Type rhythm): Display 34/700, Title 28/700, Title2 22/600, Title3 20/600, Headline 17/600, Body 17/400 (line-height 1.47), Callout 16, Subhead 15, Footnote 13, Caption 12/11 (minimum).
- Tracking: -0.02em on titles ≥22px, -0.01em at 17–20, 0 below. Never Ultralight/Thin.
- Numbers: font-variant-numeric: tabular-nums for every price, time, countdown, seat count.

## 5. Spacing, shape, depth

- 8pt grid: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64. Screen padding 16 mobile, 24+ desktop. Sections breathe: 48–64 between groups.
- Touch targets ≥ 44×44 (seats included).
- Radii (concentric: outer = inner + padding): buttons/inputs 12, cards 18, sheets/panels 24–28, pills 999. Seat buttons 10.
- Depth: hairline borders first; ONE shadow tier for floating elements only: 0 10px 40px rgba(0,0,0,0.25) dark / 0.08 light. Header: glass — blur(20px) saturate(180%), translucent bg, 0.5px bottom hairline. Never glass-on-glass, never glass in content.
- Glow: confined to the hero's route line + lapis ambience at low alpha. Nowhere else.

## 6. Motion (Apple's physics, web-priced)

- Easings: standard cubic-bezier(0.25, 0.1, 0.25, 1); spring-feel cubic-bezier(0.32, 0.72, 0.35, 1) for sheets/expansions.
- Durations: micro 100ms (press), hover 200ms, standard 300ms (page fade-rise, cards in), complex 500ms (hero route-line draw).
- Press: scale(0.97) on pointer-down, everywhere (buttons, cards, seats) — this is the web's haptic.
- Page entry: content rises 8px + fades, 300ms, staggered ≤40ms per card, max ~6 items.
- Seat select: 120ms pop (scale 1→1.12→1) + color fill. Hold countdown: no animation except the digits.
- Loading: skeleton screens with 2s shimmer + 300ms crossfade to content; in-button spinner on submit, never full-page spinners after first paint.
- @media (prefers-reduced-motion): all non-essential motion off; route-line draws instantly.

## 7. Component rules

- One filled (lapis) button per screen — the single next step. Everything else is text/outline.
- Trip card: route line header (● city ——— ○ city), time big and tabular, fare right-aligned primary, seats-left as quiet footnote (amber only when ≤8 left — truthful urgency).
- Seat map: seats ≥44px, 12–16px gaps, legend above, sticky footer with seats + total + Continue (redBus rule). Selected = lapis fill; held = amber hatch/soft; sold = surface with hairline.
- Checkout: steps indicator 1:1 with real steps, past steps tappable; total visible from the first screen, broken down honestly; no add-ons.
- Ticket: the hero object — route line across the top, booking code huge and copyable, QR real, "what to do next" list (arrive 30 min early, bring ID, pay at office if unpaid).
- Empty states: girih whisper + route line + one calm sentence + one action.
- Errors: plain words, what happened + what to do, inline where possible; never red walls of text.

## 8. What we deliberately do NOT do

No AI/stock imagery · no fake urgency (no invented "only 2 left" beyond real counts) · no pre-ticked add-ons · no two filled buttons side by side · no pure black/white text · no glow outside the hero · no animation on frequent repeated actions (typing, toggling) beyond micro feedback.

## 9. Design v2 — "luxury + futuristic, more app than website" (2026-11-01)

Owner direction: the product should feel like a premium native app, not a website. This section supersedes v1 where they conflict (notably §8's "no glow outside the hero" — see ambient glow below). Everything is CSS/transform based; first paint stays instant — no new images, no webfonts.

### Ambient glow (depth without weight)

- **Page glow:** the app shell (`#root > div`) carries three fixed radial gradients as background-image over the theme ground — lapis 13% from top-left, lapis 7% top-right, amber 5% low-right (light theme: 8% / 5% / 10%). Static on purpose: zero repaint cost on low-end phones. Defined in `src/index.css`, "Design v2: ambient depth".
- **Hero glow:** the one place glow may be strong. `.hero-glow` layers lapis/amber radials at higher alpha (22% / 12% / 10% dark; softer in light) and is masked (`linear-gradient(to bottom, black 52%, transparent 98%)`) so the light belongs to the hero band and melts into the page. Pure background-image — no `blur()` filter divs (the v1 hero blur circles are retired).
- Amber stays wayfinding-only: hero glow whisper, route-line destination, active markers. Never buttons, never body decoration.

### Type & spacing scale (v2 deltas)

- Hero H1 steps up: `text-5xl → sm:text-6xl → lg:text-7xl`, tight leading (1.05 / 1.02). The rest of the v1 type scale is unchanged.
- Home section rhythm steps up: content sections `py-20`, text-led sections (How It Works, FAQ) `py-24`; teasers `pb-20`, closing CTA `pb-24`. Stats bar stays compact (`py-5`).
- Hairline gradient dividers (`.divider-glow`) separate borderless home sections: 1px, transparent → lapis-tinted hairline at center → transparent.

### Motion — Reveal choreography

> Motion is owned by a dedicated specialist charter: **docs/MOTION_AND_EXPERIENCE.md** — token system, per-component motion rules, performance/accessibility laws, and the pre-flight checklist every build runs. It supersedes scattered motion decisions; this section remains the v2 summary.

- **`.reveal` / `.is-in`** (CSS): content starts at opacity 0, translated +18px, and eases in over 0.7s on the spring-feel cubic-bezier(0.22, 0.61, 0.36, 1) — opacity + transform only, never layout properties (no jank).
- **`Reveal` component** (`src/components/Reveal.tsx`): an IntersectionObserver (threshold 0.1, rootMargin −6% bottom) adds `.is-in` once, then unobserves — no re-hiding on scroll-back. Stagger via the `delay` prop (transition-delay, same 50–500ms scale as the `.delay-*` entrance classes).
- **Safety law:** a 1.2s timeout reveals regardless of the observer, and no-IO environments reveal immediately. Content must NEVER be trapped invisible. `prefers-reduced-motion` forces `.reveal` fully visible with no transition.
- Applied to: every home section below the hero (hero keeps its own load choreography), and the shared content-page sections (`ProseSection`, `FaqList` in ContentBits) — so About/legal/help pages rise in the same rhythm. `PageHero` is deliberately not revealed: it is the first-paint anchor.
- **Cards:** `.card-lift` is the single hover/press depth language for content cards (home popular routes, explore cities, companies, tips teaser; routes & cities indexes): −4px lift, one floating shadow tier, hairline ring. It replaces per-card `hover:scale` utilities — never stack both on one card.
- **Press:** primary buttons `active:scale-[0.98]` (`.btn-primary` / `.btn-accent`); the 0.97 micro-press remains on secondary/ghost controls.
- **Page transitions:** the App shell keeps the v1 300ms fade-rise, keyed per route, under the new choreography.

### Mobile bottom navigation (the app feel)

- `BottomNav` in `src/components/Layout.tsx`: fixed bottom bar, `md:hidden`, `.glass` surface (theme-aware translucent + blur 20px saturate 180%), top hairline border, `env(safe-area-inset-bottom)` padding.
- Four items, lucide icon + short label, labels reused from `nav.*` keys: Home (`home`), Routes (`routes`), Cities (`cities`), My Bookings (`bookings` — signed-out taps route to `signin`).
- Active state: lapis icon/label + an amber micro-dot under the label (the route-glow dot, shadow-glowed) — amber as wayfinding, per §1.
- Hidden on task routes where a stray tap costs the flow: `companyDashboard`, `adminDashboard`, `signin`, `signup`, `checkout`, `ticket`. `isBottomNavHidden()` is the single source of truth; App.tsx mirrors it with shell padding `pb-[76px] md:pb-0` so the bar never covers content.

### Logo — simple wordmark (owner decision, 2026-11-01)

- The girih-star logo mark is **retired by owner decision**. The brand is a SIMPLE wordmark: **RAAH** in extrabold, wide tracking, set in the system stack — crisp in both themes, no image dependency for the wordmark itself.
- The app-icon tile survives as the graphic half of the lockup: `public/favicon.svg` — lapis gradient rounded tile + white "R" (also `logo-512/192/180.png` for icon contexts).
- Lockup pattern: tile image + "RAAH" text side by side — header (h-9 tile), footer (h-8 tile), auth page (h-12 tile + text-3xl, centered). `logo.svg` / `logo-white.svg` wordmark files remain in `public/` for external/document use; the app does not reference them.
- The girih *pattern* (§1) is unaffected — it is texture, not logo.

### Contact-placement rule

- The contact email address lives **on the Contact page** (designed mail cards) and in contextual mailto links inside content pages (About, Help, For Companies, Security, Privacy) — nowhere else.
- Site chrome never prints the raw address: the footer bottom bar carries the copyright line ONLY (`footer.copyright`, localized ×3), and the footer's Help & Company column carries a designed "Contact us" row (Mail icon + `footer.contactUs`, pill outline, lapis hover) linking to the `contact` route.
- Empty states that invite contact end their sentence naturally and carry one primary **Contact us** button (home "no companies" state is the reference implementation). An email address appended to a sentence or parked in a copyright bar is a defect, not a shortcut.

### Display type & shell details (owner order, 2026-11-02)

- **Sora is the display voice.** Owner order supersedes the v1 "no webfont" line for display use: the wordmark, hero headline, page titles (`PageHero`), section titles, and flow titles (checkout, bookings, ticket) set in Sora (`font-display`, weights 600–800, from Google Fonts). Body text, prices, and data stay on the system stack — speed and tabular honesty unchanged. Sora carries no Arabic script — for Arabic script, see the next rule.
- **Vazirmatn is the Arabic-script voice** (owner catch, 2026-11-02: the per-device fallback looked cheap on his phone). Under `[dir="rtl"]`, body and display text set in Vazirmatn (400–800, Google Fonts) — the modern Persian sans, covering Dari and Pashto glyphs — with display tracking zeroed (letterspacing cursive script is a typographic error). The Latin wordmark keeps Sora in every language (`.font-brand`).
- **The route hairline** (`.route-hairline`): the Route Line told as a divider — a 1px gradient, lapis melting to an amber whisper, transparent at both edges. It signs the footer top edge and threads the home How-It-Works steps through their icon centers. Static background-image; rationed like the girih (shell + one storytelling use per page at most).
- **Browser chrome follows the theme:** the `theme-color` meta syncs with the in-app theme (`src/lib/theme.tsx`), dark `#0B0E13` / light `#F5F6F8`.
