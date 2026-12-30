-- ============================================================================
-- RAAH — ONE-TIME LAUNCH CLEANUP: delete ALL demo data
-- ============================================================================
-- Run ONCE in the Supabase SQL editor at launch, after migrations are
-- applied. This permanently deletes all demo companies, trips and bookings.
--
--   DELETED : reviews, booking_seats, payments, seat_holds, bookings,
--             trips, routes, companies
--   KEPT    : cities (real Afghan geography), auth users, profiles
--             (profiles.company_id is set to NULL automatically when its
--              company is deleted — see migration 007, ON DELETE SET NULL)
--
-- There is no undo. Take a database backup first if you want one.
-- ============================================================================

BEGIN;

-- Children first, so foreign keys never block the deletes.
DELETE FROM public.reviews;
DELETE FROM public.booking_seats;
DELETE FROM public.payments;
DELETE FROM public.seat_holds;
DELETE FROM public.bookings;
DELETE FROM public.trips;
DELETE FROM public.routes;
DELETE FROM public.companies;

COMMIT;

-- Verification: every count below must be 0 — except cities, which keeps
-- the real list of Afghan cities.
SELECT 'companies'     AS table_name, COUNT(*) AS rows_left FROM public.companies
UNION ALL SELECT 'routes',        COUNT(*) FROM public.routes
UNION ALL SELECT 'trips',         COUNT(*) FROM public.trips
UNION ALL SELECT 'bookings',      COUNT(*) FROM public.bookings
UNION ALL SELECT 'booking_seats', COUNT(*) FROM public.booking_seats
UNION ALL SELECT 'payments',      COUNT(*) FROM public.payments
UNION ALL SELECT 'seat_holds',    COUNT(*) FROM public.seat_holds
UNION ALL SELECT 'reviews',       COUNT(*) FROM public.reviews
UNION ALL SELECT 'cities (kept)', COUNT(*) FROM public.cities
ORDER BY table_name;
