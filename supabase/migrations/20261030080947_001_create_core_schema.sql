/*
# Create core bus booking schema

## Overview
This migration creates the foundational schema for an online bus booking platform
for Afghanistan intercity travel. It includes companies, cities, routes, trips,
seats, and bookings with row-level security tied to authenticated users.

## New Tables
1. `companies` - Bus transportation companies/agencies
   - id (uuid, PK)
   - name (text)
   - description (text)
   - logo_url (text, nullable)
   - color (text) - brand color for UI
   - rating (numeric) - company rating
   - phone (text)
   - created_at (timestamptz)

2. `cities` - Afghan cities served
   - id (uuid, PK)
   - name (text)
   - province (text)
   - created_at (timestamptz)

3. `routes` - Directed routes between cities for a company
   - id (uuid, PK)
   - company_id (uuid, FK -> companies)
   - origin_city_id (uuid, FK -> cities)
   - destination_city_id (uuid, FK -> cities)
   - duration_minutes (int) - estimated travel time
   - base_fare (numeric) - base ticket price in AFN
   - created_at (timestamptz)

4. `trips` - Scheduled departures on a route
   - id (uuid, PK)
   - route_id (uuid, FK -> routes)
   - company_id (uuid, FK -> companies)
   - departure_date (date)
   - departure_time (time)
   - bus_type (text) - e.g. "Standard", "VIP", "Sleeper"
   - total_seats (int)
   - fare (numeric) - actual fare for this trip in AFN
   - status (text, default 'active')
   - created_at (timestamptz)

5. `bookings` - A user's booking for a trip
   - id (uuid, PK)
   - user_id (uuid, FK -> auth.users, DEFAULT auth.uid())
   - trip_id (uuid, FK -> trips)
   - company_id (uuid, FK -> companies)
   - booking_ref (text, unique) - human-readable reference
   - passenger_name (text)
   - passenger_phone (text)
   - passenger_id_number (text, nullable)
   - total_amount (numeric)
   - status (text, default 'confirmed') - confirmed, cancelled
   - created_at (timestamptz)
   - cancelled_at (timestamptz, nullable)

6. `booking_seats` - Seats reserved in a booking
   - id (uuid, PK)
   - booking_id (uuid, FK -> bookings)
   - trip_id (uuid, FK -> trips)
   - seat_number (int)
   - created_at (timestamptz)
   - UNIQUE(trip_id, seat_number) - prevents double-booking

## Security
- RLS enabled on all tables.
- companies, cities, routes, trips: public read (anon + authenticated), no writes from client.
- bookings, booking_seats: owner-scoped CRUD for authenticated users only.
- user_id defaults to auth.uid() so inserts from authenticated sessions work.
- UNIQUE constraint on (trip_id, seat_number) in booking_seats prevents double-booking at DB level.
*/

-- ============ COMPANIES ============
CREATE TABLE IF NOT EXISTS companies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  logo_url text,
  color text NOT NULL DEFAULT '#0ea5e9',
  rating numeric(2,1) NOT NULL DEFAULT 4.0,
  phone text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON companies TO anon, authenticated;

DROP POLICY IF EXISTS "public_read_companies" ON companies;
CREATE POLICY "public_read_companies" ON companies FOR SELECT
  TO anon, authenticated USING (true);

-- ============ CITIES ============
CREATE TABLE IF NOT EXISTS cities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  province text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON cities TO anon, authenticated;

DROP POLICY IF EXISTS "public_read_cities" ON cities;
CREATE POLICY "public_read_cities" ON cities FOR SELECT
  TO anon, authenticated USING (true);

-- ============ ROUTES ============
CREATE TABLE IF NOT EXISTS routes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  origin_city_id uuid NOT NULL REFERENCES cities(id) ON DELETE RESTRICT,
  destination_city_id uuid NOT NULL REFERENCES cities(id) ON DELETE RESTRICT,
  duration_minutes int NOT NULL,
  base_fare numeric(10,2) NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE routes ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON routes TO anon, authenticated;

DROP POLICY IF EXISTS "public_read_routes" ON routes;
CREATE POLICY "public_read_routes" ON routes FOR SELECT
  TO anon, authenticated USING (true);

-- ============ TRIPS ============
CREATE TABLE IF NOT EXISTS trips (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  route_id uuid NOT NULL REFERENCES routes(id) ON DELETE CASCADE,
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  departure_date date NOT NULL,
  departure_time time NOT NULL,
  bus_type text NOT NULL DEFAULT 'Standard',
  total_seats int NOT NULL DEFAULT 40,
  fare numeric(10,2) NOT NULL,
  status text NOT NULL DEFAULT 'active',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE trips ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON trips TO anon, authenticated;

DROP POLICY IF EXISTS "public_read_trips" ON trips;
CREATE POLICY "public_read_trips" ON trips FOR SELECT
  TO anon, authenticated USING (true);

-- ============ BOOKINGS ============
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  trip_id uuid NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  booking_ref text UNIQUE NOT NULL,
  passenger_name text NOT NULL,
  passenger_phone text NOT NULL,
  passenger_id_number text,
  total_amount numeric(10,2) NOT NULL,
  status text NOT NULL DEFAULT 'confirmed',
  created_at timestamptz DEFAULT now(),
  cancelled_at timestamptz
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE, DELETE ON bookings TO authenticated;

DROP POLICY IF EXISTS "select_own_bookings" ON bookings;
CREATE POLICY "select_own_bookings" ON bookings FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "insert_own_bookings" ON bookings;
CREATE POLICY "insert_own_bookings" ON bookings FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "update_own_bookings" ON bookings;
CREATE POLICY "update_own_bookings" ON bookings FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "delete_own_bookings" ON bookings;
CREATE POLICY "delete_own_bookings" ON bookings FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- ============ BOOKING_SEATS ============
CREATE TABLE IF NOT EXISTS booking_seats (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  trip_id uuid NOT NULL REFERENCES trips(id) ON DELETE CASCADE,
  seat_number int NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(trip_id, seat_number)
);

ALTER TABLE booking_seats ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, DELETE ON booking_seats TO authenticated;

DROP POLICY IF EXISTS "select_own_booking_seats" ON booking_seats;
CREATE POLICY "select_own_booking_seats" ON booking_seats FOR SELECT
  TO authenticated USING (
    EXISTS (SELECT 1 FROM bookings WHERE bookings.id = booking_seats.booking_id AND bookings.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "insert_own_booking_seats" ON booking_seats;
CREATE POLICY "insert_own_booking_seats" ON booking_seats FOR INSERT
  TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM bookings WHERE bookings.id = booking_seats.booking_id AND bookings.user_id = auth.uid())
  );

DROP POLICY IF EXISTS "delete_own_booking_seats" ON booking_seats;
CREATE POLICY "delete_own_booking_seats" ON booking_seats FOR DELETE
  TO authenticated USING (
    EXISTS (SELECT 1 FROM bookings WHERE bookings.id = booking_seats.booking_id AND bookings.user_id = auth.uid())
  );

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_routes_company ON routes(company_id);
CREATE INDEX IF NOT EXISTS idx_routes_cities ON routes(origin_city_id, destination_city_id);
CREATE INDEX IF NOT EXISTS idx_trips_route ON trips(route_id);
CREATE INDEX IF NOT EXISTS idx_trips_company ON trips(company_id);
CREATE INDEX IF NOT EXISTS idx_trips_date ON trips(departure_date);
CREATE INDEX IF NOT EXISTS idx_bookings_user ON bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_trip ON bookings(trip_id);
CREATE INDEX IF NOT EXISTS idx_booking_seats_trip ON booking_seats(trip_id);
CREATE INDEX IF NOT EXISTS idx_booking_seats_booking ON booking_seats(booking_id);
