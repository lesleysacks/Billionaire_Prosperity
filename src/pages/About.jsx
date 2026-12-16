import Icon from "../components/Icon.jsx";
import Media from "../components/Media.jsx";

export default function About() {
  return (
    <>
      <section className="hero hero--page">
        <div className="hero__media">
          <Media variant="media--dark media--corner media--fill" src="assets/images/about/table-mountain-dusk.jpg" srcSet="assets/images/about/table-mountain-dusk-800.jpg 800w, assets/images/about/table-mountain-dusk.jpg 1035w" sizes="100vw" alt="Table Mountain across the bay at dusk" loading="eager" fetchPriority="high" decoding="async" width="1920" height="1080" />
        </div>
        {" "}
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
                  About
                </span>
              </li>
            </ol>
          </nav>
          {" "}
          <p className="eyebrow">
            About Us
          </p>
          {" "}
          <h1 className="display hero__title hero__title--long">
            Your Journey. Our Passion. Unforgettable Experiences.
          </h1>
        </div>
      </section>
      {" "}
      <section className="section" aria-labelledby="story-title">
        <div className="container story">
          <div className="story__copy stack" data-reveal="">
            <p className="eyebrow">
              Who We Are
            </p>
            {" "}
            <h2 className="h2" id="story-title">
              Private travel with a personal touch
            </h2>
            {" "}
            <p className="lead">
              We provide private transport and tours across Cape Town & the Cape Winelands — from airport transfers and business travel to relaxed days in the Winelands.
            </p>
            {" "}
            <p className="story__text">
              Our aim is simple: comfortable, dependable journeys arranged around your plans. Whether you're arriving after a long flight, heading to a meeting or spending the day exploring, we take care of the travel so you can focus on the rest.
            </p>
          </div>
          {" "}
          <div className="story__media" data-reveal="">
            <Media variant="media--light media--center" style={{ "aspectRatio": "4 / 5" }} src="assets/images/about/chauffeur.jpg" alt="Driver opening the car door for a passenger" loading="lazy" decoding="async" width="1000" height="667" />
          </div>
        </div>
      </section>
      {" "}
      <section className="section section--cream" aria-labelledby="mission-title">
        <div className="container mission-vision">
          <article className="stack" data-reveal="">
            <h2 className="h2" id="mission-title">
              Our Mission
            </h2>
            {" "}
            <p className="lead">
              At Billionaire Prosperity, our mission is to provide safe, reliable, affordable, and memorable travel experiences throughout Cape Town and the beautiful Western Cape.
            </p>
            {" "}
            <p className="story__text">
              We are committed to delivering exceptional Cape Town Tours, Winelands Tours, Wine Tours, Airport Travel, Cultural Tours, and Business Travel services, while showcasing the natural beauty, rich heritage, diverse cultures, and world-class hospitality of South Africa.
            </p>
            {" "}
            <p className="story__text">
              We put our customers first by providing professional service, comfortable travel, personalised experiences, and lasting memories.
            </p>
          </article>
          {" "}
          <article className="stack" data-reveal="">
            <h2 className="h2" id="vision-title">
              Our Vision
            </h2>
            {" "}
            <p className="lead">
              Our vision is to become a trusted and recognised tourism and travel company in South Africa, known for excellent service, unforgettable experiences, reliability, and professionalism.
            </p>
            {" "}
            <p className="story__text">
              We aim to connect local and international travellers with the beauty, culture, history, and experiences of Cape Town and the Western Cape, while contributing to local communities and promoting responsible and sustainable tourism.
            </p>
          </article>
        </div>
      </section>
      {" "}
      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <div className="section-head" data-reveal="">
            <p className="eyebrow">
              What Guides Us
            </p>
            {" "}
            <h2 className="h2" id="values-title">
              Our Values
            </h2>
          </div>
          {" "}
          <div className="pillars">
            <article className="pillar" data-reveal="" style={{ "transitionDelay": "0ms" }}>
              <span className="pillar__num" aria-hidden="true">
                01
              </span>
              {" "}
              <h3 className="pillar__title">
                Excellence
              </h3>
              {" "}
              <p className="pillar__text">
                We strive to deliver quality in everything we do.
              </p>
            </article>
            <article className="pillar" data-reveal="" style={{ "transitionDelay": "70ms" }}>
              <span className="pillar__num" aria-hidden="true">
                02
              </span>
              {" "}
              <h3 className="pillar__title">
                Customer Satisfaction
              </h3>
              {" "}
              <p className="pillar__text">
                Our clients are at the heart of our business.
              </p>
            </article>
            <article className="pillar" data-reveal="" style={{ "transitionDelay": "140ms" }}>
              <span className="pillar__num" aria-hidden="true">
                03
              </span>
              {" "}
              <h3 className="pillar__title">
                Safety & Reliability
              </h3>
              {" "}
              <p className="pillar__text">
                We prioritise the safety and comfort of every traveller.
              </p>
            </article>
            <article className="pillar" data-reveal="" style={{ "transitionDelay": "210ms" }}>
              <span className="pillar__num" aria-hidden="true">
                04
              </span>
              {" "}
              <h3 className="pillar__title">
                Integrity
              </h3>
              {" "}
              <p className="pillar__text">
                We conduct our business with honesty and professionalism.
              </p>
            </article>
            <article className="pillar" data-reveal="" style={{ "transitionDelay": "280ms" }}>
              <span className="pillar__num" aria-hidden="true">
                05
              </span>
              {" "}
              <h3 className="pillar__title">
                Cultural Respect
              </h3>
              {" "}
              <p className="pillar__text">
                We celebrate and respect the cultures, traditions, and heritage of the destinations we visit.
              </p>
            </article>
            <article className="pillar" data-reveal="" style={{ "transitionDelay": "350ms" }}>
              <span className="pillar__num" aria-hidden="true">
                06
              </span>
              {" "}
              <h3 className="pillar__title">
                Sustainability
              </h3>
              {" "}
              <p className="pillar__text">
                We promote tourism that benefits local communities and protects our natural environment.
              </p>
            </article>
          </div>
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
