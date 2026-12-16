# سمانه الله‌ورنلو — وب‌سایت وکالت

وب‌سایت شخصی و حقوقی سمانه الله‌ورنلو، ساخته‌شده با [Astro](https://astro.build) و Tailwind CSS.

## دستورات

| دستور               | کاربرد                                |
| :------------------ | :------------------------------------ |
| `npm install`       | نصب وابستگی‌ها                        |
| `npm run dev`       | اجرای سرور توسعه در `localhost:4321`  |
| `npm run build`     | ساخت نسخه تولید در `./dist/`          |
| `npm run preview`   | پیش‌نمایش نسخه ساخته‌شده              |
| `npm run astro ...` | اجرای دستورات Astro مانند `astro add` |

## استقرار (GitHub Pages)

استقرار به‌صورت خودکار با GitHub Actions انجام می‌شود. فایل workflow در
`.github/workflows/deploy.yml` قرار دارد و با هر push به شاخه `master`
(یا اجرای دستی از تب Actions) سایت ساخته و روی GitHub Pages منتشر می‌شود.

- دامنه: <https://allahveranlu.ir>
- در **Settings → Pages** گزینه **Source** روی **GitHub Actions** تنظیم شده است.
- فایل `public/CNAME` دامنه اختصاصی را در خروجی build نگه می‌دارد.

## سئو و ایندکس‌گذاری

| مورد                | آدرس                                          |
| :------------------ | :-------------------------------------------- |
| Sitemap index       | <https://allahveranlu.ir/sitemap-index.xml>   |
| Sitemap             | <https://allahveranlu.ir/sitemap-0.xml>       |
| robots.txt          | <https://allahveranlu.ir/robots.txt>          |
| llms.txt (AI crawlers) | <https://allahveranlu.ir/llms.txt>         |
| RSS feed            | <https://allahveranlu.ir/rss.xml>             |

- **Sitemap** با `@astrojs/sitemap` ساخته می‌شود و برای هر صفحه `lastmod`،
  `changefreq` و `priority` دارد. تاریخ مقالات از فیلد `isoDate` خوانده می‌شود.
- **robots.txt** به‌صورت داینامیک از `src/pages/robots.txt.ts` ساخته می‌شود و
  علاوه بر خزنده‌های گوگل و بینگ، خزنده‌های هوش مصنوعی (GPTBot، ClaudeBot،
  PerplexityBot، Google-Extended، CCBot و…) را صریحاً مجاز می‌کند.
- **llms.txt** از `src/pages/llms.txt.ts` ساخته می‌شود و فهرست صفحات و مقالات
  را به شکل Markdown برای موتورهای پاسخ‌دهی AI ارائه می‌دهد.
- **Structured data**: اسکیمای `Attorney` و `WebSite` در همه صفحات، و
  `Article` و `BreadcrumbList` در مقالات.
- **Meta tags**: canonical، Open Graph، Twitter Card، `max-image-preview:large`،
  `author`، `geo.region` و تصویر پیش‌فرض ۱۲۰۰×۶۳۰ (`public/og-default.jpg`).

### Google Search Console

برای تأیید مالکیت با متا تگ:

1. در Google Search Console یک property از نوع **URL prefix** برای
   `https://allahveranlu.ir/` بسازید و روش **HTML tag** را انتخاب کنید.
2. در GitHub به **Settings → Secrets and variables → Actions** بروید و secret
   جدیدی با نام `GOOGLE_SITE_VERIFICATION` بسازید؛ مقدار آن فقط کد داخل
   `content="..."` در تگ گوگل است.
3. یک بار workflow را اجرا کنید (push یا Actions → Run workflow). متا تگ
   `<meta name="google-site-verification">` به‌صورت خودکار در `<head>` قرار می‌گیرد.
4. در Search Console تأیید کنید و سپس `sitemap-index.xml` را ثبت کنید.

برای Bing Webmaster Tools هم می‌توانید secret اختیاری `BING_SITE_VERIFICATION`
را تنظیم کنید؛ متا تگ `msvalidate.01` اضافه می‌شود.

## ساختار

```
/
├── .github/workflows/deploy.yml   # استقرار GitHub Actions
├── astro.config.mjs               # سئو، sitemap، base path
├── src/
│   ├── components/
│   ├── content/blog/
│   ├── layouts/                   # متا تگ‌ها و structured data
│   ├── lib/url.ts                 # کمک‌کننده مسیر پایه سایت
│   └── pages/                     # صفحات + robots.txt، llms.txt، rss.xml
└── public/
    ├── CNAME                      # دامنه اختصاصی
    ├── images/
    └── og-default.jpg             # تصویر پیش‌فرض اشتراک‌گذاری
```
