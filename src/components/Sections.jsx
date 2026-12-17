import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";
import SampleNote from "./SampleNote.jsx";
import { AIRPORT_STEPS, REVIEWS, TOUR_INCLUSIONS } from "../data/sample.js";
import { formatRand } from "../lib/quote.mjs";

/** "From R 650" price tag used on service and tour sections. */
export function PriceTag({ amount, unit = "per vehicle", note }) {
  return (
    <p className="price-tag">
      <span className="price-tag__from">From</span>
      <span className="price-tag__amount">{formatRand(amount)}</span>
      <span className="price-tag__unit">{unit}</span>
      {note && <span className="price-tag__note">{note}</span>}
    </p>
  );
}

/** Reviews carousel: native horizontal scroller with buttons and arrow keys. */
export function Reviews({ title = "What travellers say" }) {
  const track = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setIndex(Number(e.target.dataset.i));
        });
      },
      { root: el, threshold: 0.6 },
    );
    el.querySelectorAll(".review").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const go = (i) => {
    const el = track.current;
    const n = Math.max(0, Math.min(REVIEWS.length - 1, i));
    const card = el?.querySelectorAll(".review")[n];
    if (!card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section className="section section--dark reviews" aria-labelledby="reviews-title">
      <div className="container">
        <div className="section-head section-head--split" data-reveal="">
          <div className="stack">
            <p className="eyebrow">Reviews</p>
            <h2 className="h2" id="reviews-title">
              {title}
            </h2>
          </div>
          <div className="reviews__nav">
            <button type="button" className="cal__nav cal__nav--light" onClick={() => go(index - 1)} aria-label="Previous review" disabled={index === 0}>
              <Icon n="chevron-left" />
            </button>
            <button
              type="button"
              className="cal__nav cal__nav--light"
              onClick={() => go(index + 1)}
              aria-label="Next review"
              disabled={index === REVIEWS.length - 1}
            >
              <Icon n="chevron-right" />
            </button>
          </div>
        </div>
        <div
          className="reviews__track"
          ref={track}
          tabIndex="0"
          aria-label="Reviews"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(index + 1);
            if (e.key === "ArrowLeft") go(index - 1);
          }}
        >
          {REVIEWS.map((r, i) => (
            <figure className="review" key={i} data-i={i}>
              <p className="review__stars" aria-label={`${r.rating} out of 5`}>
                {Array.from({ length: r.rating }, (_, k) => (
                  <Icon key={k} n="star" />
                ))}
              </p>
              <blockquote className="review__quote">“{r.quote}”</blockquote>
              <figcaption className="review__who">
                <span>{r.name}</span>
                <small>{r.detail}</small>
              </figcaption>
            </figure>
          ))}
        </div>
        <SampleNote dark>
          These are placeholder reviews to show the layout. Replace them with real quotes from clients, used with their
          permission, before the site goes live.
        </SampleNote>
      </div>
    </section>
  );
}

/** How airport pickup works, as four steps. */
export function AirportSteps() {
  return (
    <section className="section section--cream" aria-labelledby="airport-steps-title">
      <div className="container">
        <div className="section-head" data-reveal="">
          <p className="eyebrow">Airport pickup</p>
          <h2 className="h2" id="airport-steps-title">
            How your airport pickup works
          </h2>
        </div>
        <ol className="steps">
          {AIRPORT_STEPS.map((s, i) => (
            <li className="step" key={s.title}>
              <span className="step__num">{i + 1}</span>
              <Icon n={s.icon} className="step__icon" />
              <h3 className="step__title">{s.title}</h3>
              <p className="step__text">{s.text}</p>
            </li>
          ))}
        </ol>
        <SampleNote>Waiting times and pickup details are sample text until the owner confirms them.</SampleNote>
      </div>
    </section>
  );
}

/** What a wine day includes. */
export function TourInclusions() {
  return (
    <section className="section" aria-labelledby="inclusions-title">
      <div className="container inclusions">
        <div className="stack" data-reveal="">
          <p className="eyebrow">What's included</p>
          <h2 className="h2" id="inclusions-title">
            A wine day, taken care of
          </h2>
          <div className="day-cards">
            {TOUR_INCLUSIONS.days.map((d) => (
              <div className="day-card" key={d.id}>
                <p className="day-card__label">{d.label}</p>
                <p className="day-card__hours">{d.hours}</p>
                <p className="day-card__estates">{d.estates}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="inclusions__lists" data-reveal="">
          <h3 className="h4">Included</h3>
          <ul className="ticks">
            {TOUR_INCLUSIONS.included.map((t) => (
              <li key={t}>
                <Icon n="check" /> {t}
              </li>
            ))}
          </ul>
          <h3 className="h4">Not included</h3>
          <ul className="ticks ticks--muted">
            {TOUR_INCLUSIONS.notIncluded.map((t) => (
              <li key={t}>
                <span aria-hidden="true">–</span> {t}
              </li>
            ))}
          </ul>
          <SampleNote>Inclusions are sample text until the owner confirms them.</SampleNote>
        </div>
      </div>
    </section>
  );
}

/** Teaser that sends people to the planner. */
export function PlannerTeaser() {
  return (
    <section className="section planner-teaser" aria-labelledby="teaser-title">
      <div className="container planner-teaser__inner" data-reveal="">
        <div className="stack">
          <p className="eyebrow">Plan &amp; price</p>
          <h2 className="h2" id="teaser-title">
            See a price and a date in under a minute
          </h2>
          <p className="lead">
            Choose your trip, pick a day on the availability calendar and get an instant estimate. Send it to us as an
            enquiry or on WhatsApp.
          </p>
          <div className="btn-row">
            <a className="btn" href="plan.html">
              <Icon n="calculator" /> Get an instant estimate
            </a>
          </div>
        </div>
        <ul className="teaser-points">
          <li>
            <Icon n="calculator" /> <span>Instant price estimate</span>
          </li>
          <li>
            <Icon n="calendar" /> <span>Availability calendar</span>
          </li>
          <li>
            <Icon n="whatsapp" /> <span>Send it on WhatsApp</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
