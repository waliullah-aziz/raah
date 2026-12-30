/*
# Step 6b: security hardening — close the direct-API spoofing holes (Muse, 2026-11-01)

A line-by-line security review of migrations 001–009 + src/lib/api.ts found
that row-level policies checked WHO owns a row but not WHAT the row says.
Anyone with a free account could call the Supabase API directly (the app is
not the only client — the anon key is public by design) and:

  1. Insert a payments row with status 'paid' (or method 'hesabpay', a fake
     provider_ref, amount 0) for their booking → the ticket page shows "Paid"
     for money that was never paid.            [payments_insert_own, 009]
  2. Insert a bookings row directly with payment_status 'paid',
     sales_channel 'office', total_amount 0, or a company_id that does not
     match the trip.                            [insert_own_bookings, 001]
  3. UPDATE their own booking and rewrite ANY column — payment_status to
     'paid', checked_in_at to now (board without paying / double-board),
     total_amount to 0 — because RLS is row-level, not column-level.
                                        [update policies, 001 + 008]
  4. Insert a seat_hold with expires_at 100 years out → a seat blocked
     forever (cleanup only removes EXPIRED holds).        [006]
  5. Insert booking_seats / seat_holds with seat_number 0, -5 or 999999,
     and — worse — booking_seats whose trip_id is a DIFFERENT trip than
     the booking's, blocking seats on any bus via one cheap booking. [001]
  6. Post unlimited fake reviews for any company (rating manipulation —
     the company page averages reviews into the displayed rating). [003]
  7. As company staff, create trips with negative fares, absurd seat
     counts, or paired with ANOTHER company's route.       [008]

Fixes in this migration (each one traced against the app's real flows so
passenger checkout, staff office sales, cash collection and check-in keep
working exactly as before):

  A. bookings INSERT policy: status must start 'confirmed'; amounts sane;
     the trip must exist, be 'active', and belong to the stated company;
     online ⇒ payment_status 'pending'; 'office' + 'paid' only for staff
     of that company (or admins).
  B. bookings UPDATE guard trigger (SECURITY DEFINER, like the role
     helpers in 007, so the guard can never be broken by role-grant
     differences — it only reads OLD/NEW + auth.uid() and raises):
     identity fields (user_id, trip_id,
     company_id, booking_ref, created_at) immutable for everyone;
     amounts + sales_channel immutable for everyone; passengers may ONLY
     cancel (confirmed → cancelled, plus cancelled_at); payment_status and
     checked_in_* may change only for the booking's own company staff or
     admins. Service-role / direct SQL (auth.uid() IS NULL) is untouched —
     it already bypasses RLS and remains the admin escape hatch.
  C. payments INSERT policy: method must be 'cash_office' (the only method
     the app creates today — HesabPay rows will be created server-side
     when the merchant integration lands), provider_ref must be NULL,
     amount must equal the booking's total_amount; 'pending' only for the
     booking's owner with paid_at NULL; 'paid' only for staff of the
     booking's company (or admins) — i.e. the office-sale flow.
  D. booking_seats INSERT policy: the seat's trip_id must equal the
     booking's trip_id and the booking must be 'confirmed'.
  E. Seat-number sanity trigger on booking_seats + seat_holds:
     1 <= seat_number <= the trip's total_seats, enforced by the database.
  F. seat_holds expiry clamp trigger: created_at is forced to now() and
     expires_at is forced into (now(), now() + 15 minutes] (defaulting to
     +10 minutes) on every insert, so no caller can mint a forever-hold.
     A CHECK constraint backs this up for all future writes.
  G. cleanup_expired_holds(): EXECUTE revoked from anon/PUBLIC (the app
     calls it as an authenticated user), recreated with a pinned
     search_path (SECURITY DEFINER hygiene).
  H. trips integrity: a trigger forces route.company_id = trip.company_id
     on insert/update; NOT VALID CHECKs keep fare >= 0 and
     1 <= total_seats <= 300 (enforced on all new writes; existing rows
     are not scanned, so legacy seed data can never break this migration).
  I. reviews: one review per user per company (policy + a guarded unique
     index) and sane length caps in the INSERT policy.
  J. bookings.total_amount >= 0 as a table CHECK (NOT VALID) so no future
     policy change can reopen negative-money rows.

What was reviewed and deliberately NOT changed (verified safe):
  - profiles (007): the signup trigger copies ONLY full_name + phone from
    metadata — a 'role' key in signup metadata is ignored; the INSERT
    policy forces role 'passenger' + company NULL; the UPDATE grant is
    column-limited to full_name/phone. No self-promotion path exists.
  - taken_seats / held_seats views expose ONLY trip_id + seat_number
    (+ expires_at): no user ids, names or phones. The owner-bypass is by
    design and leaks nothing personal.
  - payments UPDATE: passengers have no UPDATE policy at all; staff are
    column-limited (status, paid_at, provider_ref) with symmetric
    USING/WITH CHECK. seat_holds has no UPDATE grant, so a hold's expiry
    cannot be extended after insert.
  - No service-role key exists anywhere in the client; .env holds only
    the public anon key. No XSS sinks (dangerouslySetInnerHTML / eval /
    innerHTML) exist in src — React escapes all rendered user content,
    and every query value is bound by PostgREST (no string-built SQL).
*/

-- ============ A. BOOKINGS INSERT: only shapes the app really creates ============
DROP POLICY IF EXISTS "insert_own_bookings" ON bookings;
CREATE POLICY "insert_own_bookings" ON bookings FOR INSERT
  TO authenticated WITH CHECK (
    auth.uid() = user_id
    AND status = 'confirmed'
    AND total_amount >= 0
    AND insurance_amount >= 0
    AND insurance_amount <= total_amount
    -- The trip must be real, bookable, and belong to the stated company.
    AND EXISTS (
      SELECT 1 FROM public.trips t
      WHERE t.id = bookings.trip_id
        AND t.company_id = bookings.company_id
        AND t.status = 'active'
    )
    AND (
      -- Passenger online booking: never born "paid".
      (sales_channel = 'online' AND payment_status = 'pending')
      -- Office (walk-in) sale: born paid, but only by that company's staff.
      OR (sales_channel = 'office' AND payment_status = 'paid'
          AND (bookings.company_id = public.my_company_id() OR public.is_admin()))
    )
  );

-- ============ B. BOOKINGS UPDATE: column-level guard trigger ============
CREATE OR REPLACE FUNCTION public.guard_booking_update()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  is_staff boolean;
BEGIN
  -- Service role / direct SQL has no auth.uid() and already bypasses RLS;
  -- it stays the deliberate admin escape hatch.
  IF auth.uid() IS NULL THEN
    RETURN NEW;
  END IF;

  is_staff := (OLD.company_id = public.my_company_id()) OR public.is_admin();

  -- Identity + money fields are immutable for every API caller.
  IF NEW.user_id IS DISTINCT FROM OLD.user_id
     OR NEW.trip_id IS DISTINCT FROM OLD.trip_id
     OR NEW.company_id IS DISTINCT FROM OLD.company_id
     OR NEW.booking_ref IS DISTINCT FROM OLD.booking_ref
     OR NEW.created_at IS DISTINCT FROM OLD.created_at
     OR NEW.total_amount IS DISTINCT FROM OLD.total_amount
     OR NEW.insurance_amount IS DISTINCT FROM OLD.insurance_amount
     OR NEW.sales_channel IS DISTINCT FROM OLD.sales_channel THEN
    RAISE EXCEPTION 'Booking identity and amount fields cannot be changed';
  END IF;

  IF is_staff THEN
    -- Company staff / admins may run operations (mark paid, check in,
    -- cancel): everything not listed above is allowed for them.
    RETURN NEW;
  END IF;

  -- Passengers: the ONLY change allowed is cancelling their own booking.
  IF NEW.status IS DISTINCT FROM OLD.status
     AND NOT (OLD.status = 'confirmed' AND NEW.status = 'cancelled') THEN
    RAISE EXCEPTION 'Passengers can only cancel a confirmed booking';
  END IF;
  IF NEW.cancelled_at IS DISTINCT FROM OLD.cancelled_at
     AND NEW.status <> 'cancelled' THEN
    RAISE EXCEPTION 'cancelled_at can only be set when cancelling';
  END IF;
  IF NEW.payment_status IS DISTINCT FROM OLD.payment_status
     OR NEW.checked_in_at IS DISTINCT FROM OLD.checked_in_at
     OR NEW.checked_in_by IS DISTINCT FROM OLD.checked_in_by
     OR NEW.passenger_name IS DISTINCT FROM OLD.passenger_name
     OR NEW.passenger_phone IS DISTINCT FROM OLD.passenger_phone
     OR NEW.passenger_id_number IS DISTINCT FROM OLD.passenger_id_number
     OR NEW.insurance_added IS DISTINCT FROM OLD.insurance_added THEN
    RAISE EXCEPTION 'Passengers cannot change payment, check-in or passenger details';
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_guard_booking_update ON bookings;
CREATE TRIGGER trg_guard_booking_update
  BEFORE UPDATE ON bookings
  FOR EACH ROW EXECUTE FUNCTION public.guard_booking_update();

-- ============ C. PAYMENTS INSERT: no forged "paid" rows ============
DROP POLICY IF EXISTS "payments_insert_own" ON payments;
CREATE POLICY "payments_insert_own" ON payments FOR INSERT
  TO authenticated WITH CHECK (
    auth.uid() = user_id
    -- Today the app only ever creates cash-at-office rows. HesabPay rows
    -- will be created by the server-side integration later, never by a
    -- browser claiming a provider reference.
    AND method = 'cash_office'
    AND provider_ref IS NULL
    AND EXISTS (
      SELECT 1 FROM public.bookings b
      WHERE b.id = payments.booking_id
        -- The ledger row must match the booking's real total: no 0-AFN
        -- or inflated fake payments.
        AND b.total_amount = payments.amount
        AND (
          -- Online booking: born 'pending', owned by the payer.
          (payments.status = 'pending' AND payments.paid_at IS NULL
           AND b.user_id = auth.uid())
          -- Office sale: born 'paid', but only by that company's staff.
          OR (payments.status = 'paid'
              AND (b.company_id = public.my_company_id() OR public.is_admin()))
        )
    )
  );

-- ============ D. BOOKING_SEATS INSERT: seats must belong to the booking's trip ============
DROP POLICY IF EXISTS "insert_own_booking_seats" ON booking_seats;
CREATE POLICY "insert_own_booking_seats" ON booking_seats FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (
      SELECT 1 FROM bookings
      WHERE bookings.id = booking_seats.booking_id
        AND bookings.user_id = auth.uid()
        AND bookings.trip_id = booking_seats.trip_id
        AND bookings.status = 'confirmed'
    )
  );

-- ============ E. SEAT NUMBER SANITY (booking_seats + seat_holds) ============
CREATE OR REPLACE FUNCTION public.validate_seat_number()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  max_seat int;
BEGIN
  SELECT total_seats INTO max_seat FROM public.trips WHERE id = NEW.trip_id;
  IF max_seat IS NULL THEN
    RAISE EXCEPTION 'Trip not found for seat validation';
  END IF;
  IF NEW.seat_number < 1 OR NEW.seat_number > max_seat THEN
    RAISE EXCEPTION 'Seat number % is outside this bus (1..%)', NEW.seat_number, max_seat;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_validate_seat_number_booking_seats ON booking_seats;
CREATE TRIGGER trg_validate_seat_number_booking_seats
  BEFORE INSERT ON booking_seats
  FOR EACH ROW EXECUTE FUNCTION public.validate_seat_number();

DROP TRIGGER IF EXISTS trg_validate_seat_number_seat_holds ON seat_holds;
CREATE TRIGGER trg_validate_seat_number_seat_holds
  BEFORE INSERT ON seat_holds
  FOR EACH ROW EXECUTE FUNCTION public.validate_seat_number();

-- ============ F. SEAT_HOLDS: expiry can never be forged into the future ============
CREATE OR REPLACE FUNCTION public.clamp_seat_hold_expiry()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  -- The caller does not get to choose when the hold was "created"...
  NEW.created_at := now();
  -- ...nor hold a seat beyond the app's 10-minute window (15 min slack
  -- for clock edges). Anything missing, past, or too far out is reset
  -- to the standard 10-minute hold.
  IF NEW.expires_at IS NULL
     OR NEW.expires_at <= now()
     OR NEW.expires_at > now() + interval '15 minutes' THEN
    NEW.expires_at := now() + interval '10 minutes';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_clamp_seat_hold_expiry ON seat_holds;
CREATE TRIGGER trg_clamp_seat_hold_expiry
  BEFORE INSERT ON seat_holds
  FOR EACH ROW EXECUTE FUNCTION public.clamp_seat_hold_expiry();

-- Backstop CHECK for all future writes (NOT VALID: never scans existing
-- rows, still enforced on every INSERT/UPDATE from now on).
ALTER TABLE seat_holds
  DROP CONSTRAINT IF EXISTS seat_holds_expiry_window;
ALTER TABLE seat_holds
  ADD CONSTRAINT seat_holds_expiry_window CHECK (
    expires_at > created_at AND expires_at <= created_at + interval '15 minutes'
  ) NOT VALID;

-- ============ G. cleanup_expired_holds: authenticated only, pinned search_path ============
CREATE OR REPLACE FUNCTION public.cleanup_expired_holds()
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  DELETE FROM public.seat_holds WHERE expires_at <= now();
$$;

REVOKE EXECUTE ON FUNCTION public.cleanup_expired_holds() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.cleanup_expired_holds() TO authenticated;

-- ============ H. TRIPS: route must belong to the trip's company; sane numbers ============
CREATE OR REPLACE FUNCTION public.enforce_trip_route_company()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.routes r
    WHERE r.id = NEW.route_id AND r.company_id = NEW.company_id
  ) THEN
    RAISE EXCEPTION 'Route does not belong to this company';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_trip_route_company ON trips;
CREATE TRIGGER trg_enforce_trip_route_company
  BEFORE INSERT OR UPDATE OF route_id, company_id ON trips
  FOR EACH ROW EXECUTE FUNCTION public.enforce_trip_route_company();

ALTER TABLE trips DROP CONSTRAINT IF EXISTS trips_fare_nonnegative;
ALTER TABLE trips
  ADD CONSTRAINT trips_fare_nonnegative CHECK (fare >= 0) NOT VALID;

ALTER TABLE trips DROP CONSTRAINT IF EXISTS trips_total_seats_sane;
ALTER TABLE trips
  ADD CONSTRAINT trips_total_seats_sane CHECK (total_seats BETWEEN 1 AND 300) NOT VALID;

ALTER TABLE routes DROP CONSTRAINT IF EXISTS routes_base_fare_nonnegative;
ALTER TABLE routes
  ADD CONSTRAINT routes_base_fare_nonnegative CHECK (base_fare >= 0) NOT VALID;

ALTER TABLE routes DROP CONSTRAINT IF EXISTS routes_duration_positive;
ALTER TABLE routes
  ADD CONSTRAINT routes_duration_positive CHECK (duration_minutes > 0) NOT VALID;

-- ============ I. REVIEWS: one per user per company, sane lengths ============
DROP POLICY IF EXISTS "insert_own_reviews" ON reviews;
CREATE POLICY "insert_own_reviews" ON reviews FOR INSERT
  TO authenticated WITH CHECK (
    auth.uid() = user_id
    AND char_length(comment) <= 1000
    AND char_length(author_name) BETWEEN 1 AND 80
    AND NOT EXISTS (
      SELECT 1 FROM public.reviews existing
      WHERE existing.company_id = reviews.company_id
        AND existing.user_id = auth.uid()
    )
  );

-- Unique index as the race-proof backstop. Guarded: if legacy data ever
-- contains duplicate (company, user) pairs, skip the index instead of
-- failing the whole migration — the policy above still blocks new dupes.
DO $$
BEGIN
  CREATE UNIQUE INDEX IF NOT EXISTS reviews_one_per_user_company
    ON public.reviews (company_id, user_id)
    WHERE user_id IS NOT NULL;
EXCEPTION WHEN unique_violation THEN
  RAISE NOTICE 'reviews_one_per_user_company skipped: duplicate (company_id, user_id) rows already exist';
END $$;

-- ============ J. BOOKINGS: negative totals impossible at the table level ============
ALTER TABLE bookings DROP CONSTRAINT IF EXISTS bookings_total_amount_nonnegative;
ALTER TABLE bookings
  ADD CONSTRAINT bookings_total_amount_nonnegative CHECK (total_amount >= 0) NOT VALID;

ALTER TABLE bookings DROP CONSTRAINT IF EXISTS bookings_insurance_amount_sane;
ALTER TABLE bookings
  ADD CONSTRAINT bookings_insurance_amount_sane CHECK (
    insurance_amount >= 0 AND insurance_amount <= total_amount
  ) NOT VALID;
