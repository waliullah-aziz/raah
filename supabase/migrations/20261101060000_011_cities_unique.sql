-- 011: cities uniqueness — the original schema had no unique constraint on
-- cities, so re-running the seed inserted the first 10 cities twice
-- (52 rows / 42 distinct). Remove duplicates and lock the door behind them.
-- Applied live to project rmsygifqxpsnhafpgyba on 2026-11-01.

DELETE FROM cities a
USING cities b
WHERE a.name = b.name
  AND a.province = b.province
  AND a.ctid > b.ctid;

ALTER TABLE cities
  ADD CONSTRAINT cities_name_province_unique UNIQUE (name, province);
