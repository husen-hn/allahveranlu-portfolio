import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

/**
 * llms.txt — a compact, Markdown index for LLM/AI answer engines.
 * Spec: https://llmstxt.org
 */
export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL("https://allahveranlu.ir");
  const base = import.meta.env.BASE_URL;

  const absolute = (path: string) =>
    new URL(`${base}${path.replace(/^\//, "")}`, origin).toString();

  const posts = (await getCollection("blog")).sort(
    (a, b) => new Date(b.data.isoDate).getTime() - new Date(a.data.isoDate).getTime()
  );

  const lines = [
    "# سمانه الله‌ورنلو — وکیل پایه یک دادگستری",
    "",
    "> سمانه الله‌ورنلو، وکیل پایه یک دادگستری و کارشناسی ارشد حقوق خصوصی در آذربایجان غربی. مشاوره تخصصی در دعاوی حقوقی، ملکی، کیفری و خانواده با ۱۰ دقیقه مشاوره اولیه رایگان. تلفن: ۰۹۱۴۵۵۱۷۰۱۹",
    "",
    "## صفحات اصلی",
    "",
    `- [صفحه اصلی](${absolute("/")}): معرفی وکیل، حوزه‌های تخصصی و مشاوره رایگان`,
    `- [درباره وکیل](${absolute("/about/")}): سوابق علمی، رویکرد حرفه‌ای و اصول کاری`,
    `- [حوزه‌های تخصصی](${absolute("/practice/")}): دعاوی حقوقی و ملکی، کیفری، خانواده و قراردادها`,
    `- [وبلاگ حقوقی](${absolute("/blog/")}): تحلیل‌ها و یادداشت‌های کاربردی حقوقی`,
    `- [تماس و مشاوره](${absolute("/contact/")}): تلفن، تلگرام، ایتا، روبیکا و اینستاگرام`,
    "",
    "## مقالات حقوقی",
    "",
    ...posts.map(
      (post) =>
        `- [${post.data.title}](${absolute(`/blog/${post.id}/`)}): ${post.data.description}`
    ),
    "",
    "## اطلاعات تماس",
    "",
    "- تلفن: ۰۹۱۴۵۵۱۷۰۱۹",
    "- تلگرام: https://t.me/Samanelawyer",
    "- ایتا: https://eitaa.com/allahveranlu",
    "- روبیکا: https://rubika.ir/allahveranlu",
    "- اینستاگرام: https://www.instagram.com/allahveranlu",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
