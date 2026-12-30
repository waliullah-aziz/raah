/*
# Step 2: seat holds (Muse, 2026-11-01)

A hold locks a seat for one signed-in passenger for 10 minutes while they
complete checkout. If they do not finish in time, the hold expires and the
seat goes back on sale automatically.

1. seat_holds table
   - One row per held seat. UNIQUE(trip_id, seat_number) means a seat can be
     held by only one person at a time, enforced by the database itself.
   - user_id defaults to auth.uid(); rows are private: a user can only see,
     create and delete their OWN holds (row-level security).

2. held_seats view
   Problem: other passengers must SEE that a seat is held (so they do not
   pick it), but they must not learn WHO holds it. This view exposes only
   trip_id + seat_number + expires_at for holds that have not yet expired —
   no user ids, no personal data. Same pattern as taken_seats in Step 1.

3. cleanup_expired_holds()
   Expired holds are invisible through the view, but their rows would still
   block the UNIQUE(trip_id, seat_number) rule. This SECURITY DEFINER
   function deletes expired rows; the app calls it before creating new
   holds (and it can also be run on a schedule later).
*/

-- ============ SEAT_HOLDS ============
CREATE TABLE IF NOT EXISTS seat_holds (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id uuid NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  seat_number int NOT NULL,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  expires_at timestamptz NOT NULL DEFAULT (now() + interval '10 minutes'),
  created_at timestamptz DEFAULT now(),
  UNIQUE(trip_id, seat_number)
);

ALTER TABLE seat_holds ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, DELETE ON seat_holds TO authenticated;

DROP POLICY IF EXISTS "select_own_seat_holds" ON seat_holds;
CREATE POLICY "select_own_seat_holds" ON seat_holds FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_seat_holds" ON seat_holds;
CREATE POLICY "insert_own_seat_holds" ON seat_holds FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_seat_holds" ON seat_holds;
CREATE POLICY "delete_own_seat_holds" ON seat_holds FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_seat_holds_trip ON seat_holds(trip_id);
CREATE INDEX IF NOT EXISTS idx_seat_holds_expires ON seat_holds(expires_at);

-- ============ HELD_SEATS VIEW (privacy-safe) ============
CREATE OR REPLACE VIEW public.held_seats AS
SELECT trip_id, seat_number, expires_at
FROM public.seat_holds
WHERE expires_at > now();

GRANT SELECT ON public.held_seats TO anon, authenticated;

-- ============ EXPIRED HOLD CLEANUP ============
CREATE OR REPLACE FUNCTION public.cleanup_expired_holds()
RETURNS void
LANGUAGE sql
SECURITY DEFINER
AS $$
  DELETE FROM public.seat_holds WHERE expires_at <= now();
$$;

GRANT EXECUTE ON FUNCTION public.cleanup_expired_holds() TO anon, authenticated;
