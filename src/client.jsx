import { hydrateRoot } from "react-dom/client";
import Layout from "./components/Layout.jsx";
import { ROUTES } from "./routes.js";

const root = document.getElementById("app");
const page = document.body.dataset.page;
const route = ROUTES.find((r) => r.page === page);

if (root && route) {
  route.load().then(({ default: Page }) => {
    hydrateRoot(
      root,
      <Layout page={page}>
        <Page />
      </Layout>,
    );
  });
}
