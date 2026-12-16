/** Every page of the site: output file, page key and component loader. */
export const ROUTES = [
  { page: "index", file: "index.html", load: () => import("./pages/Index.jsx") },
  { page: "services", file: "services.html", load: () => import("./pages/Services.jsx") },
  { page: "wine-tours", file: "wine-tours.html", load: () => import("./pages/WineTours.jsx") },
  { page: "fleet", file: "fleet.html", load: () => import("./pages/Fleet.jsx") },
  { page: "plan", file: "plan.html", load: () => import("./pages/Plan.jsx") },
  { page: "about", file: "about.html", load: () => import("./pages/About.jsx") },
  { page: "faq", file: "faq.html", load: () => import("./pages/Faq.jsx") },
  { page: "gallery", file: "gallery.html", load: () => import("./pages/Gallery.jsx") },
  { page: "contact", file: "contact.html", load: () => import("./pages/Contact.jsx") },
  { page: "404", file: "404.html", load: () => import("./pages/NotFound.jsx") },
];
