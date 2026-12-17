import Icon from "../components/Icon.jsx";
import { useEffect } from "react";
import { initEnquiryForm } from "../lib/enquiry-form.mjs";

export default function Contact() {
  useEffect(() => {
    initEnquiryForm(document.querySelector("[data-enquiry-form]"));
  }, []);

  return (
    <>
      <section className="hero hero--compact hero--plain">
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
                  Contact
                </span>
              </li>
            </ol>
          </nav>
          {" "}
          <p className="eyebrow">
            Contact / Book Now
          </p>
          {" "}
          <h1 className="display hero__title">
            Plan Your Journey
          </h1>
          {" "}
          <p className="lead hero__intro">
            Enquire about a Cape Town airport transfer, business transport, wine tour or private tour. Tell us where you'd like to go and when you'd like to travel. Availability is subject to confirmation. A request is not a confirmed booking.
          </p>
        </div>
      </section>
      {" "}
      <section className="section contact" aria-label="Enquiry options">
        <div className="container contact__grid">
          <div className="contact__form-wrap">
            <h2 className="h3 contact__form-title">
              Send an enquiry
            </h2>
            {" "}
            <p className="contact__form-intro">
              Tell us where you'd like to go and when you'd like to travel. We'll receive your enquiry and get back to you. Availability is subject to confirmation. A request is not a confirmed booking. Fields marked{" "}
              <span aria-hidden="true">
                *
              </span>
              <span className="sr-only">
                with an asterisk
              </span>
              {" "}are required.
            </p>
            {" "}
            <noscript>
              <p className="notice">
                The enquiry form needs JavaScript to send your message. Please enable JavaScript, or contact us directly using the options on this page.
              </p>
            </noscript>
            {" "}
            <form id="enquiry-form" className="form" noValidate data-enquiry-form="">
              <p className="form__preset" data-service-preset="" hidden></p>
              {" "}
              <div className="form__summary" role="alert" data-summary="" hidden>
                Please check the highlighted fields and try again.
              </div>
              {" "}
              <div className="form__grid">
                <div className="field">
                  <label htmlFor="f-name">
                    Name{" "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <input id="f-name" name="name" type="text" autoComplete="name" required minLength="2" maxLength="80" aria-describedby="f-name-error" />
                  {" "}
                  <p className="field__error" id="f-name-error" data-error-for="name" aria-live="polite"></p>
                </div>
                {" "}
                <div className="field">
                  <label htmlFor="f-phone">
                    Phone / WhatsApp{" "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required maxLength="20" aria-describedby="f-phone-hint f-phone-error" />
                  {" "}
                  <p className="field__hint" id="f-phone-hint">
                    Include your country code if you're travelling from abroad.
                  </p>
                  {" "}
                  <p className="field__error" id="f-phone-error" data-error-for="phone" aria-live="polite"></p>
                </div>
                {" "}
                <div className="field">
                  <label htmlFor="f-email">
                    Email
                  </label>
                  {" "}
                  <input id="f-email" name="email" type="email" autoComplete="email" maxLength="120" aria-describedby="f-email-error" />
                  {" "}
                  <p className="field__error" id="f-email-error" data-error-for="email" aria-live="polite"></p>
                </div>
                {" "}
                <div className="field">
                  <label htmlFor="f-service">
                    Service{" "}
                    <span className="req" aria-hidden="true">
                      *
                    </span>
                  </label>
                  {" "}
                  <div className="select">
                    <select id="f-service" name="service" required aria-describedby="f-service-error">
                      <option value="">
                        Select a service
                      </option>
                      {" "}
                      <option value="airport-transfer">
                        Airport Transfer
                      </option>
                      {" "}
                      <option value="wine-tour">
                        Wine Tour
                      </option>
                      {" "}
                      <option value="business-transport">
                        Business Transport
                      </option>
                      {" "}
                      <option value="private-tour">
                        Private Tour
                      </option>
                      {" "}
                      <option value="other">
                        Other
                      </option>
                    </select>
                  </div>
                  {" "}
                  <p className="field__error" id="f-service-error" data-error-for="service" aria-live="polite"></p>
                </div>
                {" "}
                <div className="field">
                  <label htmlFor="f-pickup">
                    Pickup location
                  </label>
                  {" "}
                  <input id="f-pickup" name="pickup" type="text" autoComplete="off" maxLength="120" placeholder="e.g. Airport, hotel or address" />
                </div>
                {" "}
                <div className="field">
                  <label htmlFor="f-destination">
                    Destination
                  </label>
                  {" "}
                  <input id="f-destination" name="destination" type="text" autoComplete="off" maxLength="120" placeholder="Where are you heading?" />
                </div>
                {" "}
                <div className="field">
                  <label htmlFor="f-date">
                    Travel date
                  </label>
                  {" "}
                  <input id="f-date" name="date" type="date" aria-describedby="f-date-error" />
                  {" "}
                  <p className="field__error" id="f-date-error" data-error-for="date" aria-live="polite"></p>
                </div>
                {" "}
                <div className="field">
                  <label htmlFor="f-passengers">
                    Passengers
                  </label>
                  {" "}
                  <input id="f-passengers" name="passengers" type="number" inputMode="numeric" min="1" max="50" step="1" aria-describedby="f-passengers-error" />
                  {" "}
                  <p className="field__error" id="f-passengers-error" data-error-for="passengers" aria-live="polite"></p>
                </div>
                {" "}
                <div className="field field--full">
                  <label htmlFor="f-message">
                    Message
                  </label>
                  {" "}
                  <textarea id="f-message" name="message" rows="5" maxLength="800" placeholder="Flight details, timings, luggage or anything else we should know."></textarea>
                </div>
                {" "}
                <div className="field--hp" aria-hidden="true">
                  <label htmlFor="f-company">
                    Company
                  </label>
                  {" "}
                  <input id="f-company" name="company" type="text" tabIndex="-1" autoComplete="off" />
                </div>
              </div>
              {" "}
              <div className="form__footer">
                <button className="btn form__submit" type="submit" data-submit="">
                  <span data-submit-label="">
                    Send enquiry
                  </span>
                  {" "}
                  <Icon n="arrow" />
                </button>
                {" "}
                <p className="form__privacy" data-privacy="">
                  Your details are only used to respond to your enquiry. Availability is subject to confirmation. A request is not a confirmed booking.
                </p>
              </div>
            </form>
            {" "}
            <div className="result" data-result="" hidden tabIndex="-1" aria-live="polite">
              <div className="result__head">
                <span className="result__icon">
                  <Icon n="check" />
                </span>
                {" "}
                <div>
                  <h3 className="result__title" data-result-title="">
                    Your enquiry is ready to send
                  </h3>
                  {" "}
                  <p className="result__text" data-result-text=""></p>
                </div>
              </div>
              {" "}
              <div className="result__handoff" data-handoff="">
                <div className="btn-row">
                  <a className="btn" data-send-whatsapp="" href="#" target="_blank" rel="noopener" hidden>
                    <Icon n="whatsapp" />
                    {" "}Send via WhatsApp
                  </a>
                  {" "}
                  <a className="btn btn--ghost" data-send-email="" href="#" hidden>
                    <Icon n="mail" />
                    {" "}Send via email
                  </a>
                  {" "}
                  <button className="btn btn--ghost" type="button" data-copy="">
                    <Icon n="copy" />
                    {" "}
                    <span data-copy-label="">
                      Copy enquiry
                    </span>
                  </button>
                </div>
                {" "}
                <label className="result__preview-label" htmlFor="enquiry-preview">
                  Your enquiry
                </label>
                {" "}
                <textarea id="enquiry-preview" className="result__preview" rows="9" readOnly data-preview=""></textarea>
              </div>
            </div>
          </div>
          {" "}
          <aside className="contact__aside" aria-label="Other ways to reach us">
            <div className="wa-card on-dark" id="whatsapp">
              <p className="eyebrow">
                Prefer WhatsApp?
              </p>
              {" "}
              <h2 className="wa-card__title">
                Chat with us directly
              </h2>
              {" "}
              <p className="wa-card__text">
                Send a quick message with your dates and plans and we'll reply on WhatsApp.
              </p>
              {" "}
              <span className="btn btn--light is-disabled" data-wa-disabled="" aria-disabled="true">
                <Icon n="whatsapp" />
                {" "}WhatsApp Us
              </span>
              {" "}
              <a className="btn btn--light" data-wa-live="" data-wa="" href="https://wa.me/27790235061" hidden>
                <Icon n="whatsapp" />
                {" "}WhatsApp Us
              </a>
            </div>
            {" "}
            <div className="direct">
              <h2 className="direct__title">
                Contact details
              </h2>
              {" "}
              <ul className="direct__list">
                <li>
                  <Icon n="phone" />
                  {" "}
                  <div>
                    <span className="direct__label">
                      Phone
                    </span>
                    <a href="tel:+27790235061">
                      079 023 5061
                    </a>
                    <a href="tel:+27621338497">
                      062 133 8497
                    </a>
                  </div>
                </li>
                {" "}
                <li>
                  <Icon n="mail" />
                  {" "}
                  <div>
                    <span className="direct__label">
                      Email
                    </span>
                    <a href="mailto:andremoses100.am@gmail.com">
                      andremoses100.am@gmail.com
                    </a>
                  </div>
                </li>
                {" "}
                <li>
                  <Icon n="route" />
                  {" "}
                  <div>
                    <span className="direct__label">
                      Service area
                    </span>
                    <span>
                      Cape Town & the Cape Winelands
                    </span>
                  </div>
                </li>
              </ul>
            </div>
            {" "}
            <div className="direct">
              <h2 className="direct__title">
                What happens next
              </h2>
              {" "}
              <ol className="next-steps">
                <li>
                  Send your enquiry using this form, or contact us on WhatsApp or by email.
                </li>
                {" "}
                <li>
                  We receive it and reply to confirm availability and the details.
                </li>
                {" "}
                <li>
                  A request is not a confirmed booking.
                </li>
              </ol>
              {" "}
              <p className="faq-more">
                <a className="text-link" href="faq.html">
                  Read FAQs{" "}
                  <Icon n="arrow" />
                </a>
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
