import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { seoPages } from "./scripts/seo-pages.mjs";

export default defineConfig({
  plugins: [tailwindcss(), seoPages()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(process.cwd(), "index.html"),
        docs: resolve(process.cwd(), "docs/index.html"),
        notFound: resolve(process.cwd(), "404.html"),
        // Template for markdown pages; seoPages renders it per page and drops it from the output.
        page: resolve(process.cwd(), "page.html"),
      },
    },
  },
});
