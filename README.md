# Mohamad Nazrin Napiah — Portfolio

Bilingual (English & Bahasa Malaysia) static portfolio for selling **AI Integration**, **IoT Integration**, and **Web Apps & Websites** services, built with React + Vite and pre-rendered for SEO and GEO (Local Search + AI Answer Engines).

- **Live (EN):** https://naz23.github.io/portfolio/
- **Live (BM):** https://naz23.github.io/portfolio/ms/

## Scripts

```bash
npm install
npm run dev          # Local development server
npm run check:i18n   # Verify EN/BM content parity & meta lengths
npm run lint         # ESLint check
npm run build        # Client bundle + SSR pre-render (/ & /ms/) + sitemap.xml
npm run check:seo    # Verify pre-rendered HTML, JSON-LD, geo tags, sitemap, llms.txt
npm run preview      # Preview production dist/ locally
```

## Updating Content

All visible copy and Schema.org structured data draw from two mirrored dictionaries:

- [src/content/en.js](src/content/en.js)
- [src/content/ms.js](src/content/ms.js)

Site-wide URLs, location metadata, and optional Google Search Console verification live in [src/lib/site.js](src/lib/site.js).

## Root `robots.txt` & `llms.txt`

Because this site lives at a `/portfolio/` subpath on GitHub Pages, place a copy of `public/robots.txt` and `public/llms.txt` in the root `naz23/naz23.github.io` repository so crawlers find them at `https://naz23.github.io/robots.txt` and `https://naz23.github.io/llms.txt`.
