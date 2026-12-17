import Icon from "../components/Icon.jsx";
import GalleryGrid from "../components/GalleryGrid.jsx";

export default function Gallery() {
  return (
    <>
      <section className="hero hero--page hero--plain">
        <div className="hero__scrim" aria-hidden="true"></div>
        {" "}
        <div className="container hero__content on-dark">
          <p className="eyebrow">
            Gallery
          </p>
          {" "}
          <h1 className="display hero__title">
            On the road
          </h1>
          {" "}
          <p className="lead hero__intro">
            Scenes from Cape Town and the Winelands: the places our transfers and private days can take you.
          </p>
        </div>
      </section>
      {" "}
      <GalleryGrid />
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
