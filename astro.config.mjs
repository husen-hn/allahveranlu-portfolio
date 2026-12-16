import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

const BLOG_DIR = path.join(process.cwd(), "src/content/blog");

/** Read `isoDate` from each blog post so the sitemap can expose accurate lastmod values. */
function readBlogDates() {
  const dates = new Map();
  if (!fs.existsSync(BLOG_DIR)) return dates;

  for (const file of fs.readdirSync(BLOG_DIR)) {
    if (!file.endsWith(".md")) continue;
    const source = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
    const match = source.match(/^isoDate:\s*["']?([^"'\n]+)["']?/m);
    if (match) dates.set(file.replace(/\.md$/, ""), match[1].trim());
  }

  return dates;
}

const blogDates = readBlogDates();

export default defineConfig({
  site: "https://allahveranlu.ir",
  trailingSlash: "always",

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap({
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const slug = pathname.match(/^\/blog\/([^/]+)\/$/)?.[1];
        const isoDate = slug ? blogDates.get(slug) : undefined;

        let priority = 0.6;
        let changefreq = "monthly";

        if (pathname === "/") {
          priority = 1;
          changefreq = "weekly";
        } else if (pathname === "/practice/") {
          priority = 0.9;
        } else if (pathname === "/blog/") {
          priority = 0.8;
          changefreq = "weekly";
        } else if (pathname === "/about/" || pathname === "/contact/") {
          priority = 0.8;
        } else if (slug) {
          priority = 0.7;
        }

        return {
          ...item,
          ...(isoDate ? { lastmod: new Date(isoDate) } : {}),
          changefreq,
          priority,
        };
      },
    }),
  ],
});
