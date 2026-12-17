import { useEffect, useState } from "react";
import Icon from "./Icon.jsx";
import { applyWhatsappLinks } from "../lib/enquiry-form.mjs";
import { initRevealFallback } from "../lib/motion.mjs";

export const NAV = [
  { href: "index.html", label: "Home", page: "index" },
  { href: "services.html", label: "Services", page: "services" },
  { href: "wine-tours.html", label: "Wine Tours", page: "wine-tours" },
  { href: "fleet.html", label: "Fleet", page: "fleet" },
  { href: "plan.html", label: "Plan & Price", page: "plan" },
  { href: "about.html", label: "About", page: "about" },
  { href: "contact.html", label: "Contact", page: "contact" },
];

function Header({ page }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const mq = window.matchMedia("(min-width: 1100px)");
    const onMq = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.querySelector(".menu-toggle")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const current = (item) => (item.page === page ? "page" : undefined);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`} data-header="">
      <div className="container site-header__inner">
        <a className="brand" href="index.html" aria-label="Billionaire Prosperity — home">
          <span className="brand__mark" aria-hidden="true">
            <Icon n="logo" />
          </span>{" "}
          <span className="brand__text">
            <span className="brand__name">Billionaire Prosperity</span>{" "}
            <span className="brand__tag">Cape Winelands</span>
          </span>
        </a>{" "}
        <nav className="primary-nav" aria-label="Primary">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} aria-current={current(item)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>{" "}
        <div className="site-header__actions">
          <a className="btn site-header__cta" href="contact.html">
            Book / Enquire
          </a>{" "}
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open ? "true" : "false"}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>{" "}
            <span className="menu-toggle__open">
              <Icon n="menu" />
            </span>{" "}
            <span className="menu-toggle__close">
              <Icon n="close" />
            </span>
          </button>
        </div>
      </div>
      <div className={`mobile-nav${open ? " is-visible" : ""}`} id="mobile-nav" hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            {NAV.map((item, i) => (
              <li key={item.href} style={{ "--i": String(i) }}>
                <a href={item.href} aria-current={current(item)} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-nav__actions">
          <a className="btn" href="contact.html">
            Book / Enquire
          </a>{" "}
          <a className="btn btn--ghost-light" href="contact.html#whatsapp" data-wa="">
            <Icon n="whatsapp" /> WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);
  const explore = [...NAV.filter((n) => n.page !== "contact"), { href: "faq.html", label: "FAQs" }, { href: "contact.html", label: "Contact" }];
  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <p className="site-footer__name">Billionaire Prosperity</p>
            <p className="site-footer__tag">Private Transport &amp; Tours</p>
            <p className="site-footer__desc">
              Private transport and tours across Cape Town &amp; the Cape Winelands. Airport transfers, business travel, wine
              tours and journeys planned around you.
            </p>
            <a className="btn btn--ghost-light site-footer__wa" href="contact.html#whatsapp" data-wa="">
              <Icon n="whatsapp" /> WhatsApp Us
            </a>
          </div>
          <nav className="site-footer__col" aria-label="Footer">
            <h2 className="site-footer__heading">Explore</h2>
            <ul>
              {explore.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="site-footer__col">
            <h2 className="site-footer__heading">Services</h2>
            <ul>
              <li><a href="services.html#airport-transfers">Airport Transfers</a></li>
              <li><a href="services.html#business-transport">Business Transport</a></li>
              <li><a href="wine-tours.html">Wine Tours</a></li>
              <li><a href="services.html#private-tours">Private Tours</a></li>
              <li><a href="plan.html">Instant Quote &amp; Availability</a></li>
              <li><a href="contact.html?service=other">Custom Journeys</a></li>
            </ul>
          </div>
          <div className="site-footer__col">
            <h2 className="site-footer__heading">Contact</h2>
            <ul className="site-footer__contact">
              <li>
                <Icon n="phone" />
                <a href="tel:+27790235061">079 023 5061</a>
              </li>
              <li>
                <Icon n="mail" />
                <a href="mailto:andremoses100.am@gmail.com">andremoses100.am@gmail.com</a>
              </li>
              <li>
                <Icon n="whatsapp" />
                <a href="contact.html#whatsapp" data-wa="">WhatsApp</a>
              </li>
              <li>
                <Icon n="route" />
                <span>Serving Cape Town &amp; the Cape Winelands</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>
            © <span data-year="">{year}</span> Billionaire Prosperity. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ page, children }) {
  useEffect(() => {
    applyWhatsappLinks(document);
    return initRevealFallback(document);
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true"></div>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header page={page} />
      <main id="main" tabIndex="-1">
        {children}
      </main>
      <Footer />
      <a className="wa-fab" href="contact.html#whatsapp" data-wa="" aria-label="Chat with us on WhatsApp">
        <Icon n="whatsapp" className="wa-fab__icon" />
        <span className="wa-fab__label" aria-hidden="true">
          WhatsApp
        </span>
      </a>
    </>
  );
}
