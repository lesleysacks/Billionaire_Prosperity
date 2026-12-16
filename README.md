# Billionaire Prosperity — Private Transport & Tours, Cape Winelands

React site, pre-rendered to static HTML for https://billionaireprosperity.co.za (GitHub Pages). Every page is rendered to plain HTML at build time, so search engines and visitors without JavaScript see the full content; React then makes the planner, calendar, reviews, map and gallery interactive.

## Build and run

Needs Node.js 22.

```bash
npm ci
npm run build     # writes the finished site to dist/
npm test          # checks the built site, SEO tags and the form/quote logic
npm run preview   # build, then serve dist/ locally
```

Source layout:

- `src/pages/*.jsx` — one component per page; `src/heads/*.html` — each page's `<head>` (titles, descriptions, canonical, Open Graph, JSON-LD)
- `src/components/` — layout, trip planner and calendar, reviews, Winelands map, gallery lightbox
- `src/lib/` — enquiry form, quote maths, motion fallback; `src/data/sample.js` — prices, reviews, availability
- `public/` — copied as-is: `css/`, `assets/`, favicons, `robots.txt`, `sitemap.xml`, `CNAME`
- `scripts/prerender.mjs` — renders every route into `dist/<page>.html`

## Deploy

`.github/workflows/deploy.yml` builds, tests and publishes `dist/` on every push to `main`. One-time setting: in the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**. Until that is switched, Pages keeps serving the old files from the branch.

## Sample content to replace before going live

`src/data/sample.js` holds made-up prices, reviews, airport-pickup steps, tour inclusions and calendar availability so the layout can be reviewed. While `SAMPLE_MODE` is `true` every one of these shows a visible “Sample” label. Before launch: put in the owner's real prices and real client reviews (with their permission), then set `SAMPLE_MODE = false`. Never publish the sample reviews as real ones, and do not add rating schema for them.

## Pages

- `index.html` — Home (canonical URL is `https://billionaireprosperity.co.za/`)
- `services.html`
- `wine-tours.html` — with an interactive Winelands route map
- `plan.html` — instant estimate and availability calendar; “Request this booking” prefills the contact form
- `fleet.html`
- `about.html`
- `faq.html`
- `gallery.html` — hidden: not linked from nav, footer or sitemap, and marked `noindex`. It now holds Unsplash stock photos (credits in `docs/IMAGE-CREDITS.md`) and must not be presented as client photos.
- `contact.html` — enquiry form (posts to Google Apps Script / Google Sheets, with WhatsApp and email as a fallback)
- `404.html`

## Motion

Page-to-page transitions use cross-document View Transitions (`public/css/motion.css`). Scroll effects (reading progress bar, hero parallax, section and image reveals) use CSS scroll-driven animations with an IntersectionObserver fallback. All motion is switched off for visitors who ask for reduced motion.

## Search engines

Indexable pages have unique titles, meta descriptions, canonical URLs, Open Graph tags and JSON-LD (`Organization`, `WebSite`, `WebPage`, `Service`, `BreadcrumbList`, and `FAQPage` on `faq.html`). `robots.txt` allows crawling. `sitemap.xml` lists the public pages and points at the homepage `/`, not `index.html`. Gallery and the 404 page are `noindex`. Do not add `noindex` to the rest of the site.

Social shares use `assets/images/hero/og-default.jpg` (1200×630). The organisation logo in structured data is `assets/images/brand/logo.png`.

Google Analytics, Google Search Console and Google Business Profile are not embedded in the HTML. Set those up in the Google accounts for this domain; do not invent tracking IDs.

The SEO audit, keyword map, Lighthouse lab scores, Search Console checklist and 90-day plan are in `docs/SEO-REPORT.md`.

## Client details still to confirm

Do not invent these. Unconfirmed fields stay neutral until the business owner supplies them.

In `src/lib/enquiry.mjs`, the `SITE` object:

- `whatsapp` — `27790235061`, the international form of the published number 079 023 5061. WhatsApp links use `https://wa.me/27790235061`.
- `email` — `andremoses100.am@gmail.com`, the address already published in the footer. It only builds a `mailto:` link. The page does not send email by itself.
- `formEndpoint` — Google Apps Script web app that writes to the Enquiries sheet. The URL is public by design (the browser has to call it) and is not a secret.

Still unconfirmed in the HTML:

- Luggage and “ideal for” on every fleet card, and passenger capacity for the Chery Tiggo 4 Pro. The home page and fleet page previously disagreed (1–4 and 1–6), so that capacity now says “To be confirmed”.
- Both Suzuki Swift cards use the consistent published capacity of 1–4 passengers. There is no Chevrolet image in the repository.
- Cape Town tour route and activities on `wine-tours.html`.
- Logo: the header still uses the monogram. Print files in `assets/logo/` are not wired into the pages.

## Checks

```bash
npm run build && npm test
```

## Photos

Images live in `public/assets/images/`. The home hero and fleet photos are the business's own; services, wine tours, about and gallery photos are from Unsplash (see `docs/IMAGE-CREDITS.md`) and can be swapped for real ones at the same paths.

| Path | Used on |
| --- | --- |
| `assets/images/hero/index_image.jpg` (plus `-800` / `-1400` srcset) | Home hero |
| `assets/images/hero/og-default.jpg` | Social share image (1200×630) |
| `assets/images/brand/logo.png` | Apple touch icon and Organisation schema logo |
| `assets/images/services/*.jpg` | Service cards and the services page |
| `assets/images/fleet/*.jpg` | Fleet |
| `assets/images/wine-tours/*.jpg` | Wine tours |
| `assets/images/about/*.jpg` | About |
| `assets/images/gallery/gallery-01.jpg` … `gallery-09.jpg` | Gallery (page is `noindex` until photos are ready) |

## Contact form

The form checks name, phone, service, email format, a future travel date, and a whole-number passenger count (1–50) in the browser and again in Apps Script. On submit it POSTs to the Apps Script web app, which writes a row to the `Enquiries` tab of [Billionaire Prosperity - Enquiry Register](https://docs.google.com/spreadsheets/d/1F2hVNrAnCIa9PeO9e3bKT2e_LYNQ171Dvh0R2HTfL9E/edit). Success is shown only after the script returns JSON such as `{"status":"ok","id":"BP-0001"}`. If that confirmation is missing, the page offers WhatsApp, email, or copy instead. Availability is subject to confirmation. A request is not a confirmed booking. There is no booking engine and no payment processing.

Pickup and destination are appended to **Customer Message**. No new sheet columns are required.

### Confirmation strategy (do not use `no-cors`)

Google Apps Script web apps cannot answer CORS preflights (`OPTIONS`). A `fetch` with `mode: "no-cors"` yields an opaque response, which cannot prove that the row was saved.

The browser therefore sends a CORS simple request:

- `POST` with `mode: "cors"` and `redirect: "follow"`
- `Content-Type: application/x-www-form-urlencoded` (not `application/json`, which would preflight)
- Body fields: `name`, `phone`, `email`, `service`, `travel_date`, `passengers`, `message`, `source`, `started_at`, and the honeypot `company`

Apps Script runs `doPost`, then 302-redirects to `script.googleusercontent.com/macros/echo`. The browser follows that redirect with GET and reads JSON. `Access-Control-Allow-Origin: *` is already present on that response, so the page can require `status === "ok"` and a `BP-####` enquiry ID before showing success.

### Spam protection

- Hidden honeypot field `company` (client and server drop it; no success message)
- `started_at` timestamp from page load: reject instant or week-old submissions
- Submit button disabled while a request is in flight; a client guard blocks double clicks
- Server `LockService` plus a 2-minute name/phone/service duplicate window (returns the existing ID)
- Formula-like values (`=`, `+`, `-`, `@`) are quoted before they are written
- Apps Script logs only event codes and enquiry IDs, not names, emails, phones, or messages

### Deploy the Apps Script

The live web app still needs this repo's `google-apps-script/Code.gs` pasted in and deployed. Until that happens, the current deployment can accept form fields and return JSON, but it appends after ~1,000 prefilled **Status = New** rows and treats JSON bodies as empty enquiries.

1. Open the sheet → **Extensions → Apps Script**.
2. Replace `Code.gs` with `google-apps-script/Code.gs` from this repository.
3. Save.
4. **Deploy → New deployment** (or **Manage deployments → Edit → New version**).
   - Type: Web app
   - Execute as: Me
   - Who has access: Anyone
5. Authorise the script if prompted (spreadsheet access).
6. If the `/exec` URL changes, update `SITE.formEndpoint` in `src/lib/enquiry.mjs`.
7. Send one test enquiry from `contact.html`, confirm a `BP-0001`-style ID on screen, and check that it landed in row 2 (the first blank Enquiry ID), not at row 1000.
8. Optional: **Deploy → Test deployments** uses `/dev` and is only callable while you are signed in, so it is not a substitute for the `/exec` URL.

`doGet` is a health check only. It must not write rows. Keep the sheet timezone / script timezone at `Africa/Johannesburg`. No column changes are required.
