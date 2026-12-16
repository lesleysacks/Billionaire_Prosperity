import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import SampleNote from "./SampleNote.jsx";
import { PRICING, sampleAvailability } from "../data/sample.js";
import { estimateTrip, enquiryLink, formatRand, isoDate, monthGrid } from "../lib/quote.mjs";
import { SITE, whatsappLink } from "../lib/enquiry.mjs";

const KINDS = [
  { id: "airport", label: "Airport transfer", icon: "plane" },
  { id: "wine", label: "Wine tour", icon: "glass" },
  { id: "business", label: "Business", icon: "person" },
  { id: "private", label: "Private tour", icon: "compass" },
];

const TIMES = ["05:00", "06:00", "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"];

const STATUS = {
  open: "Available",
  limited: "Limited",
  booked: "Fully booked",
};

function useCountUp(value) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(value);
      from.current = value;
      return undefined;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t) => {
      const k = Math.min(1, (t - start) / 450);
      const eased = 1 - (1 - k) ** 3;
      setShown(Math.round(a + (value - a) * eased));
      if (k < 1) raf = requestAnimationFrame(tick);
      else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return shown;
}

function Calendar({ value, onPick }) {
  const [today, setToday] = useState(null);
  const [view, setView] = useState(null);

  useEffect(() => {
    const now = new Date();
    setToday(isoDate(now));
    setView({ y: now.getFullYear(), m: now.getMonth() });
  }, []);

  if (!view) {
    return (
      <div className="cal cal--loading" aria-hidden="true">
        <div className="cal__skeleton"></div>
      </div>
    );
  }

  const cells = monthGrid(view.y, view.m);
  const title = new Date(view.y, view.m, 1).toLocaleDateString("en-ZA", { month: "long", year: "numeric" });
  const now = new Date();
  const atStart = view.y === now.getFullYear() && view.m === now.getMonth();
  const shift = (d) => {
    const n = new Date(view.y, view.m + d, 1);
    setView({ y: n.getFullYear(), m: n.getMonth() });
  };

  return (
    <div className="cal">
      <div className="cal__head">
        <button type="button" className="cal__nav" onClick={() => shift(-1)} disabled={atStart} aria-label="Previous month">
          <Icon n="chevron-left" />
        </button>
        <p className="cal__title" aria-live="polite">
          {title}
        </p>
        <button type="button" className="cal__nav" onClick={() => shift(1)} aria-label="Next month">
          <Icon n="chevron-right" />
        </button>
      </div>
      <div className="cal__grid" role="grid" aria-label={`Availability for ${title}`}>
        {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
          <span key={d} className="cal__dow" role="columnheader">
            {d}
          </span>
        ))}
        {cells.map((iso, i) => {
          if (!iso) return <span key={`e${i}`} className="cal__cell cal__cell--empty"></span>;
          const past = iso < today;
          const status = past ? "past" : sampleAvailability(iso);
          const disabled = past || status === "booked";
          const day = Number(iso.slice(8));
          const label = new Date(`${iso}T00:00:00`).toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long" });
          return (
            <button
              key={iso}
              type="button"
              className={`cal__cell cal__cell--${status}${value === iso ? " is-selected" : ""}${iso === today ? " is-today" : ""}`}
              disabled={disabled}
              aria-pressed={value === iso}
              aria-label={`${label}: ${past ? "past" : STATUS[status]}`}
              onClick={() => onPick(iso)}
            >
              {day}
            </button>
          );
        })}
      </div>
      <ul className="cal__legend">
        <li><span className="dot dot--open"></span>Available</li>
        <li><span className="dot dot--limited"></span>Limited</li>
        <li><span className="dot dot--booked"></span>Fully booked</li>
      </ul>
    </div>
  );
}

export default function TripPlanner({ initialKind = "airport" }) {
  const [trip, setTrip] = useState({
    kind: initialKind,
    zone: "cbd",
    route: "stellenbosch",
    length: "full",
    hours: 4,
    passengers: 2,
    time: "09:00",
    date: "",
    extras: [],
  });
  const set = (patch) => setTrip((t) => ({ ...t, ...patch }));

  // Links such as plan.html?trip=wine&route=paarl open the planner pre-set.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const patch = {};
    const kind = q.get("trip");
    if (KINDS.some((k) => k.id === kind)) patch.kind = kind;
    const route = q.get("route");
    if (PRICING.wine.routes.some((r) => r.id === route)) patch.route = route;
    const zone = q.get("zone");
    if (PRICING.airport.zones.some((z) => z.id === zone)) patch.zone = zone;
    if (Object.keys(patch).length) setTrip((t) => ({ ...t, ...patch }));
  }, []);

  const estimate = useMemo(() => estimateTrip(PRICING, trip), [trip]);
  const low = useCountUp(estimate.low);
  const high = useCountUp(estimate.high);

  const dateLabel = trip.date
    ? new Date(`${trip.date}T00:00:00`).toLocaleDateString("en-ZA", { weekday: "short", day: "numeric", month: "long", year: "numeric" })
    : "Pick a date on the calendar";

  const toggleExtra = (id) =>
    set({ extras: trip.extras.includes(id) ? trip.extras.filter((x) => x !== id) : [...trip.extras, id] });

  const waText = [
    `Hello, I'd like to book: ${estimate.label}.`,
    trip.date ? `Date: ${dateLabel}, pickup ${trip.time}.` : `Pickup time: ${trip.time}.`,
    `Passengers: ${trip.passengers}.`,
    `Website estimate: ${formatRand(estimate.low)} to ${formatRand(estimate.high)}.`,
  ].join("\n");

  return (
    <div className="planner">
      <div className="planner__form">
        <fieldset className="planner__block">
          <legend className="planner__legend">
            <span className="planner__step">1</span> What do you need?
          </legend>
          <div className="seg" role="radiogroup" aria-label="Type of trip">
            {KINDS.map((k) => (
              <button
                key={k.id}
                type="button"
                role="radio"
                aria-checked={trip.kind === k.id}
                className={`seg__opt${trip.kind === k.id ? " is-on" : ""}`}
                onClick={() => set({ kind: k.id })}
              >
                <Icon n={k.icon} />
                <span>{k.label}</span>
              </button>
            ))}
          </div>

          <div className="planner__fields" key={trip.kind}>
            {trip.kind === "airport" && (
              <label className="pfield">
                <span>Where to or from?</span>
                <select value={trip.zone} onChange={(e) => set({ zone: e.target.value })}>
                  {PRICING.airport.zones.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {trip.kind === "wine" && (
              <label className="pfield">
                <span>Route</span>
                <select value={trip.route} onChange={(e) => set({ route: e.target.value })}>
                  {PRICING.wine.routes.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {(trip.kind === "wine" || trip.kind === "private") && (
              <div className="pfield">
                <span>How long?</span>
                <div className="seg seg--small" role="radiogroup" aria-label="Length of the day">
                  {[
                    ["half", "Half day"],
                    ["full", "Full day"],
                  ].map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      role="radio"
                      aria-checked={trip.length === id}
                      className={`seg__opt${trip.length === id ? " is-on" : ""}`}
                      onClick={() => set({ length: id })}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            {trip.kind === "business" && (
              <label className="pfield">
                <span>
                  Hours with a driver: <strong>{trip.hours}</strong>
                </span>
                <input
                  type="range"
                  min={PRICING.business.minHours}
                  max="12"
                  value={trip.hours}
                  onChange={(e) => set({ hours: Number(e.target.value) })}
                />
              </label>
            )}
            <div className="pfield">
              <span id="pax-label">Passengers</span>
              <div className="stepper" role="group" aria-labelledby="pax-label">
                <button type="button" onClick={() => set({ passengers: Math.max(1, trip.passengers - 1) })} aria-label="One fewer passenger">
                  −
                </button>
                <output aria-live="polite">{trip.passengers}</output>
                <button type="button" onClick={() => set({ passengers: Math.min(16, trip.passengers + 1) })} aria-label="One more passenger">
                  +
                </button>
              </div>
            </div>
            <label className="pfield">
              <span>Pickup time</span>
              <select value={trip.time} onChange={(e) => set({ time: e.target.value })}>
                {TIMES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="chips" role="group" aria-label="Extras">
            {PRICING.extras.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={trip.extras.includes(x.id)}
                className={`chip${trip.extras.includes(x.id) ? " is-on" : ""}`}
                onClick={() => toggleExtra(x.id)}
              >
                {trip.extras.includes(x.id) ? <Icon n="check" /> : "+"} {x.label}
                <small>{x.price ? formatRand(x.price) : "Free"}</small>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="planner__block">
          <legend className="planner__legend">
            <span className="planner__step">2</span> When are you travelling?
          </legend>
          <Calendar value={trip.date} onPick={(date) => set({ date })} />
          <SampleNote>Sample availability. The owner confirms every booking personally.</SampleNote>
        </fieldset>
      </div>

      <aside className="quote" aria-live="polite">
        <p className="quote__eyebrow">
          <span className="planner__step">3</span> Your estimate
        </p>
        <p className="quote__trip">{estimate.label}</p>
        <p className="quote__price">
          <span>{formatRand(low)}</span>
          <span className="quote__dash">to</span>
          <span>{formatRand(high)}</span>
        </p>
        <p className="quote__per">per booking, not per person</p>
        <ul className="quote__lines">
          {estimate.lines.map((l) => (
            <li key={l.label}>
              <span>{l.label}</span>
              <span>{l.amount ? formatRand(l.amount) : "Free"}</span>
            </li>
          ))}
        </ul>
        <dl className="quote__meta">
          <div>
            <dt><Icon n="calendar" /> Date</dt>
            <dd>{dateLabel}</dd>
          </div>
          <div>
            <dt><Icon n="clock" /> Pickup</dt>
            <dd>{trip.time}</dd>
          </div>
          <div>
            <dt><Icon n="users" /> Group</dt>
            <dd>
              {trip.passengers} {trip.passengers === 1 ? "passenger" : "passengers"}
              {estimate.vehicles > 1 ? ` · ${estimate.vehicles} vehicles` : ""}
            </dd>
          </div>
        </dl>
        <div className="quote__actions">
          <a className="btn" href={enquiryLink(trip, estimate)}>
            Request this booking <Icon n="arrow" />
          </a>
          <a className="btn btn--ghost-light" href={whatsappLink(SITE.whatsapp, waText)} target="_blank" rel="noopener noreferrer">
            <Icon n="whatsapp" /> Send on WhatsApp
          </a>
        </div>
        <SampleNote dark>Sample prices for review. Final prices are confirmed by the owner.</SampleNote>
      </aside>
    </div>
  );
}
