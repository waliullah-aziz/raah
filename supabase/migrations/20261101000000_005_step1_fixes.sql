/*
# Step 1 fixes (Muse, 2026-11-01)

1. taken_seats view
   Problem: booking_seats is readable only by the seat's owner (privacy),
   so the seat map could not see seats sold to OTHER passengers and showed
   them as free. This view exposes ONLY trip_id + seat_number for confirmed
   bookings — no names, no phones, no personal data — so everyone sees the
   true taken seats while privacy stays protected.

2. Cancelled bookings: their seat rows are deleted by the app when a
   booking is cancelled (see api.ts cancelBooking), so the UNIQUE(trip_id,
   seat_number) rule no longer blocks those seats forever. The view also
   only counts bookings with status = 'confirmed', as a second safety net.
*/

CREATE OR REPLACE VIEW public.taken_seats AS
SELECT bs.trip_id, bs.seat_number
FROM public.booking_seats bs
JOIN public.bookings b ON b.id = bs.booking_id
WHERE b.status = 'confirmed';

GRANT SELECT ON public.taken_seats TO anon, authenticated;
