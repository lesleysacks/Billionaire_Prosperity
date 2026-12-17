import Icon from "../components/Icon.jsx";
import Media from "../components/Media.jsx";
import { PriceTag, TourInclusions } from "../components/Sections.jsx";
import WinelandsMap from "../components/WinelandsMap.jsx";
import { PRICING } from "../data/sample.js";

export default function WineTours() {
  return (
    <>
      <section className="hero hero--full">
        <div className="hero__media">
          <Media variant="media--dark media--corner media--fill" src="assets/images/wine-tours/winelands-valley.jpg" srcSet="assets/images/wine-tours/winelands-valley-800.jpg 800w, assets/images/wine-tours/winelands-valley.jpg 1920w" sizes="100vw" alt="Green vineyards in a Cape Winelands valley beneath a sunlit mountain" loading="eager" fetchPriority="high" decoding="async" width="1920" height="1280" />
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
                  Wine Tours
                </span>
              </li>
            </ol>
          </nav>
          {" "}
          <p className="eyebrow">
            Private Wine Tours
          </p>
          {" "}
          <h1 className="display hero__title">
            Explore the Cape Winelands
          </h1>
          {" "}
          <p className="lead hero__intro">
            Private wine tours through Stellenbosch, Franschhoek and Paarl — or a custom Cape Winelands route — at your own pace.
          </p>
          {" "}
          <div className="btn-row">
            <a className="btn" href="contact.html?service=wine-tour">
              Plan Your Wine Tour{" "}
              <Icon n="arrow" />
            </a>
            {" "}
            <a className="btn btn--ghost-light" href="#destinations">
              View destinations
            </a>
          </div>
        </div>
      </section>
      {" "}
      <section className="section intro" aria-labelledby="intro-title">
        <div className="container intro__inner" data-reveal="">
          <p className="eyebrow">
            Your Day, Your Pace
          </p>
          {" "}
          <h2 className="h2" id="intro-title">
            A private day in the vineyards
          </h2>
          {" "}
          <p className="lead">
            No crowded coaches and no fixed timetable. Choose Stellenbosch, Franschhoek, Paarl or a custom mix of Cape Winelands stops, linger where you like, and travel comfortably between each tasting.
          </p>
        </div>
      </section>
      <TourInclusions />
      {" "}
      <section className="destinations" id="destinations" aria-labelledby="dest-title">
        <div className="container">
          <h2 className="sr-only" id="dest-title">
            Destinations
          </h2>
          {" "}
          <article className="dest" id="stellenbosch">
            <div className="dest__media" data-reveal="">
              <Media variant="media--light media--center" style={{ "aspectRatio": "16 / 11" }} src="assets/images/wine-tours/stellenbosch-estate.jpg" alt="Vineyards and a whitewashed farmhouse below the mountains near Stellenbosch" loading="lazy" decoding="async" width="1400" height="933" />
            </div>
            {" "}
            <div className="dest__copy stack" data-reveal="">
              <span className="dest__index" aria-hidden="true">
                01
              </span>
              {" "}
              <h3 className="dest__name">
                Stellenbosch
              </h3>
              {" "}
              <p className="dest__text">
                Oak-lined streets, mountain views and a wide choice of wine farms, all within easy reach of Cape Town.
              </p>
              <PriceTag amount={PRICING.wine.routes[0].half} unit="per vehicle, half day" />
              {" "}
              <a className="text-link" href="contact.html?service=wine-tour">
                Enquire about Stellenbosch{" "}
                <Icon n="arrow" />
              </a>
            </div>
          </article>
          <article className="dest is-flipped" id="franschhoek">
            <div className="dest__media" data-reveal="">
              <Media variant="media--light media--center" style={{ "aspectRatio": "16 / 11" }} src="assets/images/wine-tours/franschhoek-valley.jpg" alt="The Franschhoek valley and its mountain range" loading="lazy" decoding="async" width="1400" height="933" />
            </div>
            {" "}
            <div className="dest__copy stack" data-reveal="">
              <span className="dest__index" aria-hidden="true">
                02
              </span>
              {" "}
              <h3 className="dest__name">
                Franschhoek
              </h3>
              {" "}
              <p className="dest__text">
                A valley town set against dramatic peaks — ideal for a slower day of tastings and long lunches.
              </p>
              <PriceTag amount={PRICING.wine.routes[1].half} unit="per vehicle, half day" />
              {" "}
              <a className="text-link" href="contact.html?service=wine-tour">
                Enquire about Franschhoek{" "}
                <Icon n="arrow" />
              </a>
            </div>
          </article>
          <article className="dest" id="paarl">
            <div className="dest__media" data-reveal="">
              <Media variant="media--light media--center" style={{ "aspectRatio": "16 / 11" }} src="assets/images/wine-tours/paarl-vineyards.jpg" alt="Rows of vines stretching towards the mountains in the Cape Winelands" loading="lazy" decoding="async" width="1400" height="933" />
            </div>
            {" "}
            <div className="dest__copy stack" data-reveal="">
              <span className="dest__index" aria-hidden="true">
                03
              </span>
              {" "}
              <h3 className="dest__name">
                Paarl
              </h3>
              {" "}
              <p className="dest__text">
                Broad valleys and granite outcrops, with a relaxed pace that suits an unhurried private day.
              </p>
              <PriceTag amount={PRICING.wine.routes[2].half} unit="per vehicle, half day" />
              {" "}
              <a className="text-link" href="contact.html?service=wine-tour">
                Enquire about Paarl{" "}
                <Icon n="arrow" />
              </a>
            </div>
          </article>
          <article className="dest is-flipped" id="custom">
            <div className="dest__media" data-reveal="">
              <Media variant="media--light media--center" style={{ "aspectRatio": "16 / 11" }} src="assets/images/wine-tours/oak-avenue.jpg" alt="An oak-lined avenue leading to a Cape Dutch homestead" loading="lazy" decoding="async" width="1400" height="937" />
            </div>
            {" "}
            <div className="dest__copy stack" data-reveal="">
              <span className="dest__index" aria-hidden="true">
                04
              </span>
              {" "}
              <h3 className="dest__name">
                Custom destinations
              </h3>
              {" "}
              <p className="dest__text">
                Prefer a mix of regions, a slower day, or estates we have not listed here? Tell us where you'd like to go and we'll help plan a private route.
              </p>
              <PriceTag amount={PRICING.wine.routes[3].half} unit="per vehicle, half day" />
              {" "}
              <a className="text-link" href="contact.html?service=wine-tour">
                Enquire about a custom wine tour{" "}
                <Icon n="arrow" />
              </a>
            </div>
          </article>
          <article className="dest" id="cape-town">
            <div className="dest__media" data-reveal="">
              <Media variant="media--light media--center" style={{ "aspectRatio": "16 / 11" }} src="assets/images/wine-tours/cape-town.jpg" alt="Cape Town and Table Mountain seen from the sea" loading="lazy" decoding="async" width="1400" height="1050" />
            </div>
            {" "}
            <div className="dest__copy stack" data-reveal="">
              <span className="dest__index" aria-hidden="true">
                05
              </span>
              {" "}
              <h3 className="dest__name">
                Cape Town Tour
              </h3>
              {" "}
              <p className="dest__text">
                A private day around Cape Town, planned around the places you'd like to see.
              </p>
              {" "}
              <dl className="vehicle__specs dest__route">
                <div>
                  <dt>
                    <Icon n="route" />
                    Route & activities
                  </dt>
                  <dd>
                    To be confirmed
                  </dd>
                </div>
              </dl>
              {" "}
              <a className="text-link" href="contact.html?service=private-tour">
                Enquire about a Cape Town tour{" "}
                <Icon n="arrow" />
              </a>
            </div>
          </article>
        </div>
      </section>
      <WinelandsMap />
      {" "}
      <section className="section section--cream" aria-labelledby="how-title">
        <div className="container">
          <div className="section-head" data-reveal="">
            <p className="eyebrow">
              How It Works
            </p>
            {" "}
            <h2 className="h2" id="how-title">
              Planning your wine tour
            </h2>
          </div>
          {" "}
          <ol className="steps">
            <li className="step" data-reveal="" style={{ "transitionDelay": "0ms" }}>
              <span className="step__num" aria-hidden="true">
                01
              </span>
              {" "}
              <h3 className="step__title">
                Tell us your day
              </h3>
              {" "}
              <p className="step__text">
                Share your date, group size and any regions or estates you have in mind.
              </p>
            </li>
            <li className="step" data-reveal="" style={{ "transitionDelay": "80ms" }}>
              <span className="step__num" aria-hidden="true">
                02
              </span>
              {" "}
              <h3 className="step__title">
                We plan the route
              </h3>
              {" "}
              <p className="step__text">
                We'll suggest a comfortable route and timings that suit your group.
              </p>
            </li>
            <li className="step" data-reveal="" style={{ "transitionDelay": "160ms" }}>
              <span className="step__num" aria-hidden="true">
                03
              </span>
              {" "}
              <h3 className="step__title">
                Enjoy the Winelands
              </h3>
              {" "}
              <p className="step__text">
                Relax between stops while someone else takes care of the driving.
              </p>
            </li>
          </ol>
          {" "}
          <div className="btn-row steps__cta" data-reveal="">
            <a className="btn" href="contact.html?service=wine-tour">
              Plan Your Wine Tour{" "}
              <Icon n="arrow" />
            </a>
            {" "}
            <a className="btn btn--ghost" href="contact.html#whatsapp" data-wa="" data-wa-message="Hello, I'd like to plan a private wine tour.">
              <Icon n="whatsapp" />
              {" "}WhatsApp Us
            </a>
          </div>
        </div>
      </section>
      {" "}
      <section className="section" aria-labelledby="wine-faq-title">
        <div className="container">
          <div className="section-head" data-reveal="">
            <p className="eyebrow">
              Questions
            </p>
            {" "}
            <h2 className="h2" id="wine-faq-title">
              Wine tour FAQs
            </h2>
          </div>
          {" "}
          <div className="faq-list">
            <article className="faq-item" data-reveal="">
              <h3>
                Do you run private wine tours or group coaches?
              </h3>
              {" "}
              <p>
                Tours are private. There are no crowded coaches and no fixed timetable. You choose the regions and pace.
              </p>
            </article>
            {" "}
            <article className="faq-item" data-reveal="">
              <h3>
                Which regions can we visit?
              </h3>
              {" "}
              <p>
                Stellenbosch, Franschhoek, Paarl, or a{" "}
                <a href="#custom">
                  custom destination
                </a>
                . A private Cape Town day can be arranged separately.
              </p>
            </article>
            {" "}
            <article className="faq-item" data-reveal="">
              <h3>
                How do I enquire?
              </h3>
              {" "}
              <p>
                Use the{" "}
                <a href="contact.html?service=wine-tour">
                  enquiry form with Wine Tour selected
                </a>
                , or WhatsApp us with your date, group size and any estates you have in mind. Availability is subject to confirmation. A request is not a confirmed booking.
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
              Plan your wine tour
            </h2>
            {" "}
            <p className="lead">
              Tell us your date, group size and the regions you'd like to explore. Availability is subject to confirmation. A request is not a confirmed booking.
            </p>
          </div>
          {" "}
          <div className="btn-row cta-band__actions">
            <a className="btn" href="contact.html?service=wine-tour">
              Plan Your Wine Tour{" "}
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
