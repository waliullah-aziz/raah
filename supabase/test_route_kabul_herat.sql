-- ============================================================================
-- RAAH — TEST DATA (owner-requested 2026-11-05): Kabul <-> Herat test route
-- ============================================================================
-- Creates ONE clearly-labelled test company, two routes (Kabul->Herat and
-- Herat->Kabul) and 12 test trips (2 departures x 3 days x 2 directions) so
-- the owner can run a full test booking and see the ticket.
--
-- SAFE TO RE-RUN: it first deletes any previous 'RAAH Test Company'
-- (routes + trips cascade-delete with it).
-- TO REMOVE ALL TEST DATA LATER, run only this one line:
--   DELETE FROM public.companies WHERE name = 'RAAH Test Company';
-- ============================================================================

BEGIN;

DELETE FROM public.companies WHERE name = 'RAAH Test Company';

WITH co AS (
  INSERT INTO public.companies
    (name, description, color, phone, baggage_weight_kg, amenities, fleet_size, established_year, address)
  VALUES
    ('RAAH Test Company',
     'TEST ONLY — created for owner testing. Not a real bus company.',
     '#2E7CF6', '', 20,
     ARRAY['Air Conditioning', 'WiFi'], 3, 2020, 'Kabul, Afghanistan (test)')
  RETURNING id
),
kabul AS (SELECT id FROM public.cities WHERE name = 'Kabul' LIMIT 1),
herat AS (SELECT id FROM public.cities WHERE name = 'Herat' LIMIT 1),
r1 AS (
  INSERT INTO public.routes (company_id, origin_city_id, destination_city_id, duration_minutes, base_fare)
  SELECT co.id, kabul.id, herat.id, 750, 1200 FROM co, kabul, herat
  RETURNING id, company_id
),
r2 AS (
  INSERT INTO public.routes (company_id, origin_city_id, destination_city_id, duration_minutes, base_fare)
  SELECT co.id, herat.id, kabul.id, 750, 1200 FROM co, kabul, herat
  RETURNING id, company_id
),
all_routes AS (
  SELECT id, company_id FROM r1
  UNION ALL
  SELECT id, company_id FROM r2
),
days AS (
  SELECT ((now() AT TIME ZONE 'Asia/Kabul')::date + n) AS d
  FROM (VALUES (1), (2), (3)) AS v(n)
),
departures AS (
  SELECT * FROM (VALUES
    ('07:00'::time, 'VIP',      40, 1500),
    ('19:30'::time, 'Standard', 44, 1200)
  ) AS v(departure_time, bus_type, total_seats, fare)
)
INSERT INTO public.trips
  (route_id, company_id, departure_date, departure_time, bus_type, total_seats, fare, status)
SELECT r.id, r.company_id, days.d, dep.departure_time, dep.bus_type, dep.total_seats, dep.fare, 'active'
FROM all_routes r
CROSS JOIN days
CROSS JOIN departures dep;

COMMIT;

-- Verification: expect 1 company, 2 routes, 12 trips.
SELECT 'companies' AS what, COUNT(*) AS n FROM public.companies WHERE name = 'RAAH Test Company'
UNION ALL
SELECT 'routes', COUNT(*) FROM public.routes r
  JOIN public.companies c ON c.id = r.company_id WHERE c.name = 'RAAH Test Company'
UNION ALL
SELECT 'trips', COUNT(*) FROM public.trips t
  JOIN public.companies c ON c.id = t.company_id WHERE c.name = 'RAAH Test Company';

-- The Kabul -> Herat trips a passenger will see:
SELECT t.departure_date, t.departure_time, t.bus_type, t.total_seats, t.fare, t.status
FROM public.trips t
JOIN public.routes r ON r.id = t.route_id
JOIN public.cities o ON o.id = r.origin_city_id
JOIN public.cities d ON d.id = r.destination_city_id
JOIN public.companies c ON c.id = t.company_id
WHERE c.name = 'RAAH Test Company' AND o.name = 'Kabul' AND d.name = 'Herat'
ORDER BY t.departure_date, t.departure_time;
