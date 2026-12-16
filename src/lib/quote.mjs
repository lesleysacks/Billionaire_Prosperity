/**
 * Instant estimate for the trip planner. Pure functions, so they are tested
 * in tests/quote.test.js. Prices come from src/data/sample.js.
 */

export function formatRand(value, currency = "R") {
  const n = Math.round(Number(value) || 0);
  const digits = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${currency} ${n < 0 ? "-" : ""}${digits}`;
}

/** Rounds to the nearest R50 so estimates look like real quotes. */
function round50(n) {
  return Math.round(n / 50) * 50;
}

function isLateNight(time) {
  if (!/^\d{2}:\d{2}$/.test(String(time || ""))) return false;
  const h = Number(time.slice(0, 2));
  return h >= 22 || h < 5;
}

/**
 * @param {object} pricing  PRICING from src/data/sample.js
 * @param {object} trip     { kind, zone, route, length, hours, passengers, time, extras[] }
 * @returns {{ lines: {label:string, amount:number}[], total:number, low:number, high:number, vehicles:number, label:string, service:string }}
 */
export function estimateTrip(pricing, trip) {
  const lines = [];
  const passengers = Math.min(50, Math.max(1, Math.floor(Number(trip.passengers) || 1)));
  const vehicles = Math.ceil(passengers / pricing.seatsPerVehicle);
  let base = 0;
  let label = "";
  let service = "";

  if (trip.kind === "airport") {
    const zone = pricing.airport.zones.find((z) => z.id === trip.zone) || pricing.airport.zones[0];
    base = zone.price;
    label = `Airport transfer · ${zone.label}`;
    service = pricing.airport.service;
    lines.push({ label: `Transfer to or from ${zone.label}`, amount: base });
  } else if (trip.kind === "business") {
    const b = pricing.business;
    const hours = Math.max(b.minHours, Math.min(12, Math.floor(Number(trip.hours) || b.minHours)));
    const hourly = hours * b.perHour;
    base = hours >= b.fullDay.hours ? Math.min(hourly, b.fullDay.price + (hours - b.fullDay.hours) * b.perHour) : hourly;
    label = `Business transport · ${hours} hours`;
    service = b.service;
    lines.push({ label: `${hours} hours with a private driver`, amount: base });
  } else if (trip.kind === "wine") {
    const route = pricing.wine.routes.find((r) => r.id === trip.route) || pricing.wine.routes[0];
    const full = trip.length === "full";
    base = full ? route.full : route.half;
    label = `Wine tour · ${route.label} · ${full ? "full day" : "half day"}`;
    service = pricing.wine.service;
    lines.push({ label: `${route.label}, ${full ? "full day" : "half day"}`, amount: base });
  } else {
    const full = trip.length === "full";
    base = full ? pricing.private.full : pricing.private.half;
    label = `Private tour · ${full ? "full day" : "half day"}`;
    service = pricing.private.service;
    lines.push({ label: `Private tour, ${full ? "full day" : "half day"}`, amount: base });
  }

  if (vehicles > 1) {
    lines.push({ label: `Second vehicle for ${passengers} passengers`, amount: base * (vehicles - 1) });
  }
  let subtotal = base * vehicles;

  if (isLateNight(trip.time)) {
    const extra = round50((subtotal * pricing.lateNightPercent) / 100);
    lines.push({ label: `Late-night pickup (+${pricing.lateNightPercent}%)`, amount: extra });
    subtotal += extra;
  }

  for (const id of trip.extras || []) {
    const x = pricing.extras.find((e) => e.id === id);
    if (!x) continue;
    lines.push({ label: x.label, amount: x.price });
    subtotal += x.price;
  }

  const total = round50(subtotal);
  return { lines, total, low: round50(total * 0.9), high: round50(total * 1.1), vehicles, label, service };
}

/** Builds the contact page link that pre-fills the enquiry form. */
export function enquiryLink(trip, estimate, extra = {}) {
  const params = new URLSearchParams();
  params.set("service", estimate.service);
  if (trip.date) params.set("date", trip.date);
  if (trip.passengers) params.set("passengers", String(trip.passengers));
  if (extra.pickup) params.set("pickup", extra.pickup);
  if (extra.destination) params.set("destination", extra.destination);
  const note = [`Estimate from the website: ${estimate.label}.`, `Sample estimate ${formatRand(estimate.low)} to ${formatRand(estimate.high)}.`];
  if (trip.time) note.push(`Pickup time: ${trip.time}.`);
  params.set("note", note.join(" "));
  return `contact.html?${params.toString()}#enquiry-form`;
}

/** Calendar helpers. Dates are local, as YYYY-MM-DD. */
export function isoDate(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function monthGrid(year, month) {
  const first = new Date(year, month, 1);
  const lead = (first.getDay() + 6) % 7; // Monday first
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(isoDate(new Date(year, month, d)));
  while (cells.length % 7) cells.push(null);
  return cells;
}
