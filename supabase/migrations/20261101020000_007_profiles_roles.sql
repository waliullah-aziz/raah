/*
# Step 3: profiles, roles, phone-first accounts (Muse, 2026-11-01)

Until now the app knew only an email + password. There were no roles:
the "admin" page was open to anyone and any signed-in user could open
any company's dashboard. This migration adds real people to the system.

1. profiles table
   - One row per auth user: full name, phone number, role, and (for
     company staff) the company they belong to.
   - role is one of: 'passenger' (default), 'company_staff', 'admin'.
   - Phone matters most in Afghanistan: tickets and booking codes go to
     the phone, so signup now collects full name + phone (see AuthPage).

2. Who can change a role? NOT the user.
   - The API grant is column-level: authenticated users may UPDATE only
     full_name and phone on profiles. role and company_id can never be
     changed through the API by a normal user — only by direct admin SQL
     or the service role. This is deliberate: nobody can promote
     themselves to admin or attach themselves to a company.

3. Auto-create on signup
   - Trigger on auth.users inserts a profile row using the full_name /
     phone passed in the signup metadata (options.data), defaulting to
     passenger with no company.

4. Helper functions
   - my_role(), is_admin(), my_company_id() are SECURITY DEFINER so the
     policies below can check the caller's role/company without running
     into row-level security on profiles itself (no recursion).

5. Read policies for dashboards
   - Admins can read ALL bookings and booking_seats (the Admin Dashboard
     finally sees real platform data, and only for admins).
   - Company staff can read bookings and booking_seats ONLY for their
     own company (their passenger manifest).
   - Admins can read all profiles.
   These are additional permissive SELECT policies: they widen reads for
   the right people only; passengers keep seeing just their own data.
*/

-- ============ PROFILES ============
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  role text NOT NULL DEFAULT 'passenger' CHECK (role IN ('passenger', 'company_staff', 'admin')),
  company_id uuid REFERENCES companies(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Column-level UPDATE grant: normal users can edit their name/phone only.
-- role and company_id are intentionally NOT in this grant.
GRANT SELECT, INSERT ON profiles TO authenticated;
GRANT UPDATE (full_name, phone) ON profiles TO authenticated;

DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id AND role = 'passenger' AND company_id IS NULL);

DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Index for staff lookups by company
CREATE INDEX IF NOT EXISTS idx_profiles_company ON profiles(company_id);

-- ============ AUTO-CREATE PROFILE ON SIGNUP ============
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, phone)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', ''),
    COALESCE(NEW.raw_user_meta_data ->> 'phone', '')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============ ROLE / COMPANY HELPERS ============
CREATE OR REPLACE FUNCTION public.my_role()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid()
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(public.my_role() = 'admin', false)
$$;

CREATE OR REPLACE FUNCTION public.my_company_id()
RETURNS uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT company_id FROM public.profiles WHERE id = auth.uid()
$$;

GRANT EXECUTE ON FUNCTION public.my_role() TO authenticated, anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, anon;
GRANT EXECUTE ON FUNCTION public.my_company_id() TO authenticated, anon;

-- ============ ADMIN READ POLICIES ============
DROP POLICY IF EXISTS "admin_read_bookings" ON bookings;
CREATE POLICY "admin_read_bookings" ON bookings FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_read_booking_seats" ON booking_seats;
CREATE POLICY "admin_read_booking_seats" ON booking_seats FOR SELECT
  TO authenticated USING (public.is_admin());

DROP POLICY IF EXISTS "admin_read_profiles" ON profiles;
CREATE POLICY "admin_read_profiles" ON profiles FOR SELECT
  TO authenticated USING (public.is_admin());

-- ============ COMPANY STAFF READ POLICIES ============
DROP POLICY IF EXISTS "staff_read_company_bookings" ON bookings;
CREATE POLICY "staff_read_company_bookings" ON bookings FOR SELECT
  TO authenticated USING (company_id = public.my_company_id());

DROP POLICY IF EXISTS "staff_read_company_seats" ON booking_seats;
CREATE POLICY "staff_read_company_seats" ON booking_seats FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM bookings b WHERE b.id = booking_seats.booking_id AND b.company_id = public.my_company_id())
  );
