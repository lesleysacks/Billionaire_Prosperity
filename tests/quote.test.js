const assert = require("node:assert/strict");
const test = require("node:test");
const { estimateTrip, enquiryLink, formatRand, monthGrid } = require("../src/lib/quote.mjs");

// Fixed pricing so the tests don't depend on the sample figures.
const P = {
  airport: { service: "airport-transfer", zones: [{ id: "cbd", label: "City", price: 600 }] },
  business: { service: "business-transport", perHour: 400, minHours: 3, fullDay: { hours: 8, price: 3000 } },
  wine: { service: "wine-tour", routes: [{ id: "s", label: "Stellenbosch", half: 2000, full: 3000 }] },
  private: { service: "private-tour", half: 2000, full: 3000 },
  extras: [{ id: "seat", label: "Child seat", price: 100 }],
  lateNightPercent: 20,
  seatsPerVehicle: 4,
};

test("airport transfer uses the zone price and a ±10% range", () => {
  const e = estimateTrip(P, { kind: "airport", zone: "cbd", passengers: 2, time: "09:00" });
  assert.equal(e.total, 600);
  assert.equal(e.low, 550);
  assert.equal(e.high, 650);
  assert.equal(e.service, "airport-transfer");
});

test("large groups add a second vehicle and late pickups add a surcharge", () => {
  const e = estimateTrip(P, { kind: "airport", zone: "cbd", passengers: 6, time: "23:00", extras: ["seat"] });
  assert.equal(e.vehicles, 2);
  assert.equal(e.total, 600 * 2 + 250 + 100);
});

test("business hours respect the minimum and cap at the full-day rate", () => {
  assert.equal(estimateTrip(P, { kind: "business", hours: 1, passengers: 1 }).total, 1200);
  assert.equal(estimateTrip(P, { kind: "business", hours: 8, passengers: 1 }).total, 3000);
  assert.equal(estimateTrip(P, { kind: "business", hours: 10, passengers: 1 }).total, 3800);
});

test("wine and private tours price half and full days", () => {
  assert.equal(estimateTrip(P, { kind: "wine", route: "s", length: "half", passengers: 2 }).total, 2000);
  assert.equal(estimateTrip(P, { kind: "private", length: "full", passengers: 2 }).total, 3000);
});

test("enquiry link pre-fills the contact form", () => {
  const trip = { kind: "wine", route: "s", length: "full", passengers: 3, date: "2027-01-05", time: "09:00" };
  const href = enquiryLink(trip, estimateTrip(P, trip));
  const url = new URL(href, "https://example.test/");
  assert.equal(url.pathname, "/contact.html");
  assert.equal(url.hash, "#enquiry-form");
  assert.equal(url.searchParams.get("service"), "wine-tour");
  assert.equal(url.searchParams.get("date"), "2027-01-05");
  assert.equal(url.searchParams.get("passengers"), "3");
  assert.match(url.searchParams.get("note"), /Stellenbosch/);
});

test("rand formatting and month grid", () => {
  assert.equal(formatRand(3600), "R 3 600");
  const cells = monthGrid(2027, 1); // February 2027 starts on a Monday
  assert.equal(cells[0], "2027-02-01");
  assert.equal(cells.length % 7, 0);
  assert.equal(cells.filter(Boolean).length, 28);
});
