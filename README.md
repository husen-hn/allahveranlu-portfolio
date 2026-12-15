# سمانه الله‌ورنلو — وب‌سایت وکالت

وب‌سایت شخصی و حقوقی سمانه الله‌ورنلو، ساخته‌شده با [Astro](https://astro.build) و Tailwind CSS.

## دستورات

| دستور               | کاربرد                                      |
| :------------------ | :------------------------------------------ |
| `npm install`       | نصب وابستگی‌ها                              |
| `npm run dev`       | اجرای سرور توسعه در `localhost:4321`        |
| `npm run build`     | ساخت نسخه تولید در `./dist/`                |
| `npm run preview`   | پیش‌نمایش نسخه ساخته‌شده                    |
| `npm run astro ...` | اجرای دستورات Astro مانند `astro add`       |

## استقرار (GitHub Pages)

استقرار به‌صورت خودکار با GitHub Actions انجام می‌شود. فایل workflow در
`.github/workflows/deploy.yml` قرار دارد و با هر push به شاخه `master`
(یا اجرای دستی از تب Actions) سایت ساخته و روی GitHub Pages منتشر می‌شود.

### تنظیمات یک‌باره

1. در GitHub به **Settings → Pages** بروید و **Source** را روی
   **GitHub Actions** قرار دهید.
2. سایت در آدرس زیر منتشر می‌شود:
   `https://husen-hn.github.io/allahveranlu-portfolio/`

بعد از push کردن، لینک صفحه انتشار در تب Actions قابل مشاهده است.

## ساختار

```
/
├── .github/workflows/deploy.yml   # استقرار گیت‌هاکتس
├── astro.config.mjs
├── src/
│   ├── components/
│   ├── content/blog/
│   ├── layouts/
│   ├── lib/url.ts                 # کمک‌کننده مسیر پایه سایت
│   └── pages/
└── public/
    └── images/
```

> سایت زیر مسیر پایه `/allahveranlu-portfolio` ساخته می‌شود؛
> در کدها از `withBase('/...')` برای مسیرها و تصاویر استفاده شده است.
