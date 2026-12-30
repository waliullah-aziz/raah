/*
# Step 13: server-side booking creation — the fare is recomputed by the
# database, never taken from the client (Muse, 2026-11-17)

THE HOLE IT CLOSES (audit frontier item 5, GOAL.md): today createBooking()
in src/lib/api.ts takes `totalAmount` from the browser and inserts it.
Migration 010's INSERT policy checks the total is sane (>= 0, trip real,
company matches) but never checks it EQUALS fare x seats. Anyone with a
free account can call the Supabase API directly (the anon key is public by
design) and book 5 seats for 1 AFN. The ticket page would then show a
"confirmed" booking for money that was never charged.

THE FIX: booking creation moves into public.create_booking_secure(), a
SECURITY DEFINER function that:
  1. takes NO price parameter at all — the fare is read from the trip row
     (locked FOR UPDATE, so two concurrent bookings serialize) and the
     total is fare x seat count, computed inside the database;
  2. validates everything the client used to validate (trip real + active
     + belongs to the stated company, seats exist on the bus, at most 20,
     no duplicates, passenger name/phone present);
  3. checks availability itself: a seat is blocked if it is sold
     (taken_seats) or live-held by ANOTHER user — the caller's own holds
     are fine and are consumed on success. Office sales (staff, no holds)
     keep working exactly as before;
  4. enforces the channel rule the 010 policy enforced: 'office' +
     'paid' only for that company's staff or an admin;
  5. writes booking + booking_seats + payments rows in ONE transaction —
     no more client-side compensating deletes when a later step fails;
  6. is idempotent: the client passes one idempotency key per checkout
     attempt; a retry (double-tap, flaky network) returns the original
     booking instead of a second one. An advisory lock serializes
     concurrent retries with the same key.
  7. returns a receipt (id, booking_ref, total_amount, payment_status)
     — the client displays the SERVER's total, never its own math.

DIRECT INSERTS ARE CLOSED AT THE SAME TIME: the 010 bookings INSERT
policy is dropped and the INSERT grant is revoked for `authenticated`.
After this migration, the function is the ONLY way an app user can
create a booking. That is the whole point — a policy that checks "total
>= 0" cannot be reached by a direct API caller any more.

!!! ATOMIC DEPLOY — READ BEFORE APPLYING !!!
This migration MUST land together with the wired client build (api.ts
createBooking switched to supabase.rpc('create_booking_secure', ...)).
Applying the migration without the client breaks every booking (direct
inserts are revoked); deploying the client without the migration breaks
every booking (the RPC does not exist). They land together, then one
real test booking end-to-end (online + one office sale). Do NOT apply
this migration on its own. Until Ayaan gives the word, this file is
preparatory work only — proven locally on PGlite, never applied live.

Pattern sources (see hidden_files/research-2026-11-17-server-fare.md):
duc150905/Flight booking_creation.sql (private SECURITY DEFINER function,
advisory-lock idempotency, short machine error codes, receipt return);
RAAH's own migration 010 conventions (pinned search_path, SECURITY
DEFINER hygiene, grants).
*/

SET search_path = public;
SET lock_timeout = '10s';
SET statement_timeout = '60s';

-- ============ 1. IDEMPOTENCY KEY ON BOOKINGS ============
-- One key per checkout attempt, scoped to the booking's owner. NULL keys
-- (rows created before this migration) are exempt from the unique index.
ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS idempotency_key uuid;

CREATE UNIQUE INDEX IF NOT EXISTS bookings_owner_idempotency_key_uidx
  ON public.bookings (user_id, idempotency_key)
  WHERE idempotency_key IS NOT NULL;

-- ============ 2. THE SECURE BOOKING FUNCTION ============
CREATE OR REPLACE FUNCTION public.create_booking_secure(
  p_trip_id uuid,
  p_company_id uuid,
  p_seat_numbers int[],
  p_passenger_name text,
  p_passenger_phone text,
  p_passenger_id_number text,
  p_sales_channel text,
  p_payment_method text,
  p_idempotency_key uuid
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid uuid := auth.uid();
  v_trip public.trips%ROWTYPE;
  v_total numeric(10, 2);
  v_booking_id uuid;
  v_booking_ref text;
  v_payment_status text;
  v_existing public.bookings%ROWTYPE;
  v_existing_seats int[];
  v_seat int;
BEGIN
  -- ---- Caller must be signed in (auth.uid() reads the caller's JWT,
  -- even inside a SECURITY DEFINER function). ----
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'booking.authRequired';
  END IF;

  -- ---- Shape checks: fail before touching any row. ----
  IF p_trip_id IS NULL OR p_company_id IS NULL
     OR p_sales_channel IS NULL OR p_payment_method IS NULL THEN
    RAISE EXCEPTION 'booking.invalid';
  END IF;
  IF p_sales_channel NOT IN ('online', 'office') THEN
    RAISE EXCEPTION 'booking.invalid';
  END IF;
  -- HesabPay has no merchant account yet: the only method the app may
  -- create today is cash at the office. A 'hesabpay' request fails here
  -- instead of minting a row the money flow cannot honour.
  IF p_payment_method NOT IN ('cash_office') THEN
    RAISE EXCEPTION 'booking.invalid';
  END IF;
  IF p_idempotency_key IS NULL THEN
    RAISE EXCEPTION 'booking.invalid';
  END IF;
  IF p_passenger_name IS NULL OR length(btrim(p_passenger_name)) NOT BETWEEN 1 AND 120 THEN
    RAISE EXCEPTION 'booking.invalid';
  END IF;
  IF p_passenger_phone IS NULL OR length(btrim(p_passenger_phone)) NOT BETWEEN 1 AND 30 THEN
    RAISE EXCEPTION 'booking.invalid';
  END IF;
  IF p_passenger_id_number IS NOT NULL AND length(btrim(p_passenger_id_number)) > 120 THEN
    RAISE EXCEPTION 'booking.invalid';
  END IF;
  IF p_seat_numbers IS NULL OR array_length(p_seat_numbers, 1) IS NULL
     OR array_length(p_seat_numbers, 1) < 1
     OR array_length(p_seat_numbers, 1) > 20 THEN
    RAISE EXCEPTION 'booking.invalid';
  END IF;

  -- ---- Idempotency: serialize concurrent retries with the same key,
  -- then replay the original booking instead of creating a second one.
  -- A key replayed with DIFFERENT contents is a client bug — refuse it.
  PERFORM pg_advisory_xact_lock(
    hashtextextended(v_uid::text || ':' || p_idempotency_key::text, 0));
  SELECT * INTO v_existing
    FROM public.bookings
    WHERE user_id = v_uid AND idempotency_key = p_idempotency_key;
  IF FOUND THEN
    SELECT array_agg(seat_number ORDER BY seat_number) INTO v_existing_seats
      FROM public.booking_seats WHERE booking_id = v_existing.id;
    IF v_existing.trip_id = p_trip_id
       AND v_existing.company_id = p_company_id
       AND v_existing.passenger_name = btrim(p_passenger_name)
       AND v_existing_seats = (SELECT array_agg(s ORDER BY s)
                               FROM unnest(p_seat_numbers) AS s) THEN
      RETURN jsonb_build_object(
        'id', v_existing.id,
        'booking_ref', v_existing.booking_ref,
        'total_amount', v_existing.total_amount,
        'payment_status', v_existing.payment_status,
        'sales_channel', v_existing.sales_channel,
        'idempotent_replay', true);
    END IF;
    RAISE EXCEPTION 'booking.requestConflict';
  END IF;

  -- ---- Lock the trip row: concurrent bookings for this trip serialize
  -- here, so the fare read and the seat checks below cannot race. ----
  SELECT * INTO v_trip
    FROM public.trips WHERE id = p_trip_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'booking.tripUnavailable';
  END IF;
  IF v_trip.status <> 'active' THEN
    RAISE EXCEPTION 'booking.tripUnavailable';
  END IF;
  IF v_trip.company_id <> p_company_id THEN
    RAISE EXCEPTION 'booking.invalid';
  END IF;

  -- ---- Office sales are staff-only (the 010 rule, re-enforced here
  -- because this function bypasses RLS). IS NOT DISTINCT FROM, not = :
  -- a passenger's my_company_id() is NULL, and NULL = anything is NULL,
  -- which an IF would read as false and let the sale through. ----
  IF p_sales_channel = 'office'
     AND NOT (public.my_company_id() IS NOT DISTINCT FROM p_company_id
              OR public.is_admin()) THEN
    RAISE EXCEPTION 'booking.notStaff';
  END IF;

  -- ---- Seat shape: integers, on this bus, no duplicates. ----
  FOREACH v_seat IN ARRAY p_seat_numbers LOOP
    IF v_seat IS NULL OR v_seat < 1 OR v_seat > v_trip.total_seats THEN
      RAISE EXCEPTION 'booking.invalid';
    END IF;
  END LOOP;
  IF (SELECT count(DISTINCT s) FROM unnest(p_seat_numbers) AS s)
     <> array_length(p_seat_numbers, 1) THEN
    RAISE EXCEPTION 'booking.invalid';
  END IF;

  -- ---- Seat availability: sold, or live-held by someone else. The
  -- caller's own holds are fine — they are consumed below. Expired
  -- holds never block (the check requires expires_at > now()). ----
  IF EXISTS (
    SELECT 1 FROM public.taken_seats
    WHERE trip_id = p_trip_id AND seat_number = ANY (p_seat_numbers)
  ) THEN
    RAISE EXCEPTION 'booking.seatTaken';
  END IF;
  IF EXISTS (
    SELECT 1 FROM public.seat_holds
    WHERE trip_id = p_trip_id
      AND seat_number = ANY (p_seat_numbers)
      AND expires_at > now()
      AND user_id <> v_uid
  ) THEN
    RAISE EXCEPTION 'booking.seatTaken';
  END IF;

  -- ---- THE FARE, recomputed here: the trip's fare x seat count. There
  -- is no price parameter to forge — this line is the whole fix. ----
  v_total := v_trip.fare * array_length(p_seat_numbers, 1);
  v_payment_status := CASE WHEN p_sales_channel = 'office' THEN 'paid' ELSE 'pending' END;

  -- ---- Booking reference: unguessable by construction (timestamp hex +
  -- 10 random hex chars, ~40 bits, on top of the UNIQUE constraint,
  -- which fails safe on a freak collision). ----
  v_booking_ref := 'AFG-'
    || upper(to_hex((extract(epoch FROM clock_timestamp()) * 1000)::bigint))
    || '-' || upper(substr(md5(gen_random_uuid()::text), 1, 10));

  -- ---- One transaction: booking + seats + payment, or nothing. ----
  INSERT INTO public.bookings (
    user_id, trip_id, company_id, booking_ref,
    passenger_name, passenger_phone, passenger_id_number,
    total_amount, insurance_added, insurance_amount,
    status, sales_channel, payment_status, idempotency_key
  ) VALUES (
    v_uid, p_trip_id, p_company_id, v_booking_ref,
    btrim(p_passenger_name), btrim(p_passenger_phone),
    NULLIF(btrim(p_passenger_id_number), ''),
    v_total, false, 0,
    'confirmed', p_sales_channel, v_payment_status, p_idempotency_key
  ) RETURNING id INTO v_booking_id;

  INSERT INTO public.booking_seats (booking_id, trip_id, seat_number)
    SELECT v_booking_id, p_trip_id, s
    FROM unnest(p_seat_numbers) AS s;

  INSERT INTO public.payments (
    booking_id, user_id, method, amount, status, paid_at
  ) VALUES (
    v_booking_id, v_uid, p_payment_method, v_total, v_payment_status,
    CASE WHEN v_payment_status = 'paid' THEN now() ELSE NULL END
  );

  -- ---- The caller's holds did their job: release them. ----
  DELETE FROM public.seat_holds
    WHERE trip_id = p_trip_id AND user_id = v_uid;

  RETURN jsonb_build_object(
    'id', v_booking_id,
    'booking_ref', v_booking_ref,
    'total_amount', v_total,
    'payment_status', v_payment_status,
    'sales_channel', p_sales_channel,
    'idempotent_replay', false);

EXCEPTION
  WHEN OTHERS THEN
    -- Machine codes pass through untouched (the client maps them to
    -- friendly text via friendlyError — never raw SQL to a passenger).
    IF sqlerrm LIKE 'booking.%' THEN
      RAISE;
    END IF;
    -- Unique violations / deadlocks / lock timeouts are inventory races,
    -- not client bugs: the caller retries with the same idempotency key.
    IF sqlstate IN ('23505', '40001', '40P01', '55P03') THEN
      RAISE EXCEPTION 'booking.inventoryChanged';
    END IF;
    RAISE EXCEPTION 'booking.invalid';
END;
$$;

-- The function is the only booking writer: nobody else may execute it,
-- and anonymous callers may not even see it.
REVOKE ALL ON FUNCTION public.create_booking_secure(
  uuid, uuid, int[], text, text, text, text, text, uuid
) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_booking_secure(
  uuid, uuid, int[], text, text, text, text, text, uuid
) TO authenticated;

-- ============ 3. CLOSE THE DIRECT-INSERT PATH ============
-- The 010 policy checked "total >= 0" — reachable by any direct API
-- caller, and therefore the hole itself. Drop it, and revoke the grant,
-- so the function above is the only way an app user creates a booking.
-- (Service-role / direct SQL bypasses RLS and keeps the admin escape
-- hatch. UPDATE/DELETE grants are untouched: cancel + staff check-in
-- + cash collection keep working exactly as before.)
DROP POLICY IF EXISTS "insert_own_bookings" ON public.bookings;
REVOKE INSERT ON public.bookings FROM authenticated;

-- PostgREST must see the new RPC promptly.
NOTIFY pgrst, 'reload schema';
