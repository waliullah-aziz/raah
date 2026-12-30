# RAAH — i18n Gap Catalog (EN / Dari / Pashto)

Produced by the line-by-line quality pass (2026-11-01). Purpose: input for the
translation pass. Nothing here was translated in this pass — this is the map of
what is missing.

## The headline verdict

**i18n is barely wired in.** The infrastructure is real — `src/lib/i18n.tsx`
has a context, three complete dictionaries for the keys it defines, RTL
switching, and localStorage persistence — but it is only *used* in 2 of 13
UI files:

| File | Uses `useLang` / `t()`? |
|---|---|
| `src/components/Layout.tsx` (header/footer) | ✅ Yes — fully wired |
| `src/pages/HomePage.tsx` | ⚠️ Partially — hero, search form, section titles only |
| `src/pages/SearchPage.tsx` | ❌ No — ~60 hardcoded English strings |
| `src/pages/SeatSelectionPage.tsx` | ❌ No |
| `src/pages/CheckoutPage.tsx` | ❌ No — incl. all Step 2/5 strings |
| `src/pages/TicketPage.tsx` | ❌ No |
| `src/pages/BookingsPage.tsx` | ❌ No |
| `src/pages/AuthPage.tsx` | ❌ No — incl. all Step 3 strings |
| `src/pages/CompaniesPage.tsx` | ❌ No |
| `src/pages/CompanyProfilePage.tsx` | ❌ No |
| `src/pages/CompanyDashboardPage.tsx` | ❌ No — incl. all Step 4/5 strings (~120 strings, biggest gap) |
| `src/pages/AdminDashboardPage.tsx` | ❌ No |
| `src/pages/TrackingPage.tsx` | ❌ No |

**User-visible consequence:** switching the header to Dari/Pashto today
translates the header, footer, and the home-page hero — then every other page
stays 100% English. The app presents as trilingual but is effectively
English-only below the home hero.

## Structural problems in `src/lib/i18n.tsx`

1. **Only ~43 keys exist**, all dating from the original Bolt build (nav,
   hero, search form, section titles, footer). Everything added in Steps 2–5
   (seat holds, checkout/payment, dashboards, check-in, roles) was hardcoded
   in English. Zero keys exist for those features.
2. **Silent fallback hides typos:** `t()` returns the raw key itself when a
   key is missing (i18n.tsx:161). A typo renders `nav.hom` in the UI instead
   of failing loudly in development.
3. **No interpolation/plural support:** `t(key)` takes no parameters, so any
   string containing a count, name, amount, or time ("3 trips today", "pay
   800 AFN at the Pamir Transit office") cannot be expressed. The translation
   pass should add a `{name}`-style interpolation helper first, or those
   strings will be built by concatenation and word order will break in
   Dari/Pashto.
4. **Six keys are already translated in all 3 languages but never used** —
   pages hardcode the English words instead (quick wins, no translation work
   needed, just wiring):

   | Existing key | EN value | Hardcoded instead at |
   |---|---|---|
   | `common.select` | Select | SearchPage.tsx (trip card button), dashboard selects |
   | `common.full` | Full | SearchPage.tsx (sold-out button) |
   | `common.continue` | Continue | SeatSelectionPage.tsx ("Continue to checkout") |
   | `common.cancel` | Cancel | BookingsPage, dashboards, dialogs |
   | `common.back` | Back | Every "Back to…" button in the app |
   | `common.searching` | Searching for available buses... | SearchPage.tsx loading message (hardcoded) |

5. **Translation drift already visible:** `hero.subtitle` in EN promises
   "No more office visits or paper tickets"; the Dari/Pashto versions drop
   that clause. EN subtitle also says "pay online", which is no longer the
   live payment story (cash at office is) — wording owner should align.
6. The language code for Dari is `'fa'` (Persian) while the UI labels it
   "Dari" — acceptable, but document it so a future translator doesn't
   "fix" it to a non-existent `dari` code.

---

## Gap list by page

Format: hardcoded English string → suggested key. Strings are quoted as they
appear in the code (line numbers refer to the quality-pass snapshot).

### HomePage.tsx (partially wired — gaps only)

Already wired: `hero.*`, `search.*`, `section.*`, `common.loading`,
`common.bookNow`, `common.viewProfile`.

| String | Suggested key |
|---|---|
| "Departure city" / "Arrival city" (select placeholders) | `search.departureCity`, `search.arrivalCity` |
| "Please select different cities for departure and arrival." | `search.errorSameCity` |
| Stat labels: "Bus Companies", "Cities Connected", "Secure Booking", "Customer Support" (+ values "100%", "24/7") | `stats.companies`, `stats.cities`, `stats.secure`, `stats.support` |
| "Most searched routes by travelers" | `home.popularRoutesSub` |
| "Trending now" | `home.trending` |
| "{n} trips today" | `home.tripsToday` (needs interpolation) |
| "from" (price prefix) | `common.from` |
| "Choose from {n} trusted bus companies" | `home.featuredSub` (interpolation) |
| "Est. {year}" | `common.established` (interpolation) |
| Offers: "Early Bird Discount" / "Book 7+ days ahead and save up to 15%", "Group Booking" / "5+ passengers get 10% off total fare", "Round Trip Special" / "Book round trip and save on return journey" | `offers.earlyBird(.desc)`, `offers.group(.desc)`, `offers.roundTrip(.desc)` — **note: these discounts do not exist in the pricing code; translate only if the feature is built (see punch list)** |
| How-it-works steps: "Search Routes"/"Enter your cities and date", "Pick a Bus"/"Compare companies and prices", "Choose Seats"/"Select from live seat map", "Get Ticket"/"Instant digital QR ticket" | `how.step1(.desc)` … `how.step4(.desc)` |
| Testimonials ×3 (names, cities, texts) | `reviews.1(.text)` … — **note: currently fabricated content; see punch list before translating** |
| FAQ questions + answers ×6 | `faq.q1/a1` … `faq.q6/a6` |
| "Ready to travel?" / "Join thousands of passengers booking their journeys across Afghanistan on RAAH." | `cta.title`, `cta.subtitle` |

### SearchPage.tsx (no wiring at all)

| String(s) | Suggested key(s) |
|---|---|
| "Back to search" | `search.backToSearch` |
| "Searching for available buses..." | `common.searching` ✅ exists — wire it |
| "{n} of {m} trips" | `search.resultsCount` (interpolation) |
| "{n} passengers" | `search.passengerCount` (interpolation) |
| "Outbound · {date}" / "Return · {date}" | `search.outbound`, `search.returnTab` |
| "Filters", "Show" / "Hide" | `filters.title`, `filters.show`, `filters.hide` |
| "Sort by", "Departure", "Price", "Duration", "Rating" | `filters.sortBy`, `sort.time`, `sort.price`, `sort.duration`, `sort.rating` |
| "Price Range" | `filters.priceRange` |
| "Departure Time", "Morning", "Afternoon", "Evening", "Night" | `filters.departureTime`, `timeSlot.morning/afternoon/evening/night` |
| "Bus Type" | `filters.busType` |
| "Companies" | `filters.companies` |
| "Amenities" | `filters.amenities` |
| "Minimum Available Seats", "Any", "{n}+" | `filters.minSeats`, `filters.any` |
| "Clear all filters ({n})" | `filters.clearAll` (interpolation) |
| "No trips found", "No trips match your filters. Try clearing some filters.", "No buses available for this route on the selected date. Try a different date." | `search.noResults`, `search.noResultsFiltered`, `search.noResultsPlain` |
| "per seat" | `search.perSeat` |
| "{kg}kg baggage" | `search.baggage` (interpolation) |
| "Free cancel up to 2h before" | `search.freeCancel` |
| "{n} seats left" | `search.seatsLeft` (interpolation) |
| "Full" / "Select" (trip card button) | `common.full` ✅ / `common.select` ✅ — wire them |
| Amenity names ("Air Conditioning", "Wi-Fi", "USB Charging", "Entertainment Screen", "Reclining Seats", "Reading Lights", "Blanket & Pillow") — these come from DB `companies.amenities`; decide: translate by lookup key `amenity.<slug>` with English fallback | `amenity.*` |

### SeatSelectionPage.tsx (Step 2 strings — none wired)

| String(s) | Suggested key(s) |
|---|---|
| "Back to results" | `seats.backToResults` |
| "Loading bus layout...", "Trip not found." | `seats.loading`, `seats.tripNotFound` |
| "Route", "per seat" | `seats.route`, `search.perSeat` |
| "Select your seats" | `seats.title` |
| Legend: "Available", "Selected", "Taken", "Held", "Driver" | `seats.legend.available/selected/taken/held/driver` |
| "Aisle between seats", "Back of bus" | `seats.aisle`, `seats.backOfBus` |
| "{n} seats available out of {m}" | `seats.availability` (interpolation) |
| "Your selection", "No seats selected yet" | `seats.yourSelection`, `seats.noneSelected` |
| "Seat {n}" | `seats.seat` (interpolation) |
| "Total" | `common.total` |
| "Continue to checkout" | `seats.continue` (or wire `common.continue`) |
| "Holding your seats..." | `seats.holding` |
| "Please sign in to continue", "Sign in to book" | `seats.signInPrompt`, `seats.signInToBook` |
| Seat button tooltips: "Seat {n} - taken", "Seat {n} - held by another passenger", "Seat {n}" | `seats.tooltip.taken/held/plain` |
| Hold error from api.ts: "One of your seats was just taken or held by someone else. Please pick again." | `seats.holdConflict` (api-layer string — translation pass must decide how api errors localize) |

### CheckoutPage.tsx (Step 2 hold + Step 5 payment strings — none wired)

| String(s) | Suggested key(s) |
|---|---|
| "Checkout", "Back to seat selection" | `checkout.title`, `checkout.backToSeats` |
| "Loading checkout...", "Trip not found.", "Checking your seat hold..." | `checkout.loading`, `seats.tripNotFound`, `checkout.checkingHold` |
| "Date", "Departure", "Duration" (trip summary) | `common.date`, `common.departure`, `common.duration` |
| "Seat {n}" chips | `seats.seat` |
| "Your seat hold has expired" (title) + body (currently duplicates the title) | `checkout.holdExpiredTitle`, `checkout.holdExpiredBody` |
| "Your seats are held for {mm:ss} — finish before the timer ends or the seats go back on sale." | `checkout.holdCountdown` (interpolation) |
| "Passenger Details", "Full Name", "Phone Number", "ID Number (optional)" + placeholders "Enter passenger name", "+93 ...", "National ID or passport number" | `checkout.passengerDetails`, `field.fullName`, `field.phone`, `field.idNumber`, `field.fullNamePh`, `field.idPh` |
| "Please fill in passenger name and phone number." | `checkout.errorNamePhone` |
| "Travel Insurance", "Covers trip cancellation, lost baggage, and medical emergencies. Non-refundable once the trip begins.", "Trip cancellation", "Lost baggage", "Medical", "+{amount} added to total" | `insurance.title/desc/point1/point2/point3/added` — **translate only if the insurance product becomes real (see punch list)** |
| "Baggage Included", "{kg}kg checked ({dims}) + hand luggage / no hand luggage" | `checkout.baggageIncluded`, `checkout.baggageLine` (interpolation) |
| "How do you want to pay?" | `checkout.payTitle` |
| "Pay cash at the company office", "Recommended", "Book now, pay nothing online. Show your booking code at the {company} office and pay before your trip leaves." | `pay.cash.title`, `pay.cash.badge`, `pay.cash.desc` (interpolation) |
| "HesabPay — pay by phone", "Coming soon", "Online payment is being set up. For now, please pay cash at the office." | `pay.hesabpay.title`, `pay.hesabpay.badge`, `pay.hesabpay.desc` |
| "{n} seat(s) × {fare}", "Travel insurance", "Booking fee", "Free", "Total to pay" | `checkout.seatLine`, `insurance.title`, `checkout.bookingFee`, `common.free`, `checkout.totalToPay` |
| "Confirm booking — pay at office", "Processing..." | `checkout.confirmCash`, `common.processing` |
| "Your seats are confirmed now. If you don't pay at the office before departure, the company may give your seats to another passenger." | `checkout.cashWarning` |

### TicketPage.tsx

| String(s) | Suggested key(s) |
|---|---|
| "Booking Confirmed!", "Your ticket has been booked successfully" | `ticket.confirmed`, `ticket.confirmedSub` |
| "Loading your ticket...", "Ticket not found.", "Booking not found." | `ticket.loading`, `ticket.notFound`, `ticket.bookingNotFound` |
| "Not paid yet — pay {amount} at the {company} office before departure. Show this ticket and your booking code." | `ticket.payAtOffice` (interpolation) |
| "Paid" | `common.paid` |
| "Booking Ref", "From", "To", "Date", "Departure", "Seats", "Bus Type", "Passenger", "Phone" | `ticket.bookingRef`, `common.from`, `common.to`, `common.date`, `common.departure`, `common.seats`, `ticket.busType`, `common.passenger`, `common.phone` |
| "Travel insurance included ({amount})" | `ticket.insuranceIncluded` (interpolation) |
| "Show this QR code to the bus staff", "Loading QR…" | `ticket.showQr`, `ticket.loadingQr` |
| "Total to pay" / "Total Paid" | `checkout.totalToPay`, `ticket.totalPaid` |
| "{n} seat(s)" | `common.seatCount` (interpolation/plural) |
| "Track bus", "Print / Save", "My bookings", "Book again" | `ticket.trackBus`, `ticket.print`, `nav.bookings` ✅, `ticket.bookAgain` |
| "SMS Notification Preview", "Sent to {phone}", "Just now", "SMS", the whole SMS body template, "This is a preview of the SMS sent to the passenger's phone after booking" | `sms.*` — **do not translate until SMS actually exists (see punch list: the "Sent" badge is currently a false claim)** |
| "Baggage Policy", "Checked baggage", "Max dimensions", "Hand luggage", "Allowed" / "Not allowed" | `baggage.title/checked/maxDims/hand/allowed/notAllowed` |
| "Driver Contact", "Driver name", "Driver phone", "Assigned at boarding", "TBA", "Driver details are also sent via SMS after booking" | `driver.title/name/phone/assignedAtBoarding/tba/smsNote` |

### BookingsPage.tsx

| String(s) | Suggested key(s) |
|---|---|
| "Sign in to view your bookings", "Your tickets and booking history will appear here", "Sign in" | `bookings.signInTitle`, `bookings.signInSub`, `nav.signIn` ✅ |
| "My Bookings", "Home", "Loading your bookings..." | `nav.bookings` ✅, `nav.home` ✅, `bookings.loading` |
| "No bookings yet", "Search for a trip and book your first ticket to see it here." | `bookings.empty.title`, `bookings.empty.msg` |
| "Upcoming ({n})", "Cancelled ({n})" | `bookings.upcoming`, `bookings.cancelledSection` (interpolation) |
| "Route", "Seats: {list}", "Insured" | `seats.route`, `bookings.seatsList`, `bookings.insured` |
| "Track", "View ticket", "Cancel", "Cancelling...", "Non-refundable", "Cancellation is only available up to 2 hours before departure." | `bookings.track`, `bookings.viewTicket`, `common.cancel` ✅, `bookings.cancelling`, `bookings.nonRefundable`, `bookings.cancelCutoff` |

### AuthPage.tsx (Step 3 strings)

| String(s) | Suggested key(s) |
|---|---|
| "Create your account" / "Welcome back" | `auth.signupTitle`, `auth.signinTitle` |
| "Sign up to book bus tickets across Afghanistan" / "Sign in to view your bookings and book tickets" | `auth.signupSub`, `auth.signinSub` |
| "Full Name", "Your full name" | `field.fullName`, `field.fullNamePh` |
| "Phone Number", "+93 700 000 000", "Use your real phone — your tickets and booking codes go to this number." | `field.phone`, `auth.phoneHint` |
| "Email", "you@example.com", "Password", "At least 6 characters" | `field.email`, `field.password`, `auth.passwordPh` |
| "Please enter your full name and phone number — your tickets and booking codes go to this number." | `auth.errorNamePhone` |
| "Please wait...", "Create account", "Sign in" | `auth.pleaseWait`, `auth.createAccount`, `nav.signIn` ✅ |
| "Already have an account?" / "Don't have an account?", "Sign up" | `auth.haveAccount`, `auth.noAccount`, `auth.signUp` |
| Supabase auth error messages surface raw (English, technical) | needs an error-mapping layer, not just keys |

### CompaniesPage.tsx

| String(s) | Suggested key(s) |
|---|---|
| "Bus Companies", "All transport companies selling tickets on RAAH. Tap a company to see its routes and prices." | `companies.title`, `companies.sub` |
| "Loading companies...", "Failed to load companies" | `companies.loading`, `companies.loadError` |
| "No companies yet", "Companies will appear here once they join RAAH." | `companies.empty.title`, `companies.empty.msg` |
| "View routes & prices" | `companies.viewRoutes` |

### CompanyProfilePage.tsx

| String(s) | Suggested key(s) |
|---|---|
| "Back to home" | `profile.backHome` |
| "Est. {year}", "{n} buses", "{n} reviews" | `common.established`, `profile.busCount`, `profile.reviewCount` |
| Stat labels: "Active Routes", "Buses", "Rating", "Years Service" | `profile.stat.routes/buses/rating/years` |
| "Onboard Amenities" | `profile.amenities` |
| "Served Routes", "from {fare}", "Book now", "No routes configured yet." | `profile.routes`, `common.from`, `common.bookNow` ✅, `profile.noRoutes` |
| "Passenger Reviews", "Write review", "Rating", "Your name", "Enter your name", "Review", "Share your experience...", "Submitting...", "Submit review", "No reviews yet. Be the first to review!" | `profile.reviews.*`, `profile.reviewForm.*` |
| "Baggage Policy", "Checked Baggage", "Max {dims}", "Hand Luggage", "Allowed"/"Not allowed", "One small bag on your lap", policy bullets ×4 (incl. "Excess baggage charged at 50 AFN per additional kg" — invented policy, see punch list) | `baggage.*`, `profile.baggage.*` |
| "Contact & Office", "Address", "Phone", "Email" | `profile.contact`, `common.address/phone/email` |
| "Driver Information", "Primary Driver", "Assigned at boarding", SMS note | `driver.*` |
| "Ready to travel?", "Search available trips for {company}", "Travel Date" | `profile.cta.*`, `search.date` ✅ |
| "Loading company profile...", "Company not found." | `profile.loading`, `profile.notFound` |

### CompanyDashboardPage.tsx (Steps 4–5 — largest gap, ~120 strings; staff-facing)

Rather than line-by-line, group by tab. Suggested namespace `dash.*`:

- **Access gate:** "For bus companies only", explainer paragraph, "Back to home", "Sign in" → `dash.gate.*`
- **Chrome:** "Company Dashboard", "Manage trips, view bookings, and track revenue", "Your company", "Back to home", tabs "Overview / Trips / Sell Ticket / Passengers / Check-in" → `dash.title`, `dash.sub`, `dash.tab.*`
- **Overview:** stat labels "Total Revenue / Active Bookings / Passengers / Trips Today", "Passenger Manifest", "Search by name, ref, phone...", "No bookings found" + message, "Company Info", rows "Fleet size / Established / Phone / Baggage", "View public profile", "Today's Departures", "No trips scheduled for today.", "{free}/{total} free", "Revenue Overview", "Confirmed / Cancelled / Net Revenue", "Cancelled" badge → `dash.overview.*`
- **Trips tab:** "Trips", "Add trip", form labels "Route / Departure date / Departure time / Fare (AFN) / Bus type / Total seats", "No routes for this company yet", "Journey time {dur} · arrives about {time}", "Route cannot be changed on an existing trip.", validation errors ×4 ("Pick a route first…", "Choose the departure date and time.", "Enter a fare above 0.", "Enter the number of seats."), "Saving...", "Save changes", "Create trip", "Close", success "Trip updated." / "Trip created — passengers can now book it.", "No trips yet" + message, "{booked}/{total} booked", "Active"/"Cancelled", "Edit", "Cancel trip", cancel confirm() text → `dash.trips.*`
- **Sell tab:** "Sell a ticket (office)", explainer, "Ticket sold — Ref: {ref} · {total} paid in cash.", labels "Trip / Passenger name / Passenger phone", "Choose a trip...", "Full name", "Fare per seat", "Seats chosen", "Total (cash)", errors ×3, "Selling...", "Sell ticket (cash paid)", seat-grid legend "Selected / Booked / Held online", "Choose a trip to see its seats." → `dash.sell.*`
- **Passengers tab:** "Passenger list", "Choose a trip...", "(cancelled)", "Loading passengers...", "No confirmed passengers on this trip yet.", table headers "Seat(s) / Name / Phone / Ref / Channel / Payment / Boarding", badges "Office / Online / Paid / Pay at office", "Mark paid", "Saving...", "Checked in {time}", "Not yet", "Total passengers: {n}", "Total revenue: {amount}" → `dash.pax.*`
- **Check-in tab:** "Boarding check-in", explainer, placeholder "Booking ref or RAAH-TICKET|... text", "Verify", "Checking...", "This ticket belongs to another company.", result labels "Route / Departure / Seat(s) / Status", "Office sale / Online", "This booking is {status} — the passenger cannot board with it.", "Already checked in at {when}.", "Check in passenger", "Checking in..." → `dash.checkin.*`
- Bus type names "Standard / VIP / Sleeper" (also DB values) → `busType.*` with fallback

### AdminDashboardPage.tsx

Namespace `admin.*`: gate card ("Admins only" + paragraph + buttons),
"Admin Dashboard", "Platform-wide management and analytics", tabs
"Overview / Companies / Bookings / Cities", stats "Platform Revenue / Total
Bookings / Passengers Served / Companies", "Booking Status",
"Confirmed / Cancelled", "Cancellation rate", "Top Companies by Revenue",
"{n} bookings", metrics "Avg Company Rating / Cities Connected / Active
Trips / Commission Rate" (**the last two values are hardcoded fake data —
see punch list; fix data before translating**), "Verified" badge, company
card rows "Bookings / Revenue / Fleet", "View profile", "All Bookings
({n})", "Search bookings...", "No bookings found.", "Seat {list}",
"Cancelled" / "Active" badges, "{n} bookings" (cities), "Loading admin
dashboard...", "No data available."

### TrackingPage.tsx

Namespace `tracking.*`: "Live Bus Tracking", "Real-time location of your
bus", "Live", "{n}% complete", "{dur} remaining", "Speed" / "72 km/h",
"ETA", "Fuel" / "86%", "Wi-Fi" / "Active", "Online", "Back to bookings",
"Loading tracking data...", "Booking not found.", and the small-print
disclaimer "Tracking data is simulated for this demo…".
**Recommendation: do not translate this page until its fate is decided —
the page is simulated (see punch list #1); translating a costume wastes
translator effort.**

---

## Also missing (cross-cutting)

- **API-layer error strings** are returned in English from `src/lib/api.ts`
  (hold conflicts, booking errors, "Ticket not found", Supabase/Postgres
  messages). No localization path exists for them at all.
- **Date/time/number formatting** (`formatDate`, `formatTime`, `formatAFN`
  in api.ts) is hardcoded to `en-US` / Latin digits regardless of selected
  language. A Dari/Pashto user still sees English month names and Western
  digits everywhere.
- **`<html lang>`** is set from the language state (good), but the initial
  value before hydration/first effect is always English in index.html.
- **Page `<title>` / meta** (index.html) is English-only — outside this
  file's scope but belongs to the same pass.
