/** A Markdown file from `src/posts`. `build/posts.ts` turns the files into this. */
export interface Post {
  /** The file name without `.md`, and the address: /writing/<slug>/ */
  slug: string;
  title: string;
  /** Year-month-day */
  date: string;
  summary: string;
  html: string;
  minutes: number;
}

const files = import.meta.glob<Post>("@/posts/*.md", { eager: true, import: "default" });

/** Every post, newest first. */
export const posts = Object.values(files).sort((a, b) => b.date.localeCompare(a.date));

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
