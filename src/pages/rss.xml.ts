import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { withBase } from "../lib/url";

export async function GET(context: APIContext) {
  const posts = (await getCollection("blog")).sort(
    (a, b) => new Date(b.data.isoDate).getTime() - new Date(a.data.isoDate).getTime()
  );

  return rss({
    title: "وبلاگ حقوقی سمانه الله‌ورنلو",
    description:
      "تحلیل‌های کاربردی قوانین، آرای وحدت رویه و راهکارهای پیشگیری از اختلافات در دعاوی حقوقی، کیفری و خانواده.",
    site: context.site ?? "https://allahveranlu.ir",
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: new Date(post.data.isoDate),
      link: withBase(`/blog/${post.id}/`),
      categories: [post.data.categoryLabel],
    })),
    customData: "<language>fa-IR</language>",
  });
}
