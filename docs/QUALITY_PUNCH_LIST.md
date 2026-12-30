# RAAH — Quality Punch List (line-by-line pass, 2026-11-01)

Scope of this pass: every file in `src/` read line by line. Fixes were applied
only in `src/components/` and `src/lib/router.tsx` / `theme.tsx` / `i18n.tsx`.
Everything in pages, `api.ts`, `index.css`, and `types.ts` is reported here
for the owning pass — not edited.

Line numbers refer to the files as read at the start of this pass.

---

## Route-by-route reality table

| Route | Page | Verdict | Evidence |
|---|---|---|---|
| `home` | HomePage.tsx | **Real, with costume sections** | Live cities/companies/trips from Supabase. But: fabricated testimonials (lines 408–412), advertised discounts that don't exist in pricing (lines 356–360), N×N popular-routes query storm (lines 47–73). |
| `companies` | CompaniesPage.tsx | **Real** | Live `fetchCompanies`, honest empty state. |
| `company` | CompanyProfilePage.tsx | **Real, with integrity holes** | Live company/routes/reviews. Anyone (even signed-out) can post a review under any name (lines 52–63 + api.ts `addReview`). Search handoff passes a `companyId` the Search page ignores (see #6). |
| `search` | SearchPage.tsx | **Real, with wrong numbers** | Real trips/filters/round-trip tabs. Availability ignores held seats (#7); the `passengers` route param is display-only and never enforced (#8); `companyId` param ignored (#6). |
| `seats` | SeatSelectionPage.tsx | **Real, with a seat-map bug** | Real holds (Step 2). Seat grid renders non-existent seats for some bus sizes (#5). |
| `checkout` | CheckoutPage.tsx | **Real, selling one fake product** | Hold verification + countdown real; cash-at-office real. The paid "Travel Insurance" add-on has no underwriter/provider behind it (#2). |
| `ticket` | TicketPage.tsx | **Real, with a fake SMS claim** | Real booking, real scannable QR (Step 1), real payment state (Step 5). The "SMS sent" preview claims a message was sent; no SMS exists anywhere in the system (#3). |
| `tracking` | TrackingPage.tsx | **COSTUME — see verdict below** | Simulated progress/speed/fuel dressed as "Live". |
| `bookings` | BookingsPage.tsx | **Real** | Own bookings, real cancel (Step 1 seat-freeing). "Upcoming" includes trips that already departed (line 58: filter is status-only). |
| `signin` / `signup` | AuthPage.tsx | **Real** | Supabase auth; Step 3 name/phone signup. Caveat #12 (email-confirmation flow). |
| `companyDashboard` | CompanyDashboardPage.tsx | **Real, with a broken overview** | Trips/sell/passengers/check-in all real (Step 4/5). Overview "Today's Departures" shows blank routes and wrong free-seat counts (#9); admin mode silently samples 3 companies (#10). |
| `adminDashboard` | AdminDashboardPage.tsx | **Real, with fake stats** | Real aggregates over real bookings — except hardcoded "Active Trips: 644" and "Commission Rate: 5%" (#4) and a Top-Companies list that is never actually sorted (#11). |

### Tracking page verdict — COSTUME

`src/pages/TrackingPage.tsx` presents itself as live GPS tracking. It is not:

- Progress starts at a hardcoded **35%** (line 13) and advances by
  `Math.random() * 3` every 3 seconds, capped at 95% (lines 45–48). It is a
  random number generator, not a location.
- "Speed: 72 km/h", "Fuel: 86%", "Wi-Fi: Active" are hardcoded literals
  (lines 165–170). The "ETA" tile actually shows the trip's **departure**
  time (line 167).
- The header says "Live Bus Tracking" / "Real-time location of your bus"
  with a pulsing "Live" badge (lines 76–84), while the only honest text is
  small print at the very bottom: *"Tracking data is simulated for this
  demo…"* (lines 203–205).
- There is no GPS/location data source anywhere: no columns in the schema,
  no function in `api.ts`, nothing for a bus to report position with.
- It is linked from two real places: TicketPage "Track bus" button and
  BookingsPage "Track" button — so every real passenger is one tap away
  from a fake screen.

**Recommended fix:** until real GPS exists, replace this page with an honest
trip-status page (booking + trip details, driver phone, "buses do not share
live location yet") or remove the route and both entry buttons. Do not
translate it (see I18N_GAPS.md).

### Router-level reality

`src/lib/router.tsx` is an in-memory state router with **no URL/history
integration at all**: no `pushState`, no `popstate` listener, no deep links.
Consequences: refreshing any page lands back on Home; the browser Back
button leaves the app instead of going back a screen; a ticket link cannot
be shared or bookmarked; unknown routes silently fall through to Home
(App.tsx `default:`). For a product whose core artifact is a shareable
ticket, this is a structural gap, not a detail. **Recommended fix:** adopt
hash-based routing at minimum (works on static hosting), or a real router;
map each `RouteState` to a URL and restore state on load.

---

## BLOCKS LAUNCH

### 1. Tracking page is simulated but presented as live
TrackingPage.tsx:13, 45–48, 76–84, 165–170, 203–205. Full verdict above.
Fix: honest status page or remove route + entry points (TicketPage.tsx:225,
BookingsPage.tsx:113).

### 2. "Travel Insurance" is sold for real money with no insurer behind it
CheckoutPage.tsx:190–219 sells coverage ("trip cancellation, lost baggage,
medical emergencies") priced by `INSURANCE_RATE`/`INSURANCE_FLAT`
(api.ts:603–604), added to the amount the passenger pays, recorded on the
booking, and shown as an "Insured" badge (BookingsPage.tsx:108) and
"Travel insurance included" (TicketPage.tsx:155–160). There is no insurance
company, policy, or claims path anywhere in the system. Charging for it is
the single most dangerous fake in the app.
Fix: remove the add-on from checkout and the badges until a real insurance
partner exists; keep the DB columns dormant.

### 3. Ticket page claims an SMS was sent; no SMS exists
TicketPage.tsx:233–257 renders an "SMS Notification Preview" with a green
"Sent to {passenger_phone}" badge and copy "the SMS sent to the passenger's
phone after booking". CompanyProfilePage.tsx:251 repeats the claim
("shared with passengers via SMS"). Nothing in the codebase sends SMS —
no provider, no function, no queue.
Fix: relabel as a plain booking summary, or remove until an SMS provider
(e.g. an Afghan gateway) is integrated.

### 4. Admin dashboard shows invented numbers as platform metrics
AdminDashboardPage.tsx ("Platform Metrics" row): "Active Trips" is the
hardcoded string `'644'` and "Commission Rate" is `'5%'` — neither is
computed from data or config. (644 was the Bolt demo's trip count.)
Fix: compute active trips from the trips table; move commission rate to a
single settings source or delete the tile.

### 5. Seat map lets passengers book seats that don't exist
SeatSelectionPage.tsx:154–167. Rows are `ceil(total_seats / 4)`; the 3rd/4th
seats of a partial last row are guarded (`seatBase + 3 > totalSeats`), but
the 1st/2nd are not. For any bus whose `total_seats % 4` is 1 or 2 (e.g. 25,
26, 41, 42 seats), the extra seat renders as a normal selectable seat,
`toggleSeat` (lines 42–47) doesn't bounds-check either, and the phantom
seat can be held and booked.
Fix: pass `disabled={seat > totalSeats}` for all four positions and
bounds-check in `toggleSeat`.

### 6. Company profile "Book now" silently drops the company
CompanyProfilePage.tsx:164 and :268 navigate to `search` with
`companyId`, and the route type carries it (router.tsx:7) — but
SearchPage.tsx never reads `route.companyId` (verified: zero occurrences
in the file). A passenger who picked Pamir Transit sees every company's
trips for that route, with Pamir's trips mixed in unmarked.
Fix: initialize SearchPage's company filter from `route.companyId`.

### 7. Search results count held seats as available
SearchPage.tsx:66 computes availability as `total_seats − booked_seats`
and ignores `held_seats`, which `fetchTrips` already returns. A trip can
show "12 seats left" and a "Select" button when several of those seats are
inside other passengers' 10-minute holds — the passenger only discovers it
on the seat map.
Fix: subtract held seats too (matching SeatSelectionPage.tsx:36–39), or
label the number "seats not yet sold".

### 8. Home page advertises discounts that the pricing code never applies
HomePage.tsx:356–360: "Early Bird Discount — save up to 15%", "Group
Booking — 5+ passengers get 10% off", "Round Trip Special". No discount
logic exists anywhere (createBooking charges `fare × seats + insurance`).
Fix: remove the offers section until a real promotions feature exists.

### 9. Home page shows fabricated customer testimonials as real reviews
HomePage.tsx:406–430: three invented passengers ("Ahmad R., Kabul", …)
with star ratings and quotes, under the heading "Customer Reviews". The
app has a real reviews system (CompanyProfilePage) — this section is not
it.
Fix: remove, or drive from real `reviews` rows.

### 10. Router has no URLs (refresh/back/share all broken)
router.tsx (whole file) + App.tsx `default:` fallthrough. See "Router-level
reality" above.

---

## SHOULD FIX

### 11. Company Dashboard overview: blank routes, wrong seat counts
CompanyDashboardPage.tsx:108–114 loads overview trips with a raw
`supabase.from('trips').select('*')` cast to `TripWithDetails[]` — no route
join, no company, no booked seats. The "Today's Departures" card then
renders `trip.route?.origin_city?.name` (blank → "→ ") and computes free
seats as `total_seats − 0` (lines 691–697). Staff see an empty route and a
bus that always looks empty.
Fix: run these trips through the same enrichment as `fetchTrips`, or reuse
`mgmtTrips` (which is properly enriched) for the overview.

### 12. Admin overview silently samples only 3 companies
CompanyDashboardPage.tsx:103–106 (admin branch): trips are loaded for
`companies.slice(0, 3)` — admitted in the comment as an "overview sample".
An admin's "Trips Today" stat is therefore wrong for any platform with
>3 companies, with no visual indication.
Fix: load today's trips with one query across companies (paginated if
needed) instead of per-company sampling.

### 13. "Top Companies by Revenue" is never sorted
AdminDashboardPage.tsx:~193: the list is built with `.map(...)` returning
JSX, then `.sort((a, b) => 0).slice(0, 5)` — sorting React elements with a
no-op comparator. Order is just company-table order; the heading lies.
Fix: compute `{company, revenue, count}` rows, sort by revenue desc, then
render.

### 14. "Revenue" totals count unpaid bookings as money earned
AdminDashboardPage.tsx:~66 and CompanyDashboardPage.tsx:~513 compute
revenue as the sum of `total_amount` over confirmed bookings — including
online bookings whose payment is still `pending` (cash not yet collected)
and including insurance amounts. CompanyDashboard also labels the same
gross figure "Net Revenue" (line ~723) — it is net of nothing.
Fix: sum over payments with `status = 'paid'` for "collected", show
"expected" separately; drop or define "Net".

### 15. `fetchBookings` builds a seat map it never uses (dead code in api.ts)
api.ts:265–271 builds `seatsByBooking`, then the return value (lines
273–282) ignores it and re-filters the full seats array per booking —
O(bookings × seats) and confusing. (`fetchTripPassengers` uses its map
correctly.)
Fix (api owner): delete the map or use it.

### 16. Dead exports in api.ts
Verified zero references outside api.ts: `fetchCompanyReviews`,
`releaseMyHolds`, `deleteTrip`, `useDebounced` (a React hook living in the
API module — wrong home even if it were used).
Fix (api owner): delete all four.

### 17. Duplicated booking-fetch logic in three places
TicketPage.tsx:22–53 and TrackingPage.tsx:17–42 hand-roll identical
booking→company→trip→route Supabase queries; api.ts `verifyTicket`
(:505+) is a third implementation of the same join. There is no
`fetchBookingById` in api.ts. Three copies will drift (they already have:
TicketPage also fetches seats + payment; TrackingPage doesn't).
Fix: add `fetchBookingById` to api.ts and use it in both pages.

### 18. FilterPanel is re-created on every render (SearchPage)
SearchPage.tsx:157 defines `FilterPanel` inside the component body and
renders it as `<FilterPanel />` (line ~385). Every state change remounts
the whole filter subtree — the price range slider loses drag/focus, and
checkbox scroll resets. Known React anti-pattern.
Fix: hoist the panel out of the component and pass props, or inline the
JSX instead of a nested component.

### 19. `navigate()` called during render in CheckoutPage
CheckoutPage.tsx:113–116: `if (seatNumbers.length === 0) { navigate(...);
return null; }` — a side effect in the render body (also fires during the
loading render before hold checks).
Fix: move into a `useEffect`, or guard at the router level.

### 20. Sign-up may strand users when email confirmation is on
AuthPage.tsx:32–39 + auth.tsx `signUp`: if the Supabase project requires
email confirmation, `signUp` returns success with **no session**, and the
page navigates home as if signed in. The user is not signed in, gets no
"check your email" message, and their profile-trigger/hold flows behave
as if logged out.
Fix: check `data.session` after signUp; if null, show a "confirm your
email" state. (Launch checklist: decide the Supabase setting deliberately.)

### 21. Reviews can be posted anonymously under any name
CompanyProfilePage.tsx:52–63 + api.ts `addReview` (:63): the review form
is available signed-out, takes a free-text author name, and inserts
directly. Ratings that drive company cards can be spammed/faked by anyone.
(Policy side belongs to the security pass; the UI offers it to everyone.)
Fix: require sign-in, bind author to the profile, and consider
only-after-a-booking.

### 22. The quality gates that catch dead code are switched off
`tsconfig.app.json` sets `noUnusedLocals: false` and
`noUnusedParameters: false`; the ESLint setup reports no unused-variable
findings either (verified: `npx eslint src` surfaces none). Result: every
page carries unused imports (see "Dead code" below) and nobody is warned.
Fix: enable both TS flags and an unused-vars rule; fix the fallout in one
commit.

### 23. Silent error swallowing in several places
- CompanyDashboardPage.tsx `loadMgmt` catch block (~line 155): swallows
  all errors ("keep whatever was loaded") — staff can't tell stale data
  from live data. `refreshBookings` and the sell-tab `fetchTrip` also
  `catch(() => {})`.
- CompanyProfilePage.tsx:49 `refreshCompany` swallows errors; a failed
  review submit (lines 52–63) returns silently with no message at all.
- SearchPage.tsx:56: failed return-trip fetch is swallowed — round-trip
  tab can show an empty list that looks like "no buses".
- HomePage.tsx:51–71: per-route-pair fetch errors are swallowed in the
  popular-routes loop.
Fix: at minimum log + set a visible stale/error state; never fail silent
on user-triggered actions (review submit especially).

### 24. Inconsistent error contract in api.ts
Fetchers `throw` (`fetchCities`, `fetchTrips`, …) while mutators return
`{ error }` (`createBooking`, `cancelBooking`, …), and hold functions
return a third shape (`{ expiresAt } | { error }`). Pages correspondingly
mix `.catch((e) => setError(e.message))` (assumes `Error`; a non-Error
throw yields "undefined" UI text) with result-shape checks.
Fix (api owner): pick one contract per category and document it; pages
should use `e instanceof Error ? e.message : '…'` as TrackingPage and
TicketPage already do.

### 25. Search "passengers" count is collected, displayed, and ignored
HomePage collects 1–10 passengers → route state → SearchPage shows
"· N passengers" (line 348) — and nothing ever uses it: SeatSelectionPage
places no limit on how many seats can be selected (1 person can hold all
44). Either enforce a sensible max per booking or stop asking.
Related: `minSeats` filter defaults and the price slider cap `10000`
(SearchPage.tsx:41, 197) are magic numbers that will silently mis-filter
if fares ever exceed them.

### 26. Provider-missing behavior is inconsistent across contexts
`useAuth` throws when used outside its provider (auth.tsx:121);
`useTheme` and `useLang` silently return fake no-op contexts (theme.tsx,
i18n.tsx). The silent versions mask wiring bugs (a component outside the
provider just stops reacting to theme/language with no error).
Fix: make all three throw, like `useAuth`.

### 27. i18n is barely wired (full catalog in I18N_GAPS.md)
Only Layout + HomePage use `t()`; ~43 keys cover the Bolt-era chrome only;
all Step 2–5 UI is hardcoded English; six already-translated keys
(`common.select/full/continue/cancel/back/searching`) are unused while
pages hardcode the same words; `t()` silently returns the key on a miss;
no interpolation/plural support; `formatDate/Time/AFN` are locked to
`en-US`. See `docs/I18N_GAPS.md` for the per-page gap list.

---

## POLISH

28. **Unused imports in pages** (all verified import-only occurrences):
    HomePage.tsx — `Phone`, `Star`, `X`, `Wifi`, `Wind`, `Usb`;
    CheckoutPage.tsx — `ArrowRight`, `Calendar`;
    TrackingPage.tsx — `TrendingUp`;
    SearchPage.tsx — `AlertCircle`;
    BookingsPage.tsx — `formatDuration`;
    AdminDashboardPage.tsx — `Clock`, `supabase`;
    CompanyDashboardPage.tsx — `fetchTrips`, `Download`, `TrendingUp`,
    `Calendar`, `MapPin`.
29. **Dead CSS** (index.css): `.card-elevated`, `.text-gradient`,
    `.section-fade` (+ its `sectionFadeIn` keyframes, used nowhere else),
    `@keyframes busMove` — zero usages in any `.tsx`.
30. **Duplicated `AMENITY_ICONS`** — SearchPage.tsx:10–18 vs
    CompanyProfilePage.tsx:17–27: same concept, different icon sizes and
    the profile version has two extra entries. Already drifting; extract
    one shared map.
31. **Duplicated star SVG path** — ui.tsx `StarRating` vs the inline SVG
    in CompanyProfilePage.tsx review form (~lines 190–196). Use
    `StarRating`-style buttons or a shared `Star` component.
32. **Duplicated access-denied cards** — AdminDashboardPage.tsx:36–58 and
    CompanyDashboardPage.tsx (gate card) are the same lock-card built
    twice. Extract an `AccessDenied` component into ui.tsx.
33. **Checkout "payMethod" is a constant wearing state clothing** —
    CheckoutPage.tsx:22 `const [payMethod] = useState<'cash_office'>(...)`
    with no setter ever used. Make it a plain const until HesabPay is
    selectable.
34. **Checkout heading breaks light theme** — CheckoutPage.tsx:138 uses
    hardcoded `text-white` instead of `text-[var(--text-primary)]`
    (invisible-on-white in light mode).
35. **Checkout expired-hold copy duplicates itself** — title and body both
    say "Your seat hold has expired" (CheckoutPage.tsx:~124–125).
36. **Seat legend ambiguity** — SeatSelectionPage.tsx:126–135: the "Held"
    and "Driver" legend swatches use identical amber styling, and the
    driver is separately marked in the bus header. Remove the Driver
    legend entry.
37. **HomePage round-trip date label bug** — HomePage.tsx:225: in
    round-trip mode the departure-date field is labeled with
    `t('search.from')` ("From") instead of the date label.
38. **BookingsPage "Upcoming" includes departed trips** — line 58 filters
    by status only. Split by departure datetime (past trips deserve a
    "Past" section, and their cancel/track actions are meaningless).
39. **Cancel booking has no confirmation** — BookingsPage.tsx:29–37
    cancels immediately on click (irreversible, frees the seats), while
    CompanyDashboardPage's cancel-trip uses `confirm()`. Align: confirm
    dialog in both, ideally the same component.
40. **Stringly-typed statuses in types.ts** — `Trip.status: string` and
    `Booking.status: string` while the code compares against literals
    ('active', 'confirmed', 'cancelled') everywhere; `Payment.status` got
    a proper union in Step 5. Give Trip/Booking the same treatment so a
    typo'd status fails at compile time.
41. **`Payment.amount` typing needs a runtime check** — the column is
    Postgres `numeric`; TicketPage.tsx defensively wraps it in
    `Number(...)` while dashboards do raw arithmetic on `total_amount`
    (`reduce((s, b) => s + b.total_amount)`). Verify once against the real
    API response shape and make types + code agree everywhere, instead of
    one defensive conversion in one file.
42. **Magic numbers worth naming** — cancellation cutoff `2 * 60 * 60 *
    1000` inline in api.ts `canCancel` while "2 hours" is re-typed as
    prose in HomePage FAQ, SearchPage ("Free cancel up to 2h before") and
    BookingsPage; hold-length fallback `10 * 60 * 1000` inline in
    `holdSeats`; `BUS_TYPE_SEATS` fallback `?? 40` in CompanyDashboard
    contradicts its own map (44/32/24); HomePage popular-routes fallback
    duration `300`; CompanyProfilePage "Years Service" fallback year
    `2010`; invented baggage policy "50 AFN per additional kg"
    (CompanyProfilePage.tsx:~226) presented as company fact; list caps
    scattered as literals (Admin bookings 50, manifest 20, trips 5,
    reviews 8, profile routes 3).
43. **Layout nav uses array index as React key** and rebuilds item objects
    per render (Layout.tsx:61–67, 92) — harmless today, brittle with the
    conditional spreads. Key by route name.
44. **App.tsx** uses `React.ReactNode` (line 30) without importing React
    types — works via the UMD global type, breaks if config changes.
    Import `type { ReactNode }`.
45. **`hero.subtitle` (EN) still says "pay online"** — the live payment
    story is cash-at-office with HesabPay "coming soon"; the subtitle,
    FAQ #1 ("…and pay") and FAQ #3 on HomePage still describe card-era
    checkout. (Wording owner: align with Step 5 reality.)

---

## Fixed in this pass (components / router / theme / i18n only)

- `src/components/ui.tsx` — removed `SkeletonCard` and `Modal`
  (verified: zero usages anywhere in `src/`).
- `src/lib/router.tsx` — removed exported `getRoute` (zero references);
  `subscribe` is now module-private (it was exported but only ever used
  by `useRouter` inside the same file).
- `src/lib/theme.tsx` — removed `setTheme` from the theme context
  (defined and provided, but no component ever consumed it; only
  `theme`/`toggleTheme` are used).
- Note: the footer's "Demo Platform" span and the `footer.demo` keys were
  already removed by the concurrent demo-purge pass before this pass
  reached them — verified absent by grep.

## Dead-code inventory (verified by grep, for the owning passes)

| Item | Location | Status |
|---|---|---|
| `SkeletonCard`, `Modal` | ui.tsx | ✅ Removed this pass |
| `getRoute` export, `subscribe` export | router.tsx | ✅ Removed / de-exported this pass |
| `setTheme` | theme.tsx | ✅ Removed this pass |
| `fetchCompanyReviews`, `releaseMyHolds`, `deleteTrip`, `useDebounced` | api.ts | Reported (#16) |
| `seatsByBooking` write-only map | api.ts `fetchBookings` | Reported (#15) |
| Unused imports ×16 across 7 page files | pages | Reported (#28) |
| `.card-elevated`, `.text-gradient`, `.section-fade`, `busMove` | index.css | Reported (#29) |
| Only `console.*` in the codebase: one deliberate `console.error` for a failed payment-ledger insert | api.ts:340 | Acceptable — keep, or route to real logging later |

## Console / TODO sweep

Zero `console.log`, zero TODO/FIXME/XXX/HACK comments in `src/`. The single
`console.error` above is intentional (booking confirmed but payment record
failed) and is the right instinct; it just has nowhere to go in production.
