import type { APIRoute } from "astro";

export const GET: APIRoute = () => {
  const base = import.meta.env.BASE_URL;

  const manifest = {
    name: "سمانه الله‌ورنلو | وکیل پایه یک دادگستری",
    short_name: "الله‌ورنلو",
    description:
      "سمانه الله‌ورنلو، وکیل پایه یک دادگستری و کارشناسی ارشد حقوق خصوصی. مشاوره تخصصی در دعاوی حقوقی، کیفری و خانواده.",
    lang: "fa-IR",
    dir: "rtl",
    start_url: base,
    scope: base,
    display: "standalone",
    background_color: "#fbf9f4",
    theme_color: "#001432",
    icons: [
      {
        src: `${base}android-chrome-192x192.png`,
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: `${base}android-chrome-512x512.png`,
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: `${base}apple-touch-icon.png`,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: { "Content-Type": "application/manifest+json; charset=utf-8" },
  });
};
