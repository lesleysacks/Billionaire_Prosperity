import Icon from "../components/Icon.jsx";
import Media from "../components/Media.jsx";
import { AirportSteps, PriceTag, Reviews } from "../components/Sections.jsx";
import { FROM_PRICES } from "../data/sample.js";

export default function Services() {
  return (
    <>
      <section className="hero hero--page hero--plain">
        <div className="hero__scrim" aria-hidden="true"></div>
        {" "}
        <div className="container hero__content on-dark">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <a href="index.html">
                  Home
                </a>
              </li>
              {" "}
              <li>
                <span aria-current="page">
                  Services
                </span>
              </li>
            </ol>
          </nav>
          {" "}
          <p className="eyebrow">
            Services
          </p>
          {" "}
          <h1 className="display hero__title">
            Private transport in Cape Town
          </h1>
          {" "}
          <p className="lead hero__intro">
            Airport transfers, business travel, Cape Winelands wine tours and private tours — each journey planned around your time, your route and your group.
          </p>
          {" "}
          <nav className="service-jump" aria-label="Services on this page">
            <a href="#airport-transfers">
              Airport Transfers
            </a>
            <a href="#business-transport">
              Business Transport
            </a>
            <a href="#wine-tours">
              Wine Tours
            </a>
            <a href="#private-tours">
              Private Tours
            </a>
          </nav>
        </div>
      </section>
      {" "}
      <div className="service-list">
        <section className="service-row section" id="airport-transfers" aria-labelledby="airport-transfers-title">
          <div className="container service-row__inner">
            <div className="service-row__media" data-reveal="">
              <Media variant="media--light media--center" style={{ "aspectRatio": "5 / 4" }} src="assets/images/services/airport-arrivals.jpg" alt="Travellers walking through a bright airport arrivals hall" loading="lazy" decoding="async" width="1000" height="1500" />
            </div>
            {" "}
            <div className="service-row__copy stack" data-reveal="">
              <p className="eyebrow">
                01 — Service
              </p>
              {" "}
              <h2 className="h2" id="airport-transfers-title">
                Airport Transfers
              </h2>
              {" "}
              <p className="lead">
                Private transfers between Cape Town International Airport, hotels, residences and other destinations in Cape Town and the Cape Winelands.
              </p>
              <PriceTag amount={FROM_PRICES.airport} unit="per vehicle" />
              {" "}
              <p className="service-row__note">
                Share your flight details, pickup point and group size when you enquire and we'll confirm the pickup that suits your arrival or departure.
              </p>
              {" "}
              <a className="btn" href="contact.html?service=airport-transfer">
                Request a Transfer{" "}
                <Icon n="arrow" />
              </a>
            </div>
          </div>
        </section>
      <AirportSteps />
        <section className="service-row section section--cream" id="business-transport" aria-labelledby="business-transport-title">
          <div className="container service-row__inner is-flipped">
            <div className="service-row__media" data-reveal="">
              <Media variant="media--light media--center" style={{ "aspectRatio": "5 / 4" }} src="assets/images/services/business-driver.jpg" alt="Smartly dressed driver beside a private car, ready for business travel" loading="lazy" decoding="async" width="1000" height="1372" />
            </div>
            {" "}
            <div className="service-row__copy stack" data-reveal="">
              <p className="eyebrow">
                02 — Service
              </p>
              {" "}
              <h2 className="h2" id="business-transport-title">
                Business Transport
              </h2>
              {" "}
              <p className="lead">
                Reliable private transport for the working day in Cape Town and the Winelands — getting you, your team or visiting clients where they need to be, on time and in comfort.
              </p>
              <PriceTag amount={FROM_PRICES.business} unit="per hour, 3-hour minimum" />
              {" "}
              <ul className="service-row__points">
                <li>
                  <Icon n="check" />
                  Meetings
                </li>
                <li>
                  <Icon n="check" />
                  Corporate travel
                </li>
                <li>
                  <Icon n="check" />
                  Events
                </li>
                <li>
                  <Icon n="check" />
                  Client transport
                </li>
                <li>
                  <Icon n="check" />
                  Executive travel
                </li>
              </ul>
              {" "}
              <a className="btn" href="contact.html?service=business-transport">
                Enquire Now{" "}
                <Icon n="arrow" />
              </a>
            </div>
          </div>
        </section>
        <section className="service-row section" id="wine-tours" aria-labelledby="wine-tours-title">
          <div className="container service-row__inner">
            <div className="service-row__media" data-reveal="">
              <Media variant="media--light media--center" style={{ "aspectRatio": "5 / 4" }} src="assets/images/services/wine-tasting.jpg" alt="Wine tasting glasses with cheese and crackers in a vineyard" loading="lazy" decoding="async" width="1000" height="1334" />
            </div>
            {" "}
            <div className="service-row__copy stack" data-reveal="">
              <p className="eyebrow">
                03 — Service
              </p>
              {" "}
              <h2 className="h2" id="wine-tours-title">
                Wine Tours
              </h2>
              {" "}
              <p className="lead">
                Relaxed, private wine days through Stellenbosch, Franschhoek, Paarl or a custom Cape Winelands route, planned around the regions and pace you prefer.
              </p>
              <PriceTag amount={FROM_PRICES.wine} unit="per vehicle" />
              {" "}
              <ul className="service-row__points">
                <li>
                  <Icon n="check" />
                  Stellenbosch
                </li>
                <li>
                  <Icon n="check" />
                  Franschhoek
                </li>
                <li>
                  <Icon n="check" />
                  Paarl
                </li>
                <li>
                  <Icon n="check" />
                  Custom wine tours
                </li>
              </ul>
              {" "}
              <a className="btn" href="wine-tours.html">
                Explore Wine Tours{" "}
                <Icon n="arrow" />
              </a>
            </div>
          </div>
        </section>
        <section className="service-row section section--cream" id="private-tours" aria-labelledby="private-tours-title">
          <div className="container service-row__inner is-flipped">
            <div className="service-row__media" data-reveal="">
              <Media variant="media--light media--center" style={{ "aspectRatio": "5 / 4" }} src="assets/images/services/table-mountain-tour.jpg" alt="Table Mountain above wild flowers on a clear Cape Town day" loading="lazy" decoding="async" width="1400" height="933" />
            </div>
            {" "}
            <div className="service-row__copy stack" data-reveal="">
              <p className="eyebrow">
                04 — Service
              </p>
              {" "}
              <h2 className="h2" id="private-tours-title">
                Private Tours
              </h2>
              {" "}
              <p className="lead">
                Personalised private travel around Cape Town and the Winelands — tell us what you'd like to see and we'll help plan the day.
              </p>
              <PriceTag amount={FROM_PRICES.private} unit="per vehicle, half day" />
              {" "}
              <p className="service-row__note">
                There's no fixed itinerary — just the places you'd like to see, at the pace you'd like to see them.
              </p>
              {" "}
              <div className="btn-row">
                <a className="btn" href="contact.html?service=private-tour#enquiry-form">
                  Enquire about a private tour{" "}
                  <Icon n="arrow" />
                </a>
                {" "}
                <a className="btn btn--ghost" href="contact.html#whatsapp" data-wa="" data-wa-message="Hello, I'd like to enquire about a private tour.">
                  WhatsApp us
                </a>
              </div>
              {" "}
              <p className="service-row__note">
                The enquiry form opens with Private Tour selected. Availability is subject to confirmation. A request is not a confirmed booking.
              </p>
            </div>
          </div>
        </section>
      </div>
      {" "}
      <Reviews title="Trusted for transfers and tours" />
      <section className="section" aria-labelledby="services-faq-title">
        <div className="container">
          <div className="section-head" data-reveal="">
            <p className="eyebrow">
              Questions
            </p>
            {" "}
            <h2 className="h2" id="services-faq-title">
              Planning your journey
            </h2>
          </div>
          {" "}
          <div className="faq-list">
            <article className="faq-item" data-reveal="">
              <h3>
                How do I request an airport transfer?
              </h3>
              {" "}
              <p>
                Open the{" "}
                <a href="contact.html?service=airport-transfer">
                  enquiry form with Airport Transfer selected
                </a>
                {" "}and share your flight details, pickup or drop-off point, date and passenger numbers. You can also WhatsApp or call us.
              </p>
            </article>
            {" "}
            <article className="faq-item" data-reveal="">
              <h3>
                Can a wine tour be customised?
              </h3>
              {" "}
              <p>
                Yes.{" "}
                <a href="wine-tours.html">
                  Wine tours
                </a>
                {" "}can follow Stellenbosch, Franschhoek, Paarl or a custom route. Tell us the regions or estates you have in mind.
              </p>
            </article>
            {" "}
            <article className="faq-item" data-reveal="">
              <h3>
                Is a request a confirmed booking?
              </h3>
              {" "}
              <p>
                No. Availability is subject to confirmation. A request is not a confirmed booking.
              </p>
            </article>
          </div>
          {" "}
          <p className="faq-more" data-reveal="">
            <a className="text-link" href="faq.html">
              Read more FAQs{" "}
              <Icon n="arrow" />
            </a>
          </p>
        </div>
      </section>
      {" "}
      <section className="cta-band section--dark">
        <div className="container cta-band__inner" data-reveal="">
          <div className="cta-band__copy">
            <p className="eyebrow">
              Enquiries
            </p>
            {" "}
            <h2 className="h2">
              Not sure what you need?
            </h2>
            {" "}
            <p className="lead">
              Tell us about your trip and we'll suggest the simplest way to make it work. Availability is subject to confirmation. A request is not a confirmed booking.
            </p>
          </div>
          {" "}
          <div className="btn-row cta-band__actions">
            <a className="btn" href="contact.html">
              Book Your Journey{" "}
              <Icon n="arrow" />
            </a>
            {" "}
            <a className="btn btn--ghost-light" href="contact.html#whatsapp" data-wa="">
              <Icon n="whatsapp" />
              {" "}WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
