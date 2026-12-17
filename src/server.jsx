import { renderToString } from "react-dom/server";
import Layout from "./components/Layout.jsx";
import { ROUTES } from "./routes.js";

export { ROUTES };

export async function render(page) {
  const route = ROUTES.find((r) => r.page === page);
  const { default: Page } = await route.load();
  return renderToString(
    <Layout page={page}>
      <Page />
    </Layout>,
  );
}
