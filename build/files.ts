import { cpSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { projects, site } from "../src/content";
import { readPosts } from "./posts";

const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const address = (path: string) => new URL(path, site.url).href;

/** Every page of the site. The build writes one file for each. */
export function allPaths() {
  return [
    "/",
    "/work/",
    ...projects.map((p) => `/work/${p.slug}/`),
    "/writing/",
    ...readPosts().map((p) => `/writing/${p.slug}/`),
    "/cv/",
  ];
}

function feed() {
  const items = readPosts().map((p) => {
    const url = address(`/writing/${p.slug}/`);
    return `<item><title>${escape(p.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${escape(p.summary)}</description></item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>${escape(site.name)}</title><link>${site.url}</link><description>${escape(site.description)}</description>${items.join("")}</channel></rss>`;
}

function sitemap() {
  const urls = allPaths().map((path) => `<url><loc>${address(path)}</loc></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`;
}

/** Adds the files that are not pages. Most hosts show `404.html` for an unknown address. */
export function writeFiles() {
  const folder = "dist";
  writeFileSync(join(folder, "feed.xml"), feed());
  writeFileSync(join(folder, "sitemap.xml"), sitemap());
  cpSync(join(folder, "404/index.html"), join(folder, "404.html"));
}
