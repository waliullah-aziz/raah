-- 014: stop stamping a fake rating on new companies (2026-11-24).
--
-- Migration 001 gave companies.rating DEFAULT 4.0, so every company was born
-- "rated 4.0" with zero reviews behind the number, and the app used to display
-- that seed beside "0 reviews". The app now derives the displayed rating from
-- real review rows (avg_rating, null at 0 reviews) and never shows the stored
-- seed; this migration makes the database honest too: a new company gets
-- rating NULL until a passenger actually reviews it, and companies with no
-- review rows are backfilled to NULL.
--
-- PREPARATORY — apply in the Supabase dashboard SQL editor (needs Ayaan's
-- word, like migration 013). The client works with or without it: display
-- derives from review rows either way. Safe to apply: the live database holds
-- 0 companies, and no app code inserts companies (they are created by SQL).
-- After applying, the `rating` column is a legacy field kept for old SQL /
-- admin flows; a later cleanup may drop it once this is verified live.

ALTER TABLE public.companies ALTER COLUMN rating DROP DEFAULT;
ALTER TABLE public.companies ALTER COLUMN rating DROP NOT NULL;
UPDATE public.companies SET rating = NULL WHERE id NOT IN (SELECT company_id FROM public.reviews);
