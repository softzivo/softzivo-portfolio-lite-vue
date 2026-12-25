import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import "vite-ssg";
import { allPaths, writeFiles } from "./build/files";
import { markdownPosts } from "./build/posts";

export default defineConfig({
  plugins: [vue(), tailwindcss(), markdownPosts()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  // `npm run build` writes plain files to `dist/`, so any web host can serve them.
  ssgOptions: {
    // Every page becomes a folder with an index.html, which simple hosts expect.
    dirStyle: "nested",
    includedRoutes: () => [...allPaths(), "/404"],
    onFinished: writeFiles,
  },
});
