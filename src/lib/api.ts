import { supabase } from './supabase';
import { LRI, PDI } from './bidi';
import type { City, Company, Trip, TripWithDetails, BookingWithDetails, CompanyWithRoutes, Route, Review, TripPassenger, Payment } from './types';

export async function fetchCities(): Promise<City[]> {
  const { data, error } = await supabase.from('cities').select('*').order('name');
  if (error) throw error;
  return data ?? [];
}

export async function fetchCompanies(): Promise<Company[]> {
  const { data, error } = await supabase.from('companies').select('*').order('name');
  if (error) throw error;
  const companies = (data ?? []) as Company[];
  const stats = await fetchReviewStats(companies.map((c) => c.id));
  return companies.map((c) => ({ ...c, ...stats.get(c.id) }));
}

// Honest ratings: a company's displayed rating is the mean of its REAL
// review rows, never the stored `rating` seed (migration 001 stamped every
// company 4.0 at birth). One SELECT per loader, grouped client-side; a
// company with no reviews gets count 0 and avg null ("New").
export async function fetchReviewStats(
  companyIds: string[]
): Promise<Map<string, { review_count: number; avg_rating: number | null }>> {
  const stats = new Map<string, { review_count: number; avg_rating: number | null }>();
  for (const id of companyIds) stats.set(id, { review_count: 0, avg_rating: null });
  if (companyIds.length === 0) return stats;
  const { data, error } = await supabase
    .from('reviews')
    .select('company_id, rating')
    .in('company_id', companyIds);
  if (error) throw error;
  const sums = new Map<string, { sum: number; count: number }>();
  for (const r of (data ?? []) as { company_id: string; rating: number }[]) {
    const cur = sums.get(r.company_id) ?? { sum: 0, count: 0 };
    cur.sum += r.rating;
    cur.count += 1;
    sums.set(r.company_id, cur);
  }
  for (const [id, { sum, count }] of sums) {
    stats.set(id, { review_count: count, avg_rating: count > 0 ? sum / count : null });
  }
  return stats;
}

export async function fetchCompany(companyId: string): Promise<CompanyWithRoutes | null> {
  const { data: company, error } = await supabase
    .from('companies')
    .select('*')
    .eq('id', companyId)
    .maybeSingle();

  if (error) throw error;
  if (!company) return null;

  const [routesResult, reviewsResult] = await Promise.all([
    supabase
      .from('routes')
      .select('*, origin_city:cities!routes_origin_city_id_fkey(*), destination_city:cities!routes_destination_city_id_fkey(*)')
      .eq('company_id', companyId),
    supabase
      .from('reviews')
      .select('*')
      .eq('company_id', companyId)
      .order('created_at', { ascending: false }),
  ]);

  const reviews = (reviewsResult.data ?? []) as Review[];
  const avgRating = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : null;

  return {
    ...company,
    routes: (routesResult.data ?? []) as (Route & { origin_city?: City; destination_city?: City })[],
    reviews,
    review_count: reviews.length,
    avg_rating: avgRating,
  };
}

export async function addReview(
  companyId: string,
  rating: number,
  comment: string,
  authorName: string
): Promise<{ error: string | null }> {
  // Validate here too — the database policy (migration 010) enforces the
  // same limits for direct API callers, but the app should fail politely.
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { error: 'Please choose a rating between 1 and 5 stars.' };
  }
  const cleanComment = comment.trim();
  const cleanAuthor = authorName.trim();
  if (cleanComment.length === 0 || cleanComment.length > 1000) {
    return { error: 'Please write a review of up to 1000 characters.' };
  }
  if (cleanAuthor.length === 0 || cleanAuthor.length > 80) {
    return { error: 'Please add your name (up to 80 characters).' };
  }
  const { error } = await supabase
    .from('reviews')
    .insert({ company_id: companyId, rating, comment: cleanComment, author_name: cleanAuthor });
  return { error: error?.message ?? null };
}

export async function fetchTrips(
  fromCityId: string,
  toCityId: string,
  date: string
): Promise<TripWithDetails[]> {
  const { data: routes, error: routeErr } = await supabase
    .from('routes')
    .select('id')
    .eq('origin_city_id', fromCityId)
    .eq('destination_city_id', toCityId);

  if (routeErr) throw routeErr;
  if (!routes || routes.length === 0) return [];

  const routeIds = routes.map((r) => r.id);

  const { data: trips, error: tripErr } = await supabase
    .from('trips')
    .select('*')
    .in('route_id', routeIds)
    .eq('departure_date', date)
    .eq('status', 'active')
    .order('departure_time');

  if (tripErr) throw tripErr;
  if (!trips || trips.length === 0) return [];

  return await enrichTrips(trips, routeIds);
}

// Read-only availability scan for the no-trips empty state: which days in
// a window actually have buses on this route, so a passenger whose day is
// empty gets the nearest REAL alternative instead of a dead end. SELECTs
// only — no hold, booking or payment is touched.
export async function fetchTripDates(
  fromCityId: string,
  toCityId: string,
  fromDate: string,
  toDate: string
): Promise<{ date: string; count: number }[]> {
  const { data: routes, error: routeErr } = await supabase
    .from('routes')
    .select('id')
    .eq('origin_city_id', fromCityId)
    .eq('destination_city_id', toCityId);

  if (routeErr) throw routeErr;
  if (!routes || routes.length === 0) return [];

  const { data: trips, error: tripErr } = await supabase
    .from('trips')
    .select('departure_date')
    .in('route_id', routes.map((r) => r.id))
    .gte('departure_date', fromDate)
    .lte('departure_date', toDate)
    .eq('status', 'active');

  if (tripErr) throw tripErr;

  const counts = new Map<string, number>();
  for (const tr of trips ?? []) {
    counts.set(tr.departure_date, (counts.get(tr.departure_date) ?? 0) + 1);
  }
  return [...counts.entries()]
    .map(([date, count]) => ({ date, count }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

async function enrichTrips(trips: Trip[], routeIds: string[]): Promise<TripWithDetails[]> {
  const companyIds = [...new Set(trips.map((t) => t.company_id))];
  const [{ data: companies }, { data: routesFull }, { data: seats }, { data: heldSeats }, stats] = await Promise.all([
    supabase.from('companies').select('*').in('id', companyIds),
    supabase
      .from('routes')
      .select('*, origin_city:cities!routes_origin_city_id_fkey(*), destination_city:cities!routes_destination_city_id_fkey(*)')
      .in('id', routeIds),
    supabase.from('taken_seats').select('trip_id, seat_number').in('trip_id', trips.map((t) => t.id)),
    supabase.from('held_seats').select('trip_id, seat_number').in('trip_id', trips.map((t) => t.id)),
    fetchReviewStats(companyIds),
  ]);

  const companyMap = new Map(
    (companies ?? []).map((c) => [c.id, { ...c, ...stats.get(c.id) } as Company])
  );
  const routeMap = new Map((routesFull ?? []).map((r) => [r.id, r]));
  const seatsByTrip = new Map<string, number[]>();
  for (const s of seats ?? []) {
    const arr = seatsByTrip.get(s.trip_id) ?? [];
    arr.push(s.seat_number);
    seatsByTrip.set(s.trip_id, arr);
  }
  const heldByTrip = new Map<string, number[]>();
  for (const s of heldSeats ?? []) {
    const arr = heldByTrip.get(s.trip_id) ?? [];
    arr.push(s.seat_number);
    heldByTrip.set(s.trip_id, arr);
  }

  return trips.map((t) => ({
    ...t,
    company: companyMap.get(t.company_id),
    route: routeMap.get(t.route_id),
    booked_seats: seatsByTrip.get(t.id) ?? [],
    held_seats: heldByTrip.get(t.id) ?? [],
  }));
}

export async function fetchTrip(tripId: string): Promise<TripWithDetails | null> {
  const { data: trip, error } = await supabase
    .from('trips')
    .select('*')
    .eq('id', tripId)
    .maybeSingle();

  if (error) throw error;
  if (!trip) return null;

  const [{ data: company }, { data: route }, { data: seats }, { data: heldSeats }] = await Promise.all([
    supabase.from('companies').select('*').eq('id', trip.company_id).maybeSingle(),
    supabase
      .from('routes')
      .select('*, origin_city:cities!routes_origin_city_id_fkey(*), destination_city:cities!routes_destination_city_id_fkey(*)')
      .eq('id', trip.route_id)
      .maybeSingle(),
    supabase.from('taken_seats').select('seat_number').eq('trip_id', tripId),
    supabase.from('held_seats').select('seat_number').eq('trip_id', tripId),
  ]);

  return {
    ...trip,
    company: company ?? undefined,
    route: route ?? undefined,
    booked_seats: (seats ?? []).map((s) => s.seat_number),
    held_seats: (heldSeats ?? []).map((s) => s.seat_number),
  };
}

// One booking/hold may cover at most this many seats. Generous for a
// family or group, small enough that one account cannot lock a whole bus
// (or ten buses) at once. The database additionally enforces that every
// seat number exists on the bus (migration 010).
export const MAX_SEATS_PER_BOOKING = 20;

// Shared seat-list validation for holdSeats / createBooking. Returns a
// human-readable error or null when the list is clean: positive integers,
// no duplicates, within the bus's real seat count, count-capped.
export function validateSeatNumbers(seatNumbers: number[], totalSeats: number): string | null {
  if (!Array.isArray(seatNumbers) || seatNumbers.length === 0) {
    return 'Please choose at least one seat.';
  }
  if (seatNumbers.length > MAX_SEATS_PER_BOOKING) {
    return `You can book at most ${MAX_SEATS_PER_BOOKING} seats at a time. For a bigger group, please contact the company office.`;
  }
  const seen = new Set<number>();
  for (const sn of seatNumbers) {
    if (!Number.isInteger(sn) || sn < 1 || sn > totalSeats) {
      return 'One of the selected seats does not exist on this bus. Please pick again.';
    }
    if (seen.has(sn)) {
      return 'The same seat was selected twice. Please pick again.';
    }
    seen.add(sn);
  }
  return null;
}

export interface MyHold {
  seat_number: number;
  expires_at: string;
}

// My own still-valid holds on this trip (seat_holds is owner-only via RLS,
// so this only ever returns the signed-in user's holds).
export async function fetchMyHolds(tripId: string): Promise<MyHold[]> {
  const { data, error } = await supabase
    .from('seat_holds')
    .select('seat_number, expires_at')
    .eq('trip_id', tripId)
    .gt('expires_at', new Date().toISOString())
    .order('seat_number');
  if (error) return [];
  return (data ?? []) as MyHold[];
}

// Lock the chosen seats for this user for 10 minutes while they check out.
// The database UNIQUE(trip_id, seat_number) guarantees only one holder.
export async function holdSeats(
  tripId: string,
  seatNumbers: number[]
): Promise<{ expiresAt: string } | { error: string }> {
  // Validate BEFORE touching any existing holds, so a bad request can
  // never wipe a good selection. The trip lookup also gives us the real
  // seat count to validate against.
  const { data: trip } = await supabase
    .from('trips')
    .select('total_seats')
    .eq('id', tripId)
    .maybeSingle();
  if (!trip) return { error: 'Trip not found.' };
  const invalid = validateSeatNumbers(seatNumbers, trip.total_seats);
  if (invalid) return { error: invalid };

  // Expired holds still block the UNIQUE rule until removed — clear them first.
  await supabase.rpc('cleanup_expired_holds');

  // Replace any holds I already have on this trip with the new selection.
  await supabase.from('seat_holds').delete().eq('trip_id', tripId);

  const rows = seatNumbers.map((sn) => ({ trip_id: tripId, seat_number: sn }));
  const { data, error } = await supabase.from('seat_holds').insert(rows).select('expires_at');

  if (error) {
    if (error.code === '23505') {
      return { error: 'One of your seats was just taken or held by someone else. Please pick again.' };
    }
    return { error: error.message };
  }

  const expiresAt =
    (data ?? []).map((r) => r.expires_at as string).sort()[0] ??
    new Date(Date.now() + 10 * 60 * 1000).toISOString();
  return { expiresAt };
}

export async function fetchBookings(): Promise<BookingWithDetails[]> {
  const { data: bookings, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  if (!bookings || bookings.length === 0) return [];

  const companyIds = [...new Set(bookings.map((b) => b.company_id))];
  const tripIds = [...new Set(bookings.map((b) => b.trip_id))];

  const [{ data: companies }, { data: trips }, { data: seats }] = await Promise.all([
    supabase.from('companies').select('*').in('id', companyIds),
    supabase.from('trips').select('*').in('id', tripIds),
    supabase.from('booking_seats').select('*').in('booking_id', bookings.map((b) => b.id)),
  ]);

  const tripRouteIds = [...new Set((trips ?? []).map((t) => t.route_id))];
  const { data: routes } = await supabase
    .from('routes')
    .select('*, origin_city:cities!routes_origin_city_id_fkey(*), destination_city:cities!routes_destination_city_id_fkey(*)')
    .in('id', tripRouteIds);

  const companyMap = new Map((companies ?? []).map((c) => [c.id, c]));
  const tripMap = new Map((trips ?? []).map((t) => [t.id, t]));
  const routeMap = new Map((routes ?? []).map((r) => [r.id, r]));
  const seatsByBooking = new Map<string, number[]>();
  for (const s of seats ?? []) {
    const arr = seatsByBooking.get(s.booking_id) ?? [];
    arr.push(s.seat_number);
    seatsByBooking.set(s.booking_id, arr);
  }

  return bookings.map((b) => ({
    ...b,
    company: companyMap.get(b.company_id),
    trip: tripMap.get(b.trip_id)
      ? { ...tripMap.get(b.trip_id)!, route: routeMap.get(tripMap.get(b.trip_id)!.route_id) }
      : undefined,
    seats: (seats ?? [])
      .filter((s) => s.booking_id === b.id)
      .map((s) => ({ id: s.id, booking_id: s.booking_id, trip_id: s.trip_id, seat_number: s.seat_number })),
  }));
}

// Ask the server (the verify-turnstile Edge Function) whether a
// Cloudflare Turnstile token is genuine. The secret key lives only
// inside that function — the browser can never answer this itself.
export async function verifyTurnstile(token: string): Promise<boolean> {
  try {
    const { data, error } = await supabase.functions.invoke('verify-turnstile', {
      body: { token },
    });
    if (error) return false;
    return (data as { success?: boolean } | null)?.success === true;
  } catch {
    return false;
  }
}

export async function createBooking(
  tripId: string,
  companyId: string,
  seatNumbers: number[],
  passengerName: string,
  passengerPhone: string,
  passengerIdNumber: string | null,
  totalAmount: number,
  insuranceAdded: boolean,
  insuranceAmount: number,
  opts?: { channel?: 'online' | 'office'; paymentMethod?: 'cash_office' | 'hesabpay' }
): Promise<{ id: string; booking_ref: string } | { error: string }> {
  // Verify the trip is real and belongs to the stated company, and that
  // every seat exists on this bus — before writing anything. (Migration
  // 010 enforces the same rules at the database for direct API callers.)
  const { data: trip } = await supabase
    .from('trips')
    .select('company_id, total_seats')
    .eq('id', tripId)
    .maybeSingle();
  if (!trip) return { error: 'Trip not found.' };
  if (trip.company_id !== companyId) return { error: 'This trip does not belong to that company.' };
  const invalid = validateSeatNumbers(seatNumbers, trip.total_seats);
  if (invalid) return { error: invalid };
  if (!passengerName.trim() || passengerName.trim().length > 120) {
    return { error: 'Please enter the passenger name (up to 120 characters).' };
  }
  if (!passengerPhone.trim() || passengerPhone.trim().length > 30) {
    return { error: 'Please enter the passenger phone number (up to 30 characters).' };
  }
  if (!Number.isFinite(totalAmount) || totalAmount < 0) {
    return { error: 'Invalid booking total.' };
  }

  // Booking references must be unguessable — crypto-random, never
  // sequential. Two 5-char draws from a 32-char alphabet (~50 bits)
  // ride on top of the timestamp segment; the column is UNIQUE, so
  // even a freak collision fails safe instead of duplicating.
  const REF_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const rand = () =>
    Array.from(crypto.getRandomValues(new Uint8Array(5)), (b) => REF_ALPHABET[b % 32]).join('');
  const bookingRef = `AFG-${Date.now().toString(36).toUpperCase()}-${rand()}${rand()}`;
  const channel = opts?.channel ?? 'online';

  const { data: booking, error: bookingErr } = await supabase
    .from('bookings')
    .insert({
      trip_id: tripId,
      company_id: companyId,
      booking_ref: bookingRef,
      passenger_name: passengerName,
      passenger_phone: passengerPhone,
      passenger_id_number: passengerIdNumber,
      total_amount: totalAmount,
      insurance_added: insuranceAdded,
      insurance_amount: insuranceAmount,
      status: 'confirmed',
      // Office (walk-in) sales are paid in cash at the desk at the moment
      // of sale; online bookings stay 'pending' until online payment lands.
      sales_channel: channel,
      payment_status: channel === 'office' ? 'paid' : 'pending',
    })
    .select('id, booking_ref')
    .single();

  if (bookingErr) return { error: bookingErr.message };

  const seatRows = seatNumbers.map((sn) => ({
    booking_id: booking.id,
    trip_id: tripId,
    seat_number: sn,
  }));

  const { error: seatErr } = await supabase.from('booking_seats').insert(seatRows);

  if (seatErr) {
    await supabase.from('bookings').delete().eq('id', booking.id);
    if (seatErr.code === '23505') {
      return { error: 'One or more selected seats were just booked by someone else. Please try again.' };
    }
    return { error: seatErr.message };
  }

  // Record the payment in the ledger (migration 009). Today every
  // booking is cash-at-office: office sales are already paid in cash at
  // the desk, online bookings stay 'pending' until staff collect. When
  // the HesabPay merchant account exists, online checkout will pass
  // paymentMethod 'hesabpay' and the row will be flipped to 'paid' only
  // on HesabPay's confirmation. The booking is the source of truth — if
  // this insert fails we log it and still return the confirmed booking.
  const paymentMethod = opts?.paymentMethod ?? 'cash_office';
  const { error: paymentErr } = await supabase.from('payments').insert({
    booking_id: booking.id,
    method: paymentMethod,
    amount: totalAmount,
    status: channel === 'office' ? 'paid' : 'pending',
    paid_at: channel === 'office' ? new Date().toISOString() : null,
  });
  if (paymentErr) {
    console.error('Booking confirmed but payment record failed:', paymentErr.message);
  }

  // Booking confirmed — my seat holds for this trip have done their job.
  // Best effort: if this delete fails, the holds simply expire on their own.
  await supabase.from('seat_holds').delete().eq('trip_id', tripId);

  return { id: booking.id, booking_ref: booking.booking_ref };
}

// The latest payment recorded for a booking (null if none exists —
// e.g. bookings created before the payments ledger, migration 009).
export async function fetchBookingPayment(bookingId: string): Promise<Payment | null> {
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('booking_id', bookingId)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();
  if (error) return null;
  return (data as Payment) ?? null;
}

// Office staff collected the cash for an online booking: mark its
// pending payment(s) paid and mirror it onto the booking row. The
// payments_staff_update policy (migration 009) restricts this to the
// booking's own company staff (or admins).
export async function markCashPaymentPaid(bookingId: string): Promise<{ error: string | null }> {
  const now = new Date().toISOString();
  const { error: payErr } = await supabase
    .from('payments')
    .update({ status: 'paid', paid_at: now })
    .eq('booking_id', bookingId)
    .eq('status', 'pending');
  if (payErr) return { error: payErr.message };
  const { error } = await supabase
    .from('bookings')
    .update({ payment_status: 'paid' })
    .eq('id', bookingId);
  return { error: error?.message ?? null };
}

export async function cancelBooking(bookingId: string): Promise<{ error: string | null }> {
  // Free the seats first so they can be sold again (UNIQUE(trip_id, seat_number)
  // would otherwise block them forever), then mark the booking cancelled.
  const { error: seatErr } = await supabase.from('booking_seats').delete().eq('booking_id', bookingId);
  if (seatErr) return { error: seatErr.message };
  const { error } = await supabase
    .from('bookings')
    .update({ status: 'cancelled', cancelled_at: new Date().toISOString() })
    .eq('id', bookingId);
  return { error: error?.message ?? null };
}

// ============ STEP 4: COMPANY OPERATIONS ============

export interface CreateTripInput {
  company_id: string;
  route_id: string;
  departure_date: string; // YYYY-MM-DD
  departure_time: string; // HH:MM
  fare: number;
  bus_type: string;
  total_seats: number;
}

// Staff create a trip for their own company (RLS pins company_id to the
// staff member's company). New trips start 'active' — the status the
// passenger search looks for. There is no available_seats column: seat
// availability is always computed from booking_seats / taken_seats.
export async function createTrip(input: CreateTripInput): Promise<{ error: string | null }> {
  // Sane ranges, mirrored by database CHECKs in migration 010.
  if (!Number.isFinite(input.fare) || input.fare < 0) {
    return { error: 'Fare must be 0 or more.' };
  }
  if (!Number.isInteger(input.total_seats) || input.total_seats < 1 || input.total_seats > 300) {
    return { error: 'Seat count must be between 1 and 300.' };
  }
  if (!input.departure_date || !input.departure_time || !input.bus_type.trim()) {
    return { error: 'Please fill in the date, time and bus type.' };
  }
  const { error } = await supabase.from('trips').insert({
    company_id: input.company_id,
    route_id: input.route_id,
    departure_date: input.departure_date,
    departure_time: input.departure_time,
    fare: input.fare,
    bus_type: input.bus_type,
    total_seats: input.total_seats,
    status: 'active',
  });
  return { error: error?.message ?? null };
}

export type UpdateTripFields = Partial<{
  departure_date: string;
  departure_time: string;
  fare: number;
  bus_type: string;
  total_seats: number;
  status: string;
}>;

export async function updateTrip(id: string, fields: UpdateTripFields): Promise<{ error: string | null }> {
  if (fields.fare !== undefined && (!Number.isFinite(fields.fare) || fields.fare < 0)) {
    return { error: 'Fare must be 0 or more.' };
  }
  if (
    fields.total_seats !== undefined &&
    (!Number.isInteger(fields.total_seats) || fields.total_seats < 1 || fields.total_seats > 300)
  ) {
    return { error: 'Seat count must be between 1 and 300.' };
  }
  const { error } = await supabase.from('trips').update(fields).eq('id', id);
  return { error: error?.message ?? null };
}

// Routes belonging to one company, with city names — for the dashboard's
// trip form and trip lists.
export async function fetchCompanyRoutes(
  companyId: string
): Promise<(Route & { origin_city?: City; destination_city?: City })[]> {
  const { data, error } = await supabase
    .from('routes')
    .select('*, origin_city:cities!routes_origin_city_id_fkey(*), destination_city:cities!routes_destination_city_id_fkey(*)')
    .eq('company_id', companyId)
    .order('created_at');
  if (error) throw error;
  return (data ?? []) as (Route & { origin_city?: City; destination_city?: City })[];
}

// The passenger manifest for one trip: every confirmed booking with its
// seats, sorted by smallest seat number so staff can call the bus in order.
export async function fetchTripPassengers(tripId: string): Promise<TripPassenger[]> {
  const { data: bookings, error } = await supabase
    .from('bookings')
    .select('*')
    .eq('trip_id', tripId)
    .eq('status', 'confirmed')
    .order('created_at');

  if (error) throw error;
  if (!bookings || bookings.length === 0) return [];

  const { data: seats } = await supabase
    .from('booking_seats')
    .select('*')
    .in('booking_id', bookings.map((b) => b.id));

  const seatsByBooking = new Map<string, number[]>();
  for (const s of seats ?? []) {
    const arr = seatsByBooking.get(s.booking_id) ?? [];
    arr.push(s.seat_number);
    seatsByBooking.set(s.booking_id, arr);
  }

  return bookings
    .map((b) => ({
      booking_id: b.id,
      booking_ref: b.booking_ref,
      passenger_name: b.passenger_name,
      passenger_phone: b.passenger_phone,
      seats: (seatsByBooking.get(b.id) ?? []).sort((a, c) => a - c),
      sales_channel: (b.sales_channel ?? 'online') as 'online' | 'office',
      payment_status: (b.payment_status ?? 'pending') as string,
      checked_in_at: b.checked_in_at ?? null,
      total_price: Number(b.total_amount),
    }))
    .sort((a, c) => (a.seats[0] ?? Number.MAX_SAFE_INTEGER) - (c.seats[0] ?? Number.MAX_SAFE_INTEGER));
}

// Verify a ticket at boarding. Accepts either a bare booking ref or the
// full QR payload from TicketPage: RAAH-TICKET|<ref>|<trip_id>|SEATS:<csv>.
export async function verifyTicket(
  refOrQrText: string
): Promise<{ booking: BookingWithDetails } | { error: string }> {
  const input = refOrQrText.trim();
  const ref = input.startsWith('RAAH-TICKET|') ? (input.split('|')[1] ?? '').trim() : input;
  if (!ref) return { error: 'Ticket not found' };

  const { data: booking, error } = await supabase
    .from('bookings')
    .select('*')
    .eq('booking_ref', ref)
    .maybeSingle();

  if (error) return { error: error.message };
  if (!booking) return { error: 'Ticket not found' };

  const [{ data: company }, { data: trip }, { data: seats }] = await Promise.all([
    supabase.from('companies').select('*').eq('id', booking.company_id).maybeSingle(),
    supabase.from('trips').select('*').eq('id', booking.trip_id).maybeSingle(),
    supabase.from('booking_seats').select('*').eq('booking_id', booking.id),
  ]);

  let route;
  if (trip) {
    const { data: r } = await supabase
      .from('routes')
      .select('*, origin_city:cities!routes_origin_city_id_fkey(*), destination_city:cities!routes_destination_city_id_fkey(*)')
      .eq('id', trip.route_id)
      .maybeSingle();
    route = r ?? undefined;
  }

  return {
    booking: {
      ...booking,
      company: company ?? undefined,
      trip: trip ? { ...trip, route } : undefined,
      seats: (seats ?? []).map((s) => ({
        id: s.id,
        booking_id: s.booking_id,
        trip_id: s.trip_id,
        seat_number: s.seat_number,
      })),
    },
  };
}

// Mark a passenger as boarded. The staff_update_company_bookings policy
// (migration 008) restricts this to the booking's own company staff/admins.
export async function checkInBooking(
  bookingId: string,
  staffUserId: string
): Promise<{ error: string | null }> {
  const { error } = await supabase
    .from('bookings')
    .update({ checked_in_at: new Date().toISOString(), checked_in_by: staffUserId })
    .eq('id', bookingId);
  return { error: error?.message ?? null };
}

/** Clock time in the passenger's language. English keeps the old
 * 12-hour reading ("3:20 PM", byte-identical). Dari/Pashto take the
 * locale's own 24-hour clock (fa-AF/ps-AF default hourCycle h23 —
 * Afghan timetables print 24-hour times, and the booking guides'
 * rule is that a booking page follows the region's clock, not the
 * visitor's). Gregorian calendar, Eastern digits for fa/ps (the
 * locale default — TOLOnews, CLDR fa-AF); fares and identifiers
 * stay Latin by their own formatters. hourCycle is pinned, not left
 * to the device: even a trimmed-ICU fallback still renders "15:20",
 * never a leaked "PM". Times here are local wall-clock times —
 * departure is 15:20 where the bus leaves, never converted. */
export function formatTime(time: string, lang?: string): string {
  const [h, m] = time.split(':');
  const hour = parseInt(h, 10);
  const l = resolveDateLang(lang);
  if (l === 'en') {
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour}:${m} ${ampm}`;
  }
  if (!Number.isFinite(hour)) return time;
  const d = new Date();
  d.setHours(hour, parseInt(m, 10) || 0, 0, 0);
  const fmt = new Intl.DateTimeFormat(uiDateLocale(l), {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  if (fmt.resolvedOptions().locale.startsWith(l)) return fmt.format(d);
  // Trimmed ICU (some Android/Chrome builds ship no Pashto — and on
  // some devices no Dari — time data and silently fall back to a Latin
  // locale): compose by hand with Eastern digits, the same discipline
  // as formatDate's Pashto fallback. Without this the clock reads
  // "07:30" on a fa/ps page while every other number reads Eastern.
  const mm = parseInt(m, 10) || 0;
  return `${toEasternDigits(hour, l).padStart(2, '۰')}:${toEasternDigits(mm, l).padStart(2, '۰')}`;
}

// Duration unit words in the UI language. Dari/Pashto nouns do not
// inflect with number (Session 5), so one word each covers 1 and 8.
// Pashto uses the counted forms ساعته / دقیقې — the same words the
// dictionaries already use ('2 ساعته', 'په څو دقیقو کې').
const DURATION_WORDS = {
  en: { h: 'h', m: 'm' },
  fa: { h: 'ساعت', m: 'دقیقه' },
  ps: { h: 'ساعته', m: 'دقیقې' },
} as const;

/** Eastern Arabic digits for a number, fa/ps display only: 8 → ۸.
 * English returns the number unchanged (Latin). Used by the
 * hand-composed fallbacks (formatDuration, formatDate's Pashto
 * fallback, formatShamsiDate's fallback) so a trimmed-ICU device
 * renders the same digits as a full-ICU one — the Intl paths get
 * Eastern digits from the locale itself. Fares, seat numbers, ticket
 * refs and codes never pass through here; they stay Latin. */
export function toEasternDigits(n: number, lang?: string): string {
  const l = resolveDateLang(lang);
  if (l === 'en') return String(n);
  return String(n).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

/** Journey length in the passenger's language: "8h 20m" in English,
 * "8 ساعت 20 دقیقه" in Dari, "8 ساعته 20 دقیقې" in Pashto. Digits
 * are Eastern for fa/ps (۸ ساعت ۲۰ دقیقه) — the same digits the
 * dictionaries' prose already uses — and Latin in English. No new
 * dictionary keys — the two words live here beside the Shamsi month
 * names, the same precedent as formatDate. */
export function formatDuration(minutes: number, lang?: string): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const l = resolveDateLang(lang);
  if (l === 'en') return m > 0 ? `${h}h ${m}m` : `${h}h`;
  const w = DURATION_WORDS[l];
  const dh = toEasternDigits(h, l);
  const dm = toEasternDigits(m, l);
  return m > 0 ? `${dh} ${w.h} ${dm} ${w.m}` : `${dh} ${w.h}`;
}

/** Arrival for a trip: departure + journey duration, returned as a clock
 * time plus how many calendar days later it lands (0 = same day,
 * 1 = next day). Built on local Dates exactly like TrackingPage, so the
 * day boundary follows the passenger's own clock — never UTC (the
 * dates.ts discipline). Returns null when the departure won't parse. */
export function arrivalInfo(
  departureDate: string,
  departureTime: string,
  durationMinutes: number
): { time: string; plusDays: number } | null {
  const dep = new Date(`${departureDate}T${departureTime}`);
  if (isNaN(dep.getTime())) return null;
  const arr = new Date(dep.getTime() + durationMinutes * 60000);
  const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const plusDays = Math.round((startOfDay(arr) - startOfDay(dep)) / 86400000);
  return { time: formatTime(arr.toTimeString().slice(0, 8)), plusDays };
}

export function formatAFN(amount: number): string {
  // Session 9 tiny fix (fresh eyes): a bare "3,000 AFN" reorders to
  // "AFN 3,000" inside RTL prose — the number is a weak run and the Latin
  // code is strong LTR, so the bidi algorithm puts the code first. The
  // fare is an identity string like a seat list (bidi.ts): it never
  // reorders. One central fix — all 43 call sites render through here,
  // JSX spans and t() interpolations alike — so the LRI/PDI isolate pair
  // rides in the value itself (W3C plain-text rule; harmless in EN, where
  // an LTR run inside an LTR paragraph is a no-op).
  return `${LRI}${Math.round(amount).toLocaleString()} AFN${PDI}`;
}

/** The persisted UI language ('raah-lang'), read synchronously so plain
 * formatters can speak the passenger's language without a hook. */
export function activeUiLang(): 'en' | 'fa' | 'ps' {
  try {
    const saved = localStorage.getItem('raah-lang');
    return saved === 'fa' || saved === 'ps' ? saved : 'en';
  } catch {
    return 'en';
  }
}

type DateLang = 'en' | 'fa' | 'ps';

function resolveDateLang(lang?: string): DateLang {
  return lang === 'fa' || lang === 'ps' || lang === 'en' ? lang : activeUiLang();
}

/** BCP 47 locale for Gregorian dates in a UI language. fa/ps default to
 * the Solar Hijri calendar in ICU, so the Gregorian calendar is named
 * explicitly; the numbering is the locale default — Eastern digits
 * for fa/ps (CLDR fa-AF/ps-AF), Latin for English. Fares and
 * identifiers stay Latin by their own formatters, not this one. */
export function uiDateLocale(lang?: string): string {
  const l = resolveDateLang(lang);
  return l === 'fa' ? 'fa-AF-u-ca-gregory' : l === 'ps' ? 'ps-AF-u-ca-gregory' : 'en-US';
}

// Afghan month/weekday names for the hand-composed Pashto fallback
// below (official Afghan Pashto Shamsi names; CLDR Pashto Gregorian
// names). Used only when the device's ICU has no Pashto date data.
const PS_WEEKDAYS = ['يونۍ', 'دوشنبې', 'درېنۍ', 'څلورنۍ', 'پینځنۍ', 'جمعه', 'اونۍ']; // Sun..Sat
const PS_GREG_MONTHS = ['جنوري', 'فبروري', 'مارچ', 'اپرېل', 'می', 'جون', 'جولای', 'اګست', 'سپټمبر', 'اکتوبر', 'نومبر', 'ډسمبر'];
const SHAMSI_MONTHS_FA = ['حمل', 'ثور', 'جوزا', 'سرطان', 'اسد', 'سنبله', 'میزان', 'عقرب', 'قوس', 'جدي', 'دلو', 'حوت'];
const SHAMSI_MONTHS_PS = ['وری', 'غویی', 'غبرګولي', 'چنګاښ', 'زمری', 'وږی', 'تله', 'لړم', 'ليندۍ', 'مرغومۍ', 'سلواغه', 'کب'];

/** Solar Hijri (day, month, year) numbers for a Gregorian date, via the
 * persian calendar in a base locale — Intl resolves this even in ICU
 * builds that carry no Dari/Pashto date data of their own. */
function shamsiParts(date: string): { day: number; month: number; year: number } | null {
  // en-US defaults to Latin numbering, so the parts parse to numbers
  // exactly as before; the display layer (formatShamsiDate) renders
  // Eastern digits for fa/ps.
  const parts = new Intl.DateTimeFormat('en-US-u-ca-persian', {
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
  }).formatToParts(new Date(date + 'T00:00:00'));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const day = get('day');
  const month = get('month');
  const year = get('year');
  return Number.isFinite(day) && Number.isFinite(month) && Number.isFinite(year) ? { day, month, year } : null;
}

export function formatDate(date: string, lang?: string): string {
  if (!date) return '';
  const l = resolveDateLang(lang);
  const d = new Date(date + 'T00:00:00');
  if (l === 'ps') {
    const fmt = new Intl.DateTimeFormat('ps-AF-u-ca-gregory', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
    if (fmt.resolvedOptions().locale.startsWith('ps')) return fmt.format(d);
    // Trimmed ICU (some Android/Chrome builds ship no Pashto date
    // data and silently fall back to English): compose by hand.
    // The day is Eastern digits, like the Intl path.
    return `${PS_WEEKDAYS[d.getDay()]}، ${toEasternDigits(d.getDate(), l)} ${PS_GREG_MONTHS[d.getMonth()]}`;
  }
  if (l === 'fa') {
    // 2026-11-20 (fresh eyes, Dari wording pass): ICU's fa-AF SHORT-month
    // pattern puts the month before the day ("شنبه، نومبر 21") — but the
    // Persian convention is day first: fa-IR short gives "21 نوامبر" and
    // fa-AF LONG gives "شنبه 21 نومبر". Only the fa-AF short pattern is
    // month-first, so compose by hand from the parts (weekday، day month),
    // the same shape as the Pashto hand fallback below. The month
    // spelling itself (نوامبر / نومبر) stays whatever the device's ICU
    // says — that varies by ICU version and is not ours to fix.
    const fmt = new Intl.DateTimeFormat(uiDateLocale(l), {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
    const parts = fmt.formatToParts(d);
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
    return `${get('weekday')}، ${get('day')} ${get('month')}`;
  }
  return d.toLocaleDateString(uiDateLocale(l), {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * The same day in the Solar Hijri (Shamsi) calendar — Afghanistan's
 * official calendar — via the browser's built-in persian calendar
 * (no library, no bytes). Dari/Pashto only; null in English, so callers
 * render it as an optional quiet second line. Display only: stored
 * dates and all booking logic stay Gregorian.
 */
export function formatShamsiDate(date: string, lang?: string): string | null {
  if (!date) return null;
  const l = resolveDateLang(lang);
  if (l === 'en') return null;
  const locale = l === 'fa' ? 'fa-AF-u-ca-persian' : 'ps-AF-u-ca-persian';
  const fmt = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  const resolved = fmt.resolvedOptions();
  if (resolved.calendar === 'persian' && resolved.locale.startsWith(l)) {
    // Pashto's formatter prefixes an era marker ("AP"); drop it — the
    // Shamsi month names (Aqrab, Laram…) already say which calendar.
    return fmt.formatToParts(new Date(date + 'T00:00:00'))
      .filter((p) => p.type !== 'era')
      .map((p) => p.value)
      .join('')
      .trim();
  }
  // ICU without Dari/Pashto date data: compose from the persian
  // calendar's numbers (resolved via a base locale) + Afghan names.
  // Day and year render Eastern, like the Intl path.
  const p = shamsiParts(date);
  if (!p) return null;
  const months = l === 'fa' ? SHAMSI_MONTHS_FA : SHAMSI_MONTHS_PS;
  return `${toEasternDigits(p.day, l)} ${months[p.month - 1]} ${toEasternDigits(p.year, l)}`;
}

export function canCancel(trip: { departure_date: string; departure_time: string } | undefined): boolean {
  if (!trip) return false;
  const departure = new Date(`${trip.departure_date}T${trip.departure_time}`);
  const now = new Date();
  const diffMs = departure.getTime() - now.getTime();
  return diffMs > 2 * 60 * 60 * 1000;
}
