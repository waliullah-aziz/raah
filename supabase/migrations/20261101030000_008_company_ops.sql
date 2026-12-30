/*
# Step 4: company operations — trip management, office sales, boarding check-in (Muse, 2026-11-01)

Steps 1–3 made the passenger side safe and gave every user a role.
This step gives bus companies their real working tools:

1. Office (walk-in) sales
   - bookings.sales_channel: 'online' (default) or 'office'. A walk-in
     sale is a normal booking created by company staff at the desk —
     same tables, same UNIQUE(trip_id, seat_number) protection, so an
     office sale and an online sale can never double-sell a seat.
   - bookings.payment_status: 'pending' (default, online bookings) or
     'paid' (office sales — the cash is already in the staff member's
     hand when they create the booking). This column formalizes the
     pending/paid idea the checkout flow already assumed.

2. Boarding check-in
   - bookings.checked_in_at / checked_in_by record when a passenger
     actually boarded and which staff member verified the ticket.
   - NULL checked_in_at = not boarded yet; a second check-in attempt
     can see the first one's time and refuse to board twice.

3. Trip management by company staff
   - Until now trips were read-only from the client (seed data only).
     Staff can now INSERT / UPDATE / DELETE trips — but the policies
     pin company_id to the staff member's own company (my_company_id())
     so one company can never touch another company's trips. Admins
     can manage any company's trips.
   - The matching GRANTs are required too: migration 001 granted only
     SELECT on trips, and RLS policies do not replace table privileges.

4. Check-in updates on bookings
   - staff_update_company_bookings lets staff UPDATE bookings of their
     own company (used for check-in); admins can update any booking.
     Passengers keep their existing owner-only update policy.
*/

-- ============ BOOKINGS: channel, payment, check-in ============
ALTER TABLE bookings
  ADD COLUMN IF NOT EXISTS sales_channel text NOT NULL DEFAULT 'online'
  CHECK (sales_channel IN ('online', 'office'));

ALTER TABLE bookings
  ADD COLUMN IF NOT EXISTS payment_status text NOT NULL DEFAULT 'pending'
  CHECK (payment_status IN ('pending', 'paid'));

ALTER TABLE bookings
  ADD COLUMN IF NOT EXISTS checked_in_at timestamptz;

ALTER TABLE bookings
  ADD COLUMN IF NOT EXISTS checked_in_by uuid REFERENCES auth.users(id);

-- ============ TRIPS: staff write access (own company only) ============
GRANT INSERT, UPDATE, DELETE ON trips TO authenticated;

DROP POLICY IF EXISTS "staff_insert_trips" ON trips;
CREATE POLICY "staff_insert_trips" ON trips FOR INSERT
  TO authenticated WITH CHECK (company_id = public.my_company_id() OR public.is_admin());

DROP POLICY IF EXISTS "staff_update_trips" ON trips;
CREATE POLICY "staff_update_trips" ON trips FOR UPDATE
  TO authenticated
  USING (company_id = public.my_company_id() OR public.is_admin())
  WITH CHECK (company_id = public.my_company_id() OR public.is_admin());

DROP POLICY IF EXISTS "staff_delete_trips" ON trips;
CREATE POLICY "staff_delete_trips" ON trips FOR DELETE
  TO authenticated USING (company_id = public.my_company_id() OR public.is_admin());

-- ============ BOOKINGS: staff check-in updates (own company only) ============
DROP POLICY IF EXISTS "staff_update_company_bookings" ON bookings;
CREATE POLICY "staff_update_company_bookings" ON bookings FOR UPDATE
  TO authenticated
  USING (company_id = public.my_company_id() OR public.is_admin())
  WITH CHECK (company_id = public.my_company_id() OR public.is_admin());
