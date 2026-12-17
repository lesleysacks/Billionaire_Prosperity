import { useState } from "react";
import Icon from "./Icon.jsx";
import { PRICING } from "../data/sample.js";
import { formatRand } from "../lib/quote.mjs";

// Simple equirectangular projection for a small area around Cape Town.
const W = 1000;
const H = 620;
const LON0 = 18.26;
const LAT0 = -33.62;
const K = 1000;
const pt = (lon, lat) => [Math.round((lon - LON0) * K), Math.round((LAT0 - lat) * K * 1.1)];
const poly = (pts) => pts.map(([lon, lat]) => pt(lon, lat).join(",")).join(" ");

const LAND = poly([
  [18.47, -33.62],
  [18.46, -33.8],
  [18.43, -33.88],
  [18.42, -33.92],
  [18.37, -33.94],
  [18.33, -34.0],
  [18.33, -34.06],
  [18.36, -34.12],
  [18.42, -34.13],
  [18.47, -34.11],
  [18.55, -34.08],
  [18.66, -34.07],
  [18.76, -34.08],
  [18.82, -34.11],
  [18.86, -34.16],
  [18.84, -34.13],
  [18.88, -34.2],
  [19.3, -34.2],
  [19.3, -33.62],
]);

const PLACES = {
  capetown: { name: "Cape Town", lon: 18.42, lat: -33.925, base: true },
  airport: { name: "Cape Town International", lon: 18.6, lat: -33.97, small: true },
  stellenbosch: {
    name: "Stellenbosch",
    lon: 18.86,
    lat: -33.935,
    drive: "About 50 minutes from Cape Town",
    text: "Historic oak-lined town with the widest choice of estates. Easy to pair with lunch in the valley.",
    route: "stellenbosch",
  },
  franschhoek: {
    name: "Franschhoek",
    lon: 19.12,
    lat: -33.91,
    drive: "About 1 hour 15 minutes from Cape Town",
    text: "A valley ringed by mountains, known for long lunches and the wine tram. Best as a full day.",
    route: "franschhoek",
    labelLeft: true,
  },
  paarl: {
    name: "Paarl",
    lon: 18.97,
    lat: -33.73,
    drive: "About 55 minutes from Cape Town",
    text: "Wide valleys below Paarl Mountain's granite domes, with a relaxed, unhurried pace.",
    route: "paarl",
  },
};

const ROUTES = {
  stellenbosch: ["capetown", "airport", "stellenbosch"],
  franschhoek: ["capetown", "airport", "stellenbosch", "franschhoek"],
  paarl: ["capetown", "paarl"],
};

function routePath(ids) {
  const pts = ids.map((id) => pt(PLACES[id].lon, PLACES[id].lat));
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    const cy = Math.min(y0, y1) - 40;
    d += ` Q${cx},${cy} ${x1},${y1}`;
  }
  return d;
}

const PEAKS = [
  [18.4, -33.96, 26],
  [18.98, -33.98, 40],
  [19.05, -33.95, 52],
  [19.17, -33.94, 46],
  [19.2, -33.86, 38],
  [18.95, -33.76, 22],
  [18.9, -34.03, 34],
  [19.08, -33.82, 30],
];

export default function WinelandsMap() {
  const [active, setActive] = useState("stellenbosch");
  const place = PLACES[active];
  const price = PRICING.wine.routes.find((r) => r.id === place.route);

  return (
    <section className="section section--dark wmap" aria-labelledby="wmap-title">
      <div className="container">
        <div className="section-head section-head--split" data-reveal="">
          <div className="stack">
            <p className="eyebrow">Interactive map</p>
            <h2 className="h2" id="wmap-title">
              Where the day can take you
            </h2>
          </div>
          <p className="lead">Choose a valley to see the drive from Cape Town and what the day looks like.</p>
        </div>
        <div className="wmap__body">
          <div className="wmap__canvas" data-reveal="">
            <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Map of Cape Town and the Cape Winelands, not to scale">
              <defs>
                <pattern id="vines" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
                  <path d="M0 5h10" stroke="currentColor" strokeWidth="1" opacity="0.12" />
                </pattern>
              </defs>
              <rect width={W} height={H} className="wmap__sea" />
              <polygon points={LAND} className="wmap__land" />
              <polygon points={LAND} fill="url(#vines)" className="wmap__vines" />
              {PEAKS.map(([lon, lat, s], i) => {
                const [x, y] = pt(lon, lat);
                return <path key={i} className="wmap__peak" d={`M${x - s},${y + s * 0.6} L${x},${y - s * 0.5} L${x + s},${y + s * 0.6}`} />;
              })}
              <text {...xy(18.3, -34.0)} className="wmap__water">Atlantic Ocean</text>
              <text {...xy(18.6, -34.13)} className="wmap__water">False Bay</text>
              {Object.entries(ROUTES).map(([id, ids]) => (
                <path key={id} d={routePath(ids)} className={`wmap__route${active === id ? " is-active" : ""}`} pathLength="1" />
              ))}
              {Object.entries(PLACES).map(([id, p]) => {
                const [x, y] = pt(p.lon, p.lat);
                const selectable = Boolean(p.route);
                return (
                  <g
                    key={id}
                    className={`wmap__pin${p.base ? " is-base" : ""}${p.small ? " is-small" : ""}${active === id ? " is-active" : ""}`}
                    transform={`translate(${x},${y})`}
                    onClick={selectable ? () => setActive(id) : undefined}
                  >
                    <circle r={p.small ? 5 : 9} />
                    {selectable && <circle r="18" className="wmap__halo" />}
                    <text x={p.labelLeft ? -14 : 14} y="-12" textAnchor={p.labelLeft ? "end" : "start"}>
                      {p.small ? "Airport" : p.name}
                    </text>
                  </g>
                );
              })}
            </svg>
            <p className="wmap__scale">Not to scale. Drive times are typical and depend on traffic.</p>
          </div>
          <div className="wmap__panel" data-reveal="">
            <div className="seg seg--stack" role="radiogroup" aria-label="Choose a valley">
              {Object.entries(PLACES)
                .filter(([, p]) => p.route)
                .map(([id, p]) => (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={active === id}
                    className={`seg__opt${active === id ? " is-on" : ""}`}
                    onClick={() => setActive(id)}
                  >
                    <Icon n="pin" /> <span>{p.name}</span>
                  </button>
                ))}
            </div>
            <div className="wmap__info" key={active} aria-live="polite">
              <h3 className="h3">{place.name}</h3>
              <p className="wmap__drive">
                <Icon n="clock" /> {place.drive}
              </p>
              <p>{place.text}</p>
              {price && (
                <p className="wmap__price">
                  Half day from <strong>{formatRand(price.half)}</strong> · full day from <strong>{formatRand(price.full)}</strong>{" "}
                  <span className="sample-note__tag">Sample</span>
                </p>
              )}
              <a className="btn" href={`plan.html?trip=wine&route=${place.route}`}>
                Price this day <Icon n="arrow" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function xy(lon, lat) {
  const [x, y] = pt(lon, lat);
  return { x, y };
}
