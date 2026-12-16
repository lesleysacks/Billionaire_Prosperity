import Icon from "../components/Icon.jsx";
import Media from "../components/Media.jsx";

export default function Fleet() {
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
                  Fleet
                </span>
              </li>
            </ol>
          </nav>
          {" "}
          <p className="eyebrow">
            Our Fleet
          </p>
          {" "}
          <h1 className="display hero__title">
            Travel in comfort
          </h1>
          {" "}
          <p className="lead hero__intro">
            A small, carefully kept fleet for Cape Town airport transfers, business travel and days out in the Cape Winelands.
          </p>
        </div>
      </section>
      {" "}
      <section className="section" aria-label="Vehicles">
        <div className="container fleet-list">
          <article className="fleet-item" id="vehicle-01" aria-labelledby="vehicle-01-name">
            <div className="fleet-item__media" data-reveal="">
              <Media variant="media--light media--center" style={{ "aspectRatio": "3 / 2" }} src="assets/images/fleet/Grey%20Chery%20Tiggo%204%20Pro.jpg" alt="Grey Chery Tiggo 4 Pro from the private fleet" loading="lazy" decoding="async" width="1920" height="1280" />
            </div>
            {" "}
            <div className="fleet-item__copy" data-reveal="">
              <p className="eyebrow">
                Vehicle 01
              </p>
              {" "}
              <h2 className="fleet-item__name" id="vehicle-01-name">
                Chery Tiggo 4 Pro
              </h2>
              {" "}
              <dl className="fleet-item__specs">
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
              <a className="text-link" href="contact.html?vehicle=Chery%20Tiggo%204%20Pro#enquiry-form">
                Enquire about this vehicle{" "}
                <Icon n="arrow" />
              </a>
            </div>
          </article>
          <article className="fleet-item is-flipped" id="vehicle-02" aria-labelledby="vehicle-02-name">
            <div className="fleet-item__media" data-reveal="">
              <Media variant="media--light media--center" style={{ "aspectRatio": "3 / 2" }} src="assets/images/fleet/White%20Suzuki%20Swift%20-%20Hatchback.jpg" alt="White Suzuki Swift hatchback from the private fleet" loading="lazy" decoding="async" width="1920" height="1280" />
            </div>
            {" "}
            <div className="fleet-item__copy" data-reveal="">
              <p className="eyebrow">
                Vehicle 02
              </p>
              {" "}
              <h2 className="fleet-item__name" id="vehicle-02-name">
                Suzuki Swift
              </h2>
              {" "}
              <dl className="fleet-item__specs">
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
              <a className="text-link" href="contact.html?vehicle=Suzuki%20Swift#enquiry-form">
                Enquire about this vehicle{" "}
                <Icon n="arrow" />
              </a>
            </div>
          </article>
          <article className="fleet-item" id="vehicle-03" aria-labelledby="vehicle-03-name">
            <div className="fleet-item__media" data-reveal="">
              <Media variant="media--light media--center" style={{ "aspectRatio": "3 / 2" }} src="assets/images/fleet/White%20Suzuki%20Swift%20-%20Hatchback_opposite-direction.jpg" alt="White Suzuki Swift hatchback from the private fleet, seen from the rear" loading="lazy" decoding="async" width="1920" height="1280" />
            </div>
            {" "}
            <div className="fleet-item__copy" data-reveal="">
              <p className="eyebrow">
                Vehicle 03
              </p>
              {" "}
              <h2 className="fleet-item__name" id="vehicle-03-name">
                Suzuki Swift
              </h2>
              {" "}
              <dl className="fleet-item__specs">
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
              <a className="text-link" href="contact.html?vehicle=Suzuki%20Swift#enquiry-form">
                Enquire about this vehicle{" "}
                <Icon n="arrow" />
              </a>
            </div>
          </article>
        </div>
      </section>
      {" "}
      <section className="section section--cream fleet-note" aria-labelledby="fleet-note-title">
        <div className="container fleet-note__inner" data-reveal="">
          <h2 className="h3" id="fleet-note-title">
            Choosing the right vehicle
          </h2>
          {" "}
          <p className="lead">
            Let us know how many people are travelling and how much luggage you're bringing, and we'll confirm the most suitable vehicle for your journey.
          </p>
          {" "}
          <p className="faq-more">
            <a className="text-link" href="faq.html">
              Questions about enquiries and vehicles{" "}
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
