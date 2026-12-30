# RAAH — Image Audit (2026-11-01)

Owner's rule: **no AI-generated pictures anywhere in the app.** This audit finds and classifies
every image the app displays. AUDIT ONLY — no code was changed in this pass.

Method: exhaustive grep of `src/` + `index.html` for `<img`, `url(`, `backgroundImage`,
external image domains (Unsplash/Pexels/Picsum/placehold/dicebear/pravatar/randomuser),
a file sweep for raster/vector assets in `public/` and `src/`, and a schema sweep for
image columns in `supabase/migrations/`.

## Summary

| Class | Count | Verdict |
|---|---|---|
| (a) AI-generated / AI-looking | **0** | Nothing to remove on AI grounds — no AI image service, generator, or AI-avatar source exists anywhere in the codebase |
| (b) Generic stock photo (real photo, random internet stock) | **2 photos, 2 render spots** | Both are hotlinked Pexels photos — remove (see below) |
| (c) Functional graphics | 4 kinds | Keep all |
| (d) CSS-only decoration | 6 usages | Keep / note |

**Total `<img>` tags in the entire app: 3** (hero stock photo, company-card stock photo, ticket QR code).
**Local image files in the whole project: 1** (`public/favicon.svg`). There is no `src/assets/` folder
and not a single PNG/JPG/WebP in the codebase.

## Class (b) — the only offenders: two hotlinked Pexels stock photos

Both live as hardcoded constants in `src/pages/HomePage.tsx:105–106`:

| # | URL | Shown on | Depicts | Problem |
|---|---|---|---|---|
| B1 | `https://images.pexels.com/photos/628549/pexels-photo-628549.jpeg` (`heroImage`, line 105; rendered line 122 at `opacity-40` under gradient overlays) | Home page hero background | A generic mountain-highway stock photo (not Afghanistan, not a bus) | Random internet stock as the face of the product; hotlinked (breaks offline, slow on Afghan connections, Pexels CDN dependency); mislabeled `alt="Afghanistan highway"` |
| B2 | `https://images.pexels.com/photos/34612274/pexels-photo-34612274.jpeg` (`busImage`, line 106; rendered line 356) | Home page company cards — **the same photo on every company's card**, `alt={company.name}` | One generic stock bus | **Worst offender.** Every company appears to have the same bus; the alt text claims the photo *is* that company. Fake-looking and misleading — exactly what a professional app must not do |

No Unsplash, Picsum, placehold.co, dicebear, pravatar, randomuser, or any other image CDN
appears anywhere in `src/`, `index.html`, or `public/` (verified by domain grep — the only
external URLs in the codebase are these two Pexels URLs).

## Class (c) — functional graphics (KEEP)

| Item | Where | Notes |
|---|---|---|
| Ticket QR code | `src/pages/TicketPage.tsx:152` — `<img src={qrUrl}>`, a data URL generated at runtime by the `qrcode` library from the booking payload (`QRCode.toDataURL`, line 50) | Real, functional, scannable. Not a picture in the branding sense |
| Favicon | `public/favicon.svg` (267 bytes) — accent-blue rounded square with a white "R", referenced in `index.html` | Hand-made vector mark from the purge pass; no Bolt/Vite leftovers; `index.html` has no og:image anymore |
| RAAH logo | `src/components/Layout.tsx` (header + footer) — lucide `Bus` icon in a rounded box + "RAAH" wordmark text | Icon + type, no image file |
| Company identity marks | Everywhere companies appear (Home, Search, Companies, CompanyProfile, Checkout, SeatSelection, Ticket, Bookings, Tracking, Admin, Company Dashboard) | A solid block in the company's own brand color (`company.color`) with a lucide `Bus` icon. Consistent, honest, no photos faked |
| Driver "avatars" | `CompanyProfilePage.tsx:256`, `TrackingPage.tsx:194` | Colored circle with the driver's initial letter (CSS + text) — no avatar photos, no generated faces |
| All other iconography | App-wide | lucide-react line icons only (including `EmptyState` in `src/components/ui.tsx`) |

## Class (d) — CSS-only decoration (KEEP / NOTE)

| Usage | Where |
|---|---|
| Hero gradient overlay + two blurred accent glow orbs over the hero | `HomePage.tsx` (hero section) — currently layered **over B1**; survives B1's removal as a pure-CSS hero |
| Blurred accent glow orbs (background) | `AuthPage.tsx:41–42` |
| Radial white glow over the solid brand-color header band | `CompanyProfilePage.tsx:72` |
| Blueprint-style grid background + an inline SVG route path (gradient stroke) | `TrackingPage.tsx:91, 104` — drawn vector, not a map image; no fake map tiles |
| Skeleton shimmer gradient (loading states) | `src/index.css:203` |
| Scrollbar / button / card backgrounds | `src/index.css` — flat colors only |

No CSS `url()` references to any image file exist anywhere (the only `url(` in the app is the
SVG gradient reference on the Tracking page).

## Database image fields — what the code does with them

| Field | Schema | Rendered? |
|---|---|---|
| `companies.logo_url` (text, nullable) | `supabase/migrations/20261030080947_001_create_core_schema.sql:82`; typed in `src/lib/types.ts:14` | **Never rendered.** Zero usages in any `.tsx` file. The column exists, the UI ignores it |
| Cities | — | **No image column exists** for cities. City/route cards are text + icons only |
| Companies (other) | — | No `image_url` / banner / photo column exists |

Consequences:
- The demo companies' `logo_url` values (whatever Bolt seeded) die with the launch wipe and
  nothing in the UI will change — the field is dead weight today.
- **Missing-image behavior is safe by construction:** since no DB image is ever rendered, there
  are no broken-`<img>` icons, no placeholder boxes, no 404 image requests. Company identity
  falls back everywhere to the brand-color block + Bus icon, which is also the *primary*
  rendering — there is no photo path to fall back *from*.
- If real company logos are wanted later, the honest route is: companies supply their real
  logo files at onboarding, RAAH hosts them, and only then is `logo_url` wired into the cards
  (with the color block as the no-logo fallback).

## Per-surface recommendations (for the design pass — not done here)

| Surface | Today | Recommendation |
|---|---|---|
| **Hero (Home)** | B1 stock highway photo under gradients | **Remove the photo.** Pure-CSS hero (existing gradients + glow orbs already carry it), or a purpose-drawn vector route/journey illustration in the design system. No stock, no AI |
| **Company cards (Home)** | B2 — same stock bus photo on every card | **Remove.** Card identity = company color block + Bus icon + name (already the pattern on the Companies page). When a real company onboards with a real logo, show *their* logo |
| **City / route cards** | Text + icons only | Keep photo-free. If visuals are wanted, use a consistent drawn icon/illustration set, never per-city stock photos |
| **Companies page** | Color block + Bus icon (no photos) | Keep as-is — this is the model the Home cards should follow |
| **Company profile** | Solid brand-color header band + glow | Keep — honest and company-specific without photos |
| **Avatars** | Initial-letter circles for drivers; no user avatars anywhere | Keep. Never add generated-face services (pravatar/dicebear-style) |
| **Empty states** | lucide icons via `EmptyState` | Keep icon-based |
| **Auth page** | CSS glow orbs only | Keep photo-free |
| **Ticket page** | Real generated QR + color header band | Keep — fully functional graphics |
| **Tracking page** | CSS grid + drawn SVG route line | Keep — reads as a schematic, makes no fake-map claim |
| **`companies.logo_url`** | Dead column, never rendered | Leave the column; wire it only when real companies provide real logos at onboarding |

## Bottom line

RAAH has **zero AI-generated imagery** and only **two stock photos**, both on the Home page,
both hotlinked from Pexels, one of them (the company-card bus) actively misleading.
Removing those two constants leaves the app 100% photo-free, with every surface already
covered by functional graphics (QR, favicon, logo) or CSS/icon identity — which is precisely
how professional transport apps (rail/airline booking) present themselves.
