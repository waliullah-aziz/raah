/*
# Add reviews table and insurance column

## Overview
Adds a reviews table for passenger reviews of bus companies, and an insurance
column to the bookings table for travel insurance opt-in.

## New Tables
- `reviews` - Passenger reviews for companies
  - id (uuid, PK)
  - company_id (uuid, FK -> companies)
  - user_id (uuid, FK -> auth.users, DEFAULT auth.uid())
  - rating (int, 1-5)
  - comment (text)
  - author_name (text) - display name for the review
  - created_at (timestamptz)

## Modified Tables
- `bookings`: adds `insurance_added` boolean (default false) and `insurance_amount` numeric (default 0)

## Security
- reviews: public read (anon + authenticated), insert for authenticated only
- No changes to existing booking policies
*/

CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id uuid NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  rating int NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text NOT NULL DEFAULT '',
  author_name text NOT NULL DEFAULT 'Anonymous',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
GRANT SELECT ON reviews TO anon, authenticated;
GRANT INSERT ON reviews TO authenticated;

DROP POLICY IF EXISTS "public_read_reviews" ON reviews;
CREATE POLICY "public_read_reviews" ON reviews FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "insert_own_reviews" ON reviews;
CREATE POLICY "insert_own_reviews" ON reviews FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE INDEX IF NOT EXISTS idx_reviews_company ON reviews(company_id);

ALTER TABLE bookings
  ADD COLUMN IF NOT EXISTS insurance_added boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS insurance_amount numeric(10,2) NOT NULL DEFAULT 0;
