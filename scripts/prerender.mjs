/**
 * Writes one static HTML file per page: the page's own <head> (titles, meta,
 * canonical, JSON-LD) plus the React markup rendered on the server, so search
 * engines and no-JS visitors get full content. The client bundle then hydrates it.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const manifest = JSON.parse(fs.readFileSync(path.join(dist, ".vite", "manifest.json"), "utf8"));
const entry = manifest["src/client.jsx"];
const { render, ROUTES } = await import(pathToFileURL(path.join(root, "dist-ssr", "server.mjs")).href);

const css = (entry.css || []).map((href) => `    <link rel="stylesheet" href="${href}">`).join("\n");

for (const route of ROUTES) {
  const head = fs.readFileSync(path.join(root, "src", "heads", route.file), "utf8").trim();
  const body = await render(route.page);
  const html = `<!doctype html>
<html lang="en-ZA">
  <head>
    ${head.replace(/\n/g, "\n    ")}
    <script>document.documentElement.classList.add("js")</script>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/upgrade.css">
    <link rel="stylesheet" href="css/motion.css">
${css}
    <link rel="expect" href="#main" blocking="render">
    <script type="module" src="${entry.file}"></script>
  </head>
  <body data-page="${route.page}">
    <div id="app">${body}</div>
  </body>
</html>
`;
  fs.writeFileSync(path.join(dist, route.file), html);
  console.log("wrote", route.file);
}
fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
