# RAAH — Afghanistan Bus Ticket Booking

**Live: [raah.dpdns.org](https://raah.dpdns.org)**

RAAH is an online booking platform for intercity bus travel in Afghanistan,
built by [Waliullah Aziz](https://github.com/waliullah-aziz) in Herat.
Passengers search routes across bus companies, choose seats on a live seat
map, and book in minutes — paying cash at the company's office, the way
travel actually works in a cash economy. Bus companies manage their own
trips and fares, sell walk-in tickets in the same system, see each trip's
passenger list, and check passengers in at boarding with a scannable ticket
code. One shared system, online and office together, so no seat is ever
sold twice.

The interface speaks English, Dari, and Pashto — full right-to-left layout
included.

## Features

- Route search across companies with filters (bus type, price, time, amenities)
- Live seat map — sold and held seats are visible to everyone
- 10-minute seat hold while a passenger completes checkout, enforced in the database
- Real, scannable QR ticket with an offline-checkable booking code
- Accounts with roles: passenger, company staff, admin — row-level security
  in Postgres enforces every boundary, not the frontend
- Company dashboard: trip & fare management, office (walk-in) sales in the
  same seat system, per-trip passenger manifest, boarding check-in
- Payments ledger: every booking records how it was paid and whether the
  money was collected
- 42 Afghan cities with Dari and Pashto names, route and city guides
- Built for slow connections and weak phones: small bundles, lazy pages,
  offline ticket copy on the passenger's own device

## Stack

- React 18 + Vite + TypeScript + Tailwind CSS
- Supabase (Postgres, authentication, row-level security)
- Cloudflare Pages + a small Worker for the on-site helper
- Database schema, policies, and history in `supabase/migrations/`

## Run locally

```bash
npm install
cp .env.example .env   # fill in your own Supabase project values
npm run dev
```

Apply the SQL files in `supabase/migrations/` in filename order to prepare
the database, then seed cities with `supabase/seed_cities.sql`.

## Project structure

- `src/pages/` — home, search, seats, checkout, ticket, bookings,
  company & admin dashboards, guides and legal pages
- `src/lib/` — API layer, auth, routing, translations (EN/FA/PS), types
- `src/components/` — layout and shared UI
- `supabase/migrations/` — the full database history, including the
  security-hardening pass
- `worker/` — Cloudflare Worker for the site helper

## License

MIT — see [LICENSE](LICENSE). Built in Herat, Afghanistan, for Afghan
travelers and the companies that carry them.
