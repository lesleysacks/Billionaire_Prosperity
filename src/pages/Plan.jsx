import Icon from "../components/Icon.jsx";
import TripPlanner from "../components/TripPlanner.jsx";
import { Reviews } from "../components/Sections.jsx";

export default function Plan() {
  return (
    <>
      <section className="hero hero--compact hero--plain">
        <div className="hero__scrim" aria-hidden="true"></div>
        <div className="container hero__content on-dark">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="index.html">Home</a>
              </li>
              <li>
                <span aria-current="page">Plan &amp; Price</span>
              </li>
            </ol>
          </nav>
          <p className="eyebrow">Instant estimate &amp; availability</p>
          <h1 className="display hero__title">Plan &amp; price your trip</h1>
          <p className="lead hero__intro">
            Choose your trip, pick a day and see an estimate straight away. When it looks right, send it to us as an
            enquiry or on WhatsApp. Nothing is booked until we confirm it with you.
          </p>
        </div>
      </section>
      <section className="section planner-section" aria-label="Trip planner">
        <div className="container">
          <TripPlanner />
        </div>
      </section>
      <section className="section section--cream" aria-labelledby="plan-how-title">
        <div className="container">
          <div className="section-head" data-reveal="">
            <p className="eyebrow">What happens next</p>
            <h2 className="h2" id="plan-how-title">
              From estimate to confirmed booking
            </h2>
          </div>
          <ol className="steps">
            <li className="step">
              <span className="step__num">1</span>
              <Icon n="calculator" className="step__icon" />
              <h3 className="step__title">Send your estimate</h3>
              <p className="step__text">Your trip details go straight into the enquiry form or a WhatsApp message.</p>
            </li>
            <li className="step">
              <span className="step__num">2</span>
              <Icon n="phone" className="step__icon" />
              <h3 className="step__title">We confirm the details</h3>
              <p className="step__text">We check the date, the vehicle and the route, and send you a final price.</p>
            </li>
            <li className="step">
              <span className="step__num">3</span>
              <Icon n="check" className="step__icon" />
              <h3 className="step__title">You're booked</h3>
              <p className="step__text">Once you agree, the booking is confirmed and your driver is arranged.</p>
            </li>
          </ol>
        </div>
      </section>
      <Reviews />
    </>
  );
}
