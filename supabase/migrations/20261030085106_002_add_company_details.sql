/*
# Add company detail columns

## Overview
Adds columns for driver contact info, baggage policy, fleet details, amenities,
established year, email, and address to the companies table.

## Modified Tables
- `companies`: adds 8 new nullable columns
  - driver_name (text) - primary driver name
  - driver_phone (text) - driver contact number
  - baggage_weight_kg (int) - allowed baggage weight in kg
  - baggage_dimensions (text) - allowed baggage dimensions description
  - hand_luggage_allowed (boolean, default true) - whether hand luggage is allowed
  - fleet_size (int) - number of buses in fleet
  - amenities (text[]) - array of amenity names (AC, WiFi, etc.)
  - established_year (int) - year company was established
  - email (text) - company contact email
  - address (text) - company office address

## Security
- No policy changes needed. Existing public read policy covers new columns.
*/

ALTER TABLE companies
  ADD COLUMN IF NOT EXISTS driver_name text,
  ADD COLUMN IF NOT EXISTS driver_phone text,
  ADD COLUMN IF NOT EXISTS baggage_weight_kg int DEFAULT 20,
  ADD COLUMN IF NOT EXISTS baggage_dimensions text DEFAULT '55cm x 40cm x 20cm',
  ADD COLUMN IF NOT EXISTS hand_luggage_allowed boolean DEFAULT true,
  ADD COLUMN IF NOT EXISTS fleet_size int DEFAULT 10,
  ADD COLUMN IF NOT EXISTS amenities text[] DEFAULT ARRAY['Air Conditioning'],
  ADD COLUMN IF NOT EXISTS established_year int DEFAULT 2010,
  ADD COLUMN IF NOT EXISTS email text,
  ADD COLUMN IF NOT EXISTS address text;
