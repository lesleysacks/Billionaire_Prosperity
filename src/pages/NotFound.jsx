import Icon from "../components/Icon.jsx";
import Media from "../components/Media.jsx";

export default function NotFound() {
  return (
    <>
      <section className="hero hero--page hero--plain">
        <div className="hero__scrim" aria-hidden="true"></div>
        {" "}
        <div className="container hero__content on-dark">
          <p className="eyebrow">
            404
          </p>
          {" "}
          <h1 className="display hero__title">
            Wrong turn
          </h1>
          {" "}
          <p className="lead hero__intro">
            The page you were looking for isn't here. Head back home or get in touch to plan your journey.
          </p>
          {" "}
          <div className="btn-row">
            <a className="btn" href="index.html">
              Back to home
            </a>
            {" "}
            <a className="btn btn--ghost-light" href="contact.html">
              Book / Enquire
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
