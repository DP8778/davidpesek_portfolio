// Run after the Next and Storybook builds. No server or network required.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { pages } from "../stories/redesign_final/routes.mjs";

const root = process.cwd();
const index = JSON.parse(readFileSync(resolve(process.argv[2] || "storybook-static/index.json"), "utf8")).entries;
const stories = Object.values(index).filter(s => s.type === "story" && s.title.startsWith("Redesign finál/"));
function* walk(dir) {
  for (const file of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, file.name);
    if (file.isDirectory()) yield* walk(path);
    else yield path;
  }
}

const routes = [...walk("app")].filter(p => /\/page\.[jt]sx?$/.test(p))
  .map(p => "/" + relative("app", p).replace(/(^|\/)page\.[jt]sx?$/, ""));
assert.deepEqual(routes.sort(), Object.keys(pages).sort(), "Missing or obsolete portfolio route");
assert.equal(new Set(Object.values(pages)).size, routes.length, "Two routes use the same story");
const output = join(root, "out");
const markup = new Map();

for (const [route, id] of Object.entries(pages)) {
  assert(stories.some(s => s.id === id), `Missing built story for ${route}: ${id}`);
  const html = readFileSync(join(output, route === "/" ? "index.html" : route.slice(1) + ".html"), "utf8");
  assert.equal((html.match(/<h1\b/g) || []).length, 1, `Page heading: ${route}`);
  assert.equal((html.match(/<main\b/g) || []).length, 1, `Main landmark: ${route}`);
  markup.set(route, html);
}

for (const [route, html] of markup) {
  for (const tag of html.match(/<(?:a|img|source|video)\b[^>]*>/g) || []) {
    const attrs = Object.fromEntries([...tag.matchAll(/\s([\w:-]+)="([^"]*)"/g)].map(([, name, text]) => [name.toLowerCase(), text.replaceAll("&amp;", "&")]));
    const refs = [attrs.href, attrs.src, attrs.poster, ...(attrs.srcset || "").split(",").map(src => src.trim().split(/\s/)[0])].filter(Boolean);
    for (const value of refs) {
      const url = new URL(value, "https://portfolio.invalid" + route);
      if (url.origin !== "https://portfolio.invalid") continue;
      const target = decodeURIComponent(url.pathname).replace(/\/$/, "") || "/";
      if (markup.has(target)) {
        if (url.hash) assert(markup.get(target).includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `Missing anchor ${route} → ${value}`);
      } else assert(existsSync(join(output, target)), `Missing asset or route ${route} → ${value}`);
    }
  }
}
// Rotating archive images beyond the first three are not in prerendered HTML.
for (const path of walk("app/Portfolio/components")) {
  if (!/\/Heroimage(?:B|C|D|F|G|H)?\/index\.jsx$/.test(path)) continue;
  const config = readFileSync(path, "utf8").match(/const images = (\[[^;]+\]);/);
  assert(config, `Missing archive image list: ${path}`);
  for (const src of JSON.parse(config[1])) assert(existsSync(join(output, src)), `Missing gallery image: ${src}`);
}
console.log(`OK: ${routes.length} production pages, ${stories.length} final stories, internal links, anchors, media and archive thumbnails.`);
