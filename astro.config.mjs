import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://husen-hn.github.io",
  base: "/allahveranlu-portfolio",
  trailingSlash: "always",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [sitemap()],
});
