/*
# Step 5: the money layer — a real payments ledger (Muse, 2026-11-01)

Steps 1–4 built the booking engine and the company tools. Until now the
only money record was bookings.payment_status (pending/paid, migration
008) and the checkout showed a FAKE card form. This step gives every
booking a proper payment row — one auditable record per payment:

- method 'cash_office': the passenger booked now and pays cash at the
  company office before departure. Online bookings start 'pending';
  office (walk-in) sales start 'paid' because the cash is already in
  the staff member's hand. Office staff mark a pending cash payment
  'paid' when the passenger shows up and pays (payments_staff_update).
- method 'hesabpay': FUTURE. Once RAAH has a real HesabPay merchant
  account, online payments will create rows with method 'hesabpay' and
  provider_ref = the HesabPay transaction id, flipped to 'paid' only
  when HesabPay confirms. There is NO fake online processing anywhere
  in this system — the checkout offers cash-at-office only until the
  real HesabPay integration lands.

Access rules:
- Passengers see and create only their own payment rows.
- Company staff can READ payments for their own company's bookings
  and UPDATE them (mark cash collected) — pinned via my_company_id().
- Admins can read and update everything.
- The UPDATE grant is column-limited (status, paid_at, provider_ref)
  so nobody can rewrite an amount after the fact.
*/

-- ============ PAYMENTS TABLE ============
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  method text NOT NULL CHECK (method IN ('cash_office', 'hesabpay')),
  amount numeric(10,2) NOT NULL CHECK (amount >= 0),
  currency text NOT NULL DEFAULT 'AFN',
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'failed', 'refunded')),
  provider_ref text,
  paid_at timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS payments_booking_id_idx ON payments (booking_id);
CREATE INDEX IF NOT EXISTS payments_user_id_idx ON payments (user_id);

-- ============ GRANTS ============
GRANT SELECT, INSERT ON payments TO authenticated;
GRANT UPDATE (status, paid_at, provider_ref) ON payments TO authenticated;

-- ============ ROW LEVEL SECURITY ============
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "payments_select_own" ON payments;
CREATE POLICY "payments_select_own" ON payments FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "payments_insert_own" ON payments;
CREATE POLICY "payments_insert_own" ON payments FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "payments_admin_read" ON payments;
CREATE POLICY "payments_admin_read" ON payments FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "payments_staff_read" ON payments;
CREATE POLICY "payments_staff_read" ON payments FOR SELECT
  TO authenticated USING (
    EXISTS (
      SELECT 1 FROM bookings b
      WHERE b.id = payments.booking_id AND b.company_id = public.my_company_id()
    )
  );

DROP POLICY IF EXISTS "payments_staff_update" ON payments;
CREATE POLICY "payments_staff_update" ON payments FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM bookings b
      WHERE b.id = payments.booking_id AND b.company_id = public.my_company_id()
    )
    OR public.is_admin()
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM bookings b
      WHERE b.id = payments.booking_id AND b.company_id = public.my_company_id()
    )
    OR public.is_admin()
  );
