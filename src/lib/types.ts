export interface Profile {
  id: string;
  full_name: string;
  phone: string;
  role: 'passenger' | 'company_staff' | 'admin';
  company_id: string | null;
  created_at: string;
}

export interface Company {
  id: string;
  name: string;
  description: string;
  logo_url: string | null;
  color: string;
  // Legacy seed (migration 001 gave it DEFAULT 4.0). NEVER displayed: a
  // company with no reviews has no rating. Display goes through
  // review_count + avg_rating (below), derived from real review rows.
  rating: number | null;
  /** Real-review average; null when the company has no reviews yet. */
  avg_rating?: number | null;
  /** Number of real review rows behind avg_rating (0 = unrated, "New"). */
  review_count?: number;
  phone: string;
  driver_name: string | null;
  driver_phone: string | null;
  baggage_weight_kg: number | null;
  baggage_dimensions: string | null;
  hand_luggage_allowed: boolean | null;
  fleet_size: number | null;
  amenities: string[] | null;
  established_year: number | null;
  email: string | null;
  address: string | null;
}

export interface City {
  id: string;
  name: string;
  province: string;
  /** Dari display name (migration 012). Null/absent on rows seeded before it. */
  name_fa?: string | null;
  /** Pashto display name (migration 012). Null/absent on rows seeded before it. */
  name_ps?: string | null;
}

export interface Route {
  id: string;
  company_id: string;
  origin_city_id: string;
  destination_city_id: string;
  duration_minutes: number;
  base_fare: number;
}

export interface Trip {
  id: string;
  route_id: string;
  company_id: string;
  departure_date: string;
  departure_time: string;
  bus_type: string;
  total_seats: number;
  fare: number;
  status: string;
}

export interface Booking {
  id: string;
  user_id: string;
  trip_id: string;
  company_id: string;
  booking_ref: string;
  passenger_name: string;
  passenger_phone: string;
  passenger_id_number: string | null;
  total_amount: number;
  insurance_added: boolean;
  insurance_amount: number;
  status: string;
  sales_channel: 'online' | 'office';
  payment_status: string;
  checked_in_at: string | null;
  checked_in_by: string | null;
  created_at: string;
  cancelled_at: string | null;
}

export interface TripPassenger {
  booking_id: string;
  booking_ref: string;
  passenger_name: string;
  passenger_phone: string;
  seats: number[];
  sales_channel: 'online' | 'office';
  payment_status: string;
  checked_in_at: string | null;
  total_price: number;
}

export interface Payment {
  id: string;
  booking_id: string;
  user_id: string;
  method: 'cash_office' | 'hesabpay';
  amount: number;
  currency: string;
  status: 'pending' | 'paid' | 'failed' | 'refunded';
  provider_ref: string | null;
  paid_at: string | null;
  created_at: string;
}

export interface BookingSeat {
  id: string;
  booking_id: string;
  trip_id: string;
  seat_number: number;
}

export interface Review {
  id: string;
  company_id: string;
  user_id: string | null;
  rating: number;
  comment: string;
  author_name: string;
  created_at: string;
}

export interface TripWithDetails extends Trip {
  company?: Company;
  route?: Route & {
    origin_city?: City;
    destination_city?: City;
  };
  booked_seats?: number[];
  held_seats?: number[];
}

export interface BookingWithDetails extends Booking {
  company?: Company;
  trip?: Trip & {
    route?: Route & {
      origin_city?: City;
      destination_city?: City;
    };
  };
  seats?: BookingSeat[];
}

export interface CompanyWithRoutes extends Company {
  routes?: (Route & {
    origin_city?: City;
    destination_city?: City;
  })[];
  reviews?: Review[];
  review_count?: number;
  avg_rating?: number | null;
}
