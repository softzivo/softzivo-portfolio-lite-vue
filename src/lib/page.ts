import { useHead } from "@unhead/vue";
import { site } from "@/content";

interface Page {
  /** Leave out on the home page. */
  title?: string;
  description?: string;
  /** Leave out for a page that search engines should skip. */
  path?: string;
  /** Year-month-day, for a post. */
  published?: string;
}

/** The title of a page and what search engines and link previews read. */
export function usePage({ title, description = site.description, path, published }: Page) {
  const full = title ? `${title} | ${site.name}` : `${site.name}, ${site.jobTitle.toLowerCase()}`;
  const url = path && new URL(path, site.url).href;
  useHead({
    title: full,
    link: [
      ...(url ? [{ rel: "canonical" as const, href: url }] : []),
      { rel: "alternate", type: "application/rss+xml", href: "/feed.xml" },
    ],
    meta: [
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:site_name", content: site.name },
      { property: "og:type", content: published ? "article" : "website" },
      { property: "og:image", content: new URL("/opengraph-image.png", site.url).href },
      { name: "twitter:card", content: "summary_large_image" },
      ...(published ? [{ property: "article:published_time", content: published }] : []),
      ...(url ? [{ property: "og:url", content: url }] : [{ name: "robots", content: "noindex" }]),
    ],
  });
}
