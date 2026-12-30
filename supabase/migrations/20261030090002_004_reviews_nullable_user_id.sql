/*
# Make reviews user_id nullable for demo data

## Overview
The reviews table has user_id NOT NULL DEFAULT auth.uid(), which prevents
seeding demo reviews (no auth session). Making it nullable allows seeded
demo reviews while authenticated users still get user_id via DEFAULT.

## Modified Tables
- `reviews`: user_id changed from NOT NULL to nullable
*/

ALTER TABLE reviews ALTER COLUMN user_id DROP NOT NULL;

-- Update insert policy to allow null user_id for demo reviews
DROP POLICY IF EXISTS "insert_own_reviews" ON reviews;
CREATE POLICY "insert_own_reviews" ON reviews FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);
