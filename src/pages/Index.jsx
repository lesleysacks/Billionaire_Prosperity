import Icon from "../components/Icon.jsx";
import Media from "../components/Media.jsx";
import { PlannerTeaser, Reviews } from "../components/Sections.jsx";
import { FROM_PRICES } from "../data/sample.js";
import { formatRand } from "../lib/quote.mjs";

export default function Index() {
  return (
    <>
      <section className="hero hero--full">
        <div className="hero__media">
          <Media variant="media--dark media--corner media--fill" src="assets/images/hero/index_image-1400.jpg" srcSet="assets/images/hero/index_image-800.jpg 800w, assets/images/hero/index_image-1400.jpg 1400w, assets/images/hero/index_image.jpg 1920w" sizes="100vw" alt="Private vehicle on a scenic Cape Town road, ready for a transfer or tour" loading="eager" fetchPriority="high" decoding="async" width="1920" height="1280" />
        </div>
        {" "}
        <div className="hero__scrim" aria-hidden="true"></div>
        {" "}
        <div className="container hero__content on-dark">
          <p className="eyebrow">
            Cape Town & the Cape Winelands
          </p>
          {" "}
          <h1 className="display hero__title">
            Private Transport & Tours
          </h1>
          {" "}
          <p className="lead hero__intro">
            Private airport transfers, business travel, Cape Winelands wine tours and personalised Cape Town tours — comfortable journeys arranged around your plans.
          </p>
          {" "}
          <p className="hero-services">
            <span>
              Airport Transfers
            </span>
            <span>
              Business Travel
            </span>
            <span>
              Wine Tours
            </span>
            <span>
              Private Tours
            </span>
          </p>
          {" "}
          <div className="btn-row">
            <a className="btn" href="contact.html?service=airport-transfer">
              Book Your Transfer{" "}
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
      {" "}
      <section className="section" aria-labelledby="services-title">
        <div className="container">
          <div className="section-head section-head--split" data-reveal="">
            <div className="stack">
              <p className="eyebrow">
                Our Services
              </p>
              {" "}
              <h2 className="h2" id="services-title">
                Wherever the day takes you
              </h2>
            </div>
            {" "}
            <p className="lead">
              From an early airport pickup to a slow day in the vineyards, every journey is private and arranged around your plans.
            </p>
          </div>
          {" "}
          <div className="services-grid">
            <article className="service-card" data-reveal="" style={{ "transitionDelay": "0ms" }}>
              <a className="service-card__link" href="services.html#airport-transfers">
                <Media variant="media--light media--center" style={{ "aspectRatio": "4 / 5" }} src="assets/images/services/airport-arrivals.jpg" alt="Travellers walking through a bright airport arrivals hall" loading="lazy" decoding="async" width="1000" height="1500" />
                {" "}
                <div className="service-card__body">
                  <span className="service-card__index" aria-hidden="true">
                    01
                  </span>
                  {" "}
                  <h3 className="service-card__title">
                    Airport Transfers
                  </h3>
                  {" "}
                  <p className="service-card__text">
                    Private, unhurried transfers between the airport, your hotel and home.
                  </p>
                <p className="card-price">From <strong>{formatRand(FROM_PRICES.airport)}</strong> per vehicle</p>
                  {" "}
                  <span className="text-link">
                    Learn more{" "}
                    <Icon n="arrow" />
                  </span>
                </div>
              </a>
            </article>
            <article className="service-card" data-reveal="" style={{ "transitionDelay": "70ms" }}>
              <a className="service-card__link" href="services.html#business-transport">
                <Media variant="media--light media--center" style={{ "aspectRatio": "4 / 5" }} src="assets/images/services/business-driver.jpg" alt="Smartly dressed driver beside a private car, ready for business travel" loading="lazy" decoding="async" width="1000" height="1372" />
                {" "}
                <div className="service-card__body">
                  <span className="service-card__index" aria-hidden="true">
                    02
                  </span>
                  {" "}
                  <h3 className="service-card__title">
                    Business Transport
                  </h3>
                  {" "}
                  <p className="service-card__text">
                    Discreet, punctual transport for meetings, events and visiting clients.
                  </p>
                <p className="card-price">From <strong>{formatRand(FROM_PRICES.business)}</strong> / hour</p>
                  {" "}
                  <span className="text-link">
                    Learn more{" "}
                    <Icon n="arrow" />
                  </span>
                </div>
              </a>
            </article>
            <article className="service-card" data-reveal="" style={{ "transitionDelay": "140ms" }}>
              <a className="service-card__link" href="wine-tours.html">
                <Media variant="media--light media--center" style={{ "aspectRatio": "4 / 5" }} src="assets/images/services/wine-tasting.jpg" alt="Wine tasting glasses with cheese and crackers in a vineyard" loading="lazy" decoding="async" width="1000" height="1334" />
                {" "}
                <div className="service-card__body">
                  <span className="service-card__index" aria-hidden="true">
                    03
                  </span>
                  {" "}
                  <h3 className="service-card__title">
                    Wine Tours
                  </h3>
                  {" "}
                  <p className="service-card__text">
                    Private days out through Stellenbosch, Franschhoek, Paarl and beyond.
                  </p>
                <p className="card-price">From <strong>{formatRand(FROM_PRICES.wine)}</strong> per vehicle</p>
                  {" "}
                  <span className="text-link">
                    Explore wine tours{" "}
                    <Icon n="arrow" />
                  </span>
                </div>
              </a>
            </article>
            <article className="service-card" data-reveal="" style={{ "transitionDelay": "210ms" }}>
              <a className="service-card__link" href="services.html#private-tours">
                <Media variant="media--light media--center" style={{ "aspectRatio": "4 / 5" }} src="assets/images/services/table-mountain-tour.jpg" alt="Table Mountain above wild flowers on a clear Cape Town day" loading="lazy" decoding="async" width="1400" height="933" />
                {" "}
                <div className="service-card__body">
                  <span className="service-card__index" aria-hidden="true">
                    04
                  </span>
                  {" "}
                  <h3 className="service-card__title">
                    Private Tours
                  </h3>
                  {" "}
                  <p className="service-card__text">
                    Personalised journeys around Cape Town and the Winelands, on your schedule.
                  </p>
                <p className="card-price">From <strong>{formatRand(FROM_PRICES.private)}</strong> per vehicle</p>
                  {" "}
                  <span className="text-link">
                    Learn more{" "}
                    <Icon n="arrow" />
                  </span>
                </div>
              </a>
            </article>
          </div>
        </div>
      </section>
      <PlannerTeaser />
      {" "}
      <section className="section section--cream" aria-labelledby="why-title">
        <div className="container">
          <div className="section-head" data-reveal="">
            <p className="eyebrow">
              Why Travel With Us
            </p>
            {" "}
            <h2 className="h2" id="why-title">
              A quieter way to travel
            </h2>
          </div>
          {" "}
          <ul className="reasons">
            <li className="reason" data-reveal="" style={{ "transitionDelay": "0ms" }}>
              <Icon n="route" className="reason__icon" />
              {" "}
              <h3 className="reason__title">
                Private Journeys
              </h3>
              {" "}
              <p className="reason__text">
                Travel on your own schedule.
              </p>
            </li>
            <li className="reason" data-reveal="" style={{ "transitionDelay": "70ms" }}>
              <Icon n="person" className="reason__icon" />
              {" "}
              <h3 className="reason__title">
                Personal Service
              </h3>
              {" "}
              <p className="reason__text">
                A more personal alternative to standard transport.
              </p>
            </li>
            <li className="reason" data-reveal="" style={{ "transitionDelay": "140ms" }}>
              <Icon n="compass" className="reason__icon" />
              {" "}
              <h3 className="reason__title">
                Local Experiences
              </h3>
              {" "}
              <p className="reason__text">
                Explore Cape Town and the Winelands.
              </p>
            </li>
            <li className="reason" data-reveal="" style={{ "transitionDelay": "210ms" }}>
              <Icon n="seat" className="reason__icon" />
              {" "}
              <h3 className="reason__title">
                Comfortable Travel
              </h3>
              {" "}
              <p className="reason__text">
                A relaxed way to travel between destinations.
              </p>
            </li>
          </ul>
        </div>
      </section>
      {" "}
      <section className="section" aria-labelledby="fleet-title">
        <div className="container">
          <div className="section-head section-head--split" data-reveal="">
            <div className="stack">
              <p className="eyebrow">
                Our Fleet
              </p>
              {" "}
              <h2 className="h2" id="fleet-title">
                Travel in comfort
              </h2>
            </div>
            {" "}
            <div className="stack">
              <p className="lead">
                A small, well-kept fleet for transfers, business travel and days out in the Winelands.
              </p>
              {" "}
              <a className="text-link" href="fleet.html">
                View the fleet{" "}
                <Icon n="arrow" />
              </a>
            </div>
          </div>
          {" "}
          <div className="fleet-grid">
            <article className="vehicle" data-reveal="" style={{ "transitionDelay": "0ms" }}>
              <Media variant="media--light media--center" style={{ "aspectRatio": "3 / 2" }} src="assets/images/fleet/Grey%20Chery%20Tiggo%204%20Pro.jpg" alt="Grey Chery Tiggo 4 Pro from the private fleet" loading="lazy" decoding="async" width="1920" height="1280" />
              {" "}
              <div className="vehicle__body">
                <p className="vehicle__index" aria-hidden="true">
                  01
                </p>
                {" "}
                <h3 className="vehicle__name">
                  Chery Tiggo 4 Pro
                </h3>
                {" "}
                <dl className="vehicle__specs">
                  <div>
                    <dt>
                      <Icon n="users" />
                      Passenger capacity
                    </dt>
                    <dd>
                      To be confirmed
                    </dd>
                  </div>
                  {" "}
                  <div>
                    <dt>
                      <Icon n="luggage" />
                      Luggage
                    </dt>
                    <dd>
                      To be confirmed
                    </dd>
                  </div>
                  {" "}
                  <div>
                    <dt>
                      <Icon n="route" />
                      Ideal for
                    </dt>
                    <dd>
                      To be confirmed
                    </dd>
                  </div>
                </dl>
                {" "}
                <a className="text-link" href="fleet.html#vehicle-01">
                  View this vehicle
                </a>
              </div>
            </article>
            <article className="vehicle" data-reveal="" style={{ "transitionDelay": "80ms" }}>
              <Media variant="media--light media--center" style={{ "aspectRatio": "3 / 2" }} src="assets/images/fleet/White%20Suzuki%20Swift%20-%20Hatchback.jpg" alt="White Suzuki Swift hatchback from the private fleet" loading="lazy" decoding="async" width="1920" height="1280" />
              {" "}
              <div className="vehicle__body">
                <p className="vehicle__index" aria-hidden="true">
                  02
                </p>
                {" "}
                <h3 className="vehicle__name">
                  Suzuki Swift
                </h3>
                {" "}
                <dl className="vehicle__specs">
                  <div>
                    <dt>
                      <Icon n="users" />
                      Passenger capacity
                    </dt>
                    <dd>
                      1–4 passengers
                    </dd>
                  </div>
                  {" "}
                  <div>
                    <dt>
                      <Icon n="luggage" />
                      Luggage
                    </dt>
                    <dd>
                      To be confirmed
                    </dd>
                  </div>
                  {" "}
                  <div>
                    <dt>
                      <Icon n="route" />
                      Ideal for
                    </dt>
                    <dd>
                      To be confirmed
                    </dd>
                  </div>
                </dl>
                {" "}
                <a className="text-link" href="fleet.html#vehicle-02">
                  View this vehicle
                </a>
              </div>
            </article>
            <article className="vehicle" data-reveal="" style={{ "transitionDelay": "160ms" }}>
              <Media variant="media--light media--center" style={{ "aspectRatio": "3 / 2" }} src="assets/images/fleet/White%20Suzuki%20Swift%20-%20Hatchback_opposite-direction.jpg" alt="White Suzuki Swift hatchback from the private fleet, seen from the rear" loading="lazy" decoding="async" width="1920" height="1280" />
              {" "}
              <div className="vehicle__body">
                <p className="vehicle__index" aria-hidden="true">
                  03
                </p>
                {" "}
                <h3 className="vehicle__name">
                  Suzuki Swift
                </h3>
                {" "}
                <dl className="vehicle__specs">
                  <div>
                    <dt>
                      <Icon n="users" />
                      Passenger capacity
                    </dt>
                    <dd>
                      1–4 passengers
                    </dd>
                  </div>
                  {" "}
                  <div>
                    <dt>
                      <Icon n="luggage" />
                      Luggage
                    </dt>
                    <dd>
                      To be confirmed
                    </dd>
                  </div>
                  {" "}
                  <div>
                    <dt>
                      <Icon n="route" />
                      Ideal for
                    </dt>
                    <dd>
                      To be confirmed
                    </dd>
                  </div>
                </dl>
                {" "}
                <a className="text-link" href="fleet.html#vehicle-03">
                  View this vehicle
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      {" "}
      <section className="wine-feature section--dark" aria-labelledby="wine-title">
        <div className="container wine-feature__inner">
          <div className="wine-feature__media" data-reveal="">
            <Media variant="media--dark media--center" style={{ "aspectRatio": "4 / 5" }} src="assets/images/wine-tours/winelands-valley.jpg" alt="Green vineyards in a Cape Winelands valley beneath a sunlit mountain" loading="lazy" decoding="async" width="1920" height="1280" />
          </div>
          {" "}
          <div className="wine-feature__copy" data-reveal="">
            <p className="eyebrow">
              Wine Tours
            </p>
            {" "}
            <h2 className="h2" id="wine-title">
              Explore the Cape Winelands
            </h2>
            {" "}
            <p className="lead">
              Private wine experiences at your own pace. Spend the day in Stellenbosch, Franschhoek or Paarl — or tell us where you'd like to go and we'll plan a custom route.
            </p>
            {" "}
            <ul className="region-list">
              <li>
                <a href="wine-tours.html#stellenbosch">
                  Stellenbosch
                </a>
              </li>
              <li>
                <a href="wine-tours.html#franschhoek">
                  Franschhoek
                </a>
              </li>
              <li>
                <a href="wine-tours.html#paarl">
                  Paarl
                </a>
              </li>
              <li>
                <a href="wine-tours.html#custom">
                  Custom destinations
                </a>
              </li>
            </ul>
            {" "}
            <div className="btn-row">
              <a className="btn btn--light" href="wine-tours.html">
                Explore Wine Tours{" "}
                <Icon n="arrow" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <Reviews />
      {" "}
      <section className="section section--cream" aria-labelledby="home-faq-title">
        <div className="container">
          <div className="section-head" data-reveal="">
            <p className="eyebrow">
              Questions
            </p>
            {" "}
            <h2 className="h2" id="home-faq-title">
              Before you enquire
            </h2>
          </div>
          {" "}
          <div className="faq-list">
            <article className="faq-item" data-reveal="">
              <h3>
                Does an enquiry confirm a booking?
              </h3>
              {" "}
              <p>
                No. Availability is subject to confirmation. A request is not a confirmed booking. We reply using the details you provide.
              </p>
            </article>
            {" "}
            <article className="faq-item" data-reveal="">
              <h3>
                Which areas do you serve?
              </h3>
              {" "}
              <p>
                Private transport and tours across Cape Town and the Cape Winelands, including airport transfers, business travel, wine tours and private tours.
              </p>
            </article>
            {" "}
            <article className="faq-item" data-reveal="">
              <h3>
                How do I get in touch?
              </h3>
              {" "}
              <p>
                Send the{" "}
                <a href="contact.html">
                  enquiry form
                </a>
                , call or WhatsApp{" "}
                <a href="tel:+27790235061">
                  079 023 5061
                </a>
                , or email{" "}
                <a href="mailto:andremoses100.am@gmail.com">
                  andremoses100.am@gmail.com
                </a>
                .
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
              Plan Your Journey
            </h2>
            {" "}
            <p className="lead">
              Tell us where you'd like to go and when you'd like to travel. Availability is subject to confirmation. A request is not a confirmed booking.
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
