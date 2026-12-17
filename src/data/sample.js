/**
 * SAMPLE CONTENT — NOT REAL BUSINESS DATA.
 *
 * Prices, tour inclusions, availability and reviews below are placeholders so
 * the new sections can be reviewed. Replace every value with figures and
 * quotes the owner confirms before this goes live. Reviews must only ever be
 * real quotes from real clients, published with their permission.
 *
 * While SAMPLE_MODE is true, every section that uses this file shows a small
 * "Sample" label so nobody mistakes it for real data.
 */
export const SAMPLE_MODE = true;

/** Prices in South African rand, per vehicle (not per person). */
export const PRICING = {
  currency: "R",
  airport: {
    label: "Airport transfer",
    service: "airport-transfer",
    zones: [
      { id: "cbd", label: "Cape Town city centre & Waterfront", price: 650 },
      { id: "atlantic", label: "Atlantic Seaboard (Sea Point to Camps Bay)", price: 750 },
      { id: "southern", label: "Southern Suburbs & Constantia", price: 650 },
      { id: "northern", label: "Northern Suburbs & Durbanville", price: 600 },
      { id: "stellenbosch", label: "Stellenbosch", price: 750 },
      { id: "paarl", label: "Paarl", price: 850 },
      { id: "franschhoek", label: "Franschhoek", price: 1100 },
    ],
  },
  business: {
    label: "Business transport",
    service: "business-transport",
    perHour: 450,
    minHours: 3,
    fullDay: { hours: 8, price: 3200 },
  },
  wine: {
    label: "Wine tour",
    service: "wine-tour",
    routes: [
      { id: "stellenbosch", label: "Stellenbosch", half: 2400, full: 3600 },
      { id: "franschhoek", label: "Franschhoek", half: 2800, full: 3900 },
      { id: "paarl", label: "Paarl", half: 2600, full: 3700 },
      { id: "custom", label: "Custom Winelands route", half: 2800, full: 4000 },
    ],
  },
  private: {
    label: "Private tour",
    service: "private-tour",
    half: 2200,
    full: 3400,
  },
  extras: [
    { id: "child-seat", label: "Child seat", price: 100 },
    { id: "extra-stop", label: "Extra stop on the way", price: 150 },
    { id: "meet-greet", label: "Name-board meet & greet", price: 0 },
  ],
  /** Pickups between 22:00 and 05:00. */
  lateNightPercent: 20,
  /** Over this many passengers we arrange a second vehicle. */
  seatsPerVehicle: 4,
};

/** "From" prices shown on the service and tour pages. */
export const FROM_PRICES = {
  airport: 600,
  business: PRICING.business.perHour,
  wine: 2400,
  private: PRICING.private.half,
};

export const TOUR_INCLUSIONS = {
  included: [
    "Private vehicle and driver for your group only",
    "Hotel or home pickup and drop-off",
    "Bottled water and phone charging on board",
    "Flexible stops: stay longer where you like it",
    "Help booking tastings and lunch",
  ],
  notIncluded: ["Tasting fees at the estates", "Meals and drinks", "Gratuities"],
  days: [
    { id: "half", label: "Half day", hours: "About 5 hours", estates: "2 to 3 estates" },
    { id: "full", label: "Full day", hours: "About 8 hours", estates: "3 to 4 estates and lunch" },
  ],
};

export const AIRPORT_STEPS = [
  {
    icon: "plane",
    title: "Share your flight",
    text: "Send your flight number when you book. We watch arrival times, so a delay doesn't cost you extra.",
  },
  {
    icon: "sign",
    title: "Meet at arrivals",
    text: "Your driver waits in the arrivals hall with a name board and helps with your luggage.",
  },
  {
    icon: "clock",
    title: "Free waiting time",
    text: "Sixty minutes of waiting is included after landing for international flights, thirty for domestic.",
  },
  {
    icon: "route",
    title: "Straight to your door",
    text: "A private, direct ride to your hotel, home or meeting, with no other passengers and no detours.",
  },
];

/** Placeholder reviews. Swap for real, permitted quotes before going live. */
export const REVIEWS = [
  {
    quote: "Our driver collected us from the airport after a long flight and had cold water waiting. The whole week was easy after that.",
    name: "Sample client",
    detail: "Airport transfer · Sample review",
    rating: 5,
  },
  {
    quote: "We spent a full day between Stellenbosch and Franschhoek and never had to think about the road. The lunch tip was perfect.",
    name: "Sample client",
    detail: "Wine tour · Sample review",
    rating: 5,
  },
  {
    quote: "Reliable, on time and discreet for three days of client meetings. I'll book again on my next visit.",
    name: "Sample client",
    detail: "Business transport · Sample review",
    rating: 5,
  },
];

/**
 * Sample availability. Real availability needs a booking calendar the owner
 * keeps up to date; until then this only shows how the calendar will look.
 */
export function sampleAvailability(iso) {
  let h = 0;
  for (const c of iso) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const day = new Date(`${iso}T00:00:00`).getDay();
  const weekend = day === 0 || day === 6;
  const roll = h % 10;
  if (roll === 0 || (weekend && roll < 3)) return "booked";
  if (weekend || roll < 3) return "limited";
  return "open";
}
