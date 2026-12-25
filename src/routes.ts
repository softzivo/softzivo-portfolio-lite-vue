import type { RouteRecordRaw, RouterScrollBehavior } from "vue-router";
import { projects } from "@/content";
import { posts } from "@/lib/posts";
import HomePage from "@/pages/HomePage.vue";
import NotFoundPage from "@/pages/NotFoundPage.vue";

/** An address made from these words, and nothing else. */
const oneOf = (items: { slug: string }[]) => `:slug(${items.map((i) => i.slug).join("|")})`;

export const routes: RouteRecordRaw[] = [
  { path: "/", component: HomePage },
  { path: "/work/", component: () => import("@/pages/WorkPage.vue") },
  { path: `/work/${oneOf(projects)}/`, component: () => import("@/pages/ProjectPage.vue"), props: true },
  { path: "/writing/", component: () => import("@/pages/WritingPage.vue") },
  { path: `/writing/${oneOf(posts)}/`, component: () => import("@/pages/PostPage.vue"), props: true },
  { path: "/cv/", component: () => import("@/pages/CvPage.vue") },
  { path: "/:path(.*)*", component: NotFoundPage },
];

export const scrollBehavior: RouterScrollBehavior = (to, _from, saved) => {
  if (saved) return saved;
  if (to.hash) return { el: to.hash };
  return { top: 0, behavior: "instant" };
};
