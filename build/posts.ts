import { readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { marked } from "marked";
import type { Plugin } from "vite";
import type { Post } from "../src/lib/posts";

const folder = join(import.meta.dirname, "../src/posts");

function readPost(file: string): Post {
  const source = readFileSync(join(folder, file), "utf8").replaceAll("\r\n", "\n");
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(`${file} must start with title, date and summary between two --- lines.`);

  const [, head = "", body = ""] = match;
  const field = (name: string) => {
    const value = head.match(new RegExp(`^${name}:\\s*(.+)$`, "m"))?.[1]?.trim();
    if (!value) throw new Error(`${file} has no ${name}.`);
    return value;
  };

  return {
    slug: file.replace(/\.md$/, ""),
    title: field("title"),
    date: field("date"),
    summary: field("summary"),
    html: marked.parse(body, { async: false }),
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
  };
}

/** Every Markdown file in `src/posts`, newest first. */
export function readPosts() {
  return readdirSync(folder)
    .filter((file) => file.endsWith(".md"))
    .map(readPost)
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Lets the site import a Markdown file as a finished post, so the visitor downloads no Markdown reader. */
export function markdownPosts(): Plugin {
  return {
    name: "markdown-posts",
    enforce: "pre",
    load(id) {
      if (id.endsWith(".md")) return { code: `export default ${JSON.stringify(readPost(basename(id)))}`, map: null };
    },
  };
}
