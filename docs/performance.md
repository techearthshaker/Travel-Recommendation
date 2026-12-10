# Performance and Core Web Vitals

The target from the roadmap (week 6) is a **mobile Largest Contentful Paint (LCP) under 2.5 s**,
with no layout shift. Google uses these Core Web Vitals as a ranking signal.

## Results (2026-12-10)

Lighthouse 13.8, mobile profile (simulated slow 4G and a 4× slower CPU), on the deploy build
(`public/`) served with brotli compression, as Vercel serves it.

| Page                         | Performance | Accessibility | Best practices | SEO  | LCP   | CLS | Total blocking time | Page weight |
| ---------------------------- | ----------- | ------------- | -------------- | ---- | ----- | --- | ------------------- | ----------- |
| Home                         | 100         | 100           | 100            | 100  | 0.8 s | 0   | 0 ms                | 76 KiB      |
| Angkor Wat guide             | 100         | 100           | 100            | 69\* | 1.2 s | 0   | 0 ms                | 76 KiB      |
| Bangkok hub                  | 100         | 100           | 100            | 69\* | 1.8 s | 0   | 0 ms                | 331 KiB     |
| Buddhist etiquette checklist | 100         | 100           | 100            | 69\* | 0.8 s | 0   | 0 ms                | 37 KiB      |
| About                        | 100         | 100           | 100            | 100  | 0.8 s | 0   | 0 ms                | 73 KiB      |

\* Drafts carry `noindex` on purpose, which Lighthouse counts against SEO. Published pages don't.

Before this pass the home and about pages had an LCP of 1.4 s, held back by a render-blocking
icon font from a third-party network.

## What keeps the pages fast

- **No third-party requests.** Everything loads from our own domain, which is faster and keeps
  visitors' data with us. `tests/web-vitals.spec.js` fails if a page requests anything from
  another site. Analytics (Plausible) will be the one planned exception: when it is added, allow
  its host in that test.
- **Optimised photos.** AVIF and WebP copies at several widths (`npm run images`), served with
  `<picture>`, `srcset` and `sizes`. The main photo on a guide loads with `fetchpriority="high"`;
  the rest load lazily.
- **Fixed image sizes.** Every image has `width` and `height`, so nothing moves while it loads.
- **Little JavaScript**, all deferred, and no web fonts.

## Measuring

Run from the repository root, with Chrome or Chromium installed:

```bash
npm run build:public
npx http-server public -p 8095 -c-1 --silent
```

Then in another terminal:

```bash
npx lighthouse http://localhost:8095/sites/angkor-wat/ --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo --view
```

`http-server` doesn't compress files the way Vercel does, so page weights will look higher than
in production. Once the site is live, check the field data in Search Console under **Core Web
Vitals**, and in PageSpeed Insights.
