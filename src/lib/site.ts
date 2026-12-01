import { isoDaysFromToday } from "./whatsapp";

/** Canonical origin. Used by metadata, robots, sitemap and structured data. */
export const SITE_URL = "https://thetaseyhotel.com";

/**
 * The hotel's Google listing, addressed by its Knowledge Graph id. Linking to it
 * from structured data ties this site to the listing so Google treats both as
 * one business. A kgmid URL opens the listing directly, so it is never
 * spell-corrected to "taste" the way a typed search for the name can be.
 */
export const GOOGLE_LISTING_URL = "https://www.google.com/search?kgmid=/g/11z_0qjm62";

/**
 * Opens Google's "write a review" box for the listing. The place id is the
 * listing's own id (it opens "The Tasey Hotel" in Google Maps), so the link
 * never depends on a typed search for the name.
 */
export const GOOGLE_REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJP3B1WyqxbTkROyWe-jVb9fY";

/**
 * Opens the hotel's place page in Google Maps via the Maps URLs API, keyed by the
 * same place id as the review link. (The share.google short link lands on a
 * Google search results page instead of Maps.)
 */
export const GOOGLE_MAPS_PLACE_URL =
  "https://www.google.com/maps/search/?api=1&query=The+Tasey+Hotel&query_place_id=ChIJP3B1WyqxbTkROyWe-jVb9fY";

export const HOTEL = {
  name: "The Tasey Hotel",
  legalName: "The Tasey Hotel",
  // Spellings people actually type. Google spell-corrects "Tasey" to "Taste",
  // so naming the variants in structured data helps it treat Tasey as a name.
  alternateNames: ["Tasey Hotel", "The Tasey", "Tasey Hotel Amer", "The Tasey Hotel Jaipur"],
  description:
    "The Tasey Hotel in Amer, Jaipur, with rooms, Haldi restaurant, Jhumka rooftop pool, event spaces, and nearby safaris.",
  // Locality matches the hotel's Google listing (Sisiyawas), confirmed by the
  // client on 30 October 2026. Keep the two identical so Google reads the site
  // and the listing as one business.
  street: "Near Nahargarh Biological Park, Sisiyawas, Delhi-Jaipur Highway, Amer",
  locality: "Jaipur",
  region: "Rajasthan",
  postalCode: "302028",
  country: "IN",
  // Hotel location supplied by the client on 20 October 2026.
  latitude: 27.0131268,
  longitude: 75.8787436,
  phones: ["+917073873670", "+919145824248"],
  priceRange: "₹₹",
  image: "/images/tasey-01.jpeg",
  logo: "/logo.png",
  email: "thetaseyhotel@gmail.com",
  instagramHandle: "thetasey_hotel",
  // Official profiles, emitted as schema.org `sameAs`. Instagram stays first:
  // the footer links it by index. The hotel runs two Instagram accounts; both
  // are listed so Google ties them to one business. Add Booking.com,
  // MakeMyTrip, TripAdvisor URLs here as they go live.
  sameAs: [
    "https://www.instagram.com/thetasey_hotel/",
    GOOGLE_LISTING_URL,
    "https://www.instagram.com/the_tasey_hotel/",
  ],
} as const;

/** The hotel's eGlobe booking page. Room ids come from the link the client shared on 1 Dec 2026. */
const EGLOBE_BOOKING_URL =
  "https://hotels.eglobe-solutions.com/thetaseyhotelgha/booking/hotels/the-tasey-hotels-jaipur";
const EGLOBE_ROOM_IDS: Record<string, string> = {
  "Executive Room": "120898",
  "Luxury Room": "120900",
  "Suite Room": "120902",
};

/** eGlobe link with the room, dates and guests the visitor already picked on this site. */
export function eglobeBookingUrl(
  d: { category?: string; checkIn?: string; checkOut?: string; guests?: string } = {},
): string {
  const p = new URLSearchParams();
  const roomId = d.category && EGLOBE_ROOM_IDS[d.category];
  if (roomId) p.set("roomId", roomId);
  const nights =
    d.checkIn && d.checkOut
      ? Math.round((Date.parse(d.checkOut) - Date.parse(d.checkIn)) / 86_400_000)
      : 0;
  // Without dates eGlobe picks today, which is often sold out, so default to tomorrow for 1 night.
  p.set("checkIn", nights > 0 && d.checkIn ? d.checkIn : isoDaysFromToday(1));
  p.set("nights", String(nights > 0 ? nights : 1));
  // Guests arrive as the hero's summary text, e.g. "3 Adults, 1 Child, 1 Room".
  p.set("adults", d.guests?.match(/(\d+) Adult/)?.[1] ?? "2");
  p.set("child", d.guests?.match(/(\d+) Child/)?.[1] ?? "0");
  return `${EGLOBE_BOOKING_URL}?${p}`;
}

/** Exact location pin; this does not imply a verified Google Business Profile. */
export const HOTEL_MAP_URL = `https://www.google.com/maps/search/?api=1&query=${HOTEL.latitude},${HOTEL.longitude}`;
