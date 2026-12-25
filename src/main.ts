import { ViteSSG } from "vite-ssg";
import App from "@/App.vue";
import { routes, scrollBehavior } from "@/routes";
import "@/assets/main.css";

export const createApp = ViteSSG(App, { routes, scrollBehavior }, undefined, { hydration: true });
