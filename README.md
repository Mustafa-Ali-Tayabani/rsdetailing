# RS Detailing website

Website for RS Detailing, a car detailing workshop in Carouge, Geneva. Built with Angular 21. Every page is prerendered to static HTML at build time and deployed on Vercel.

## Commands

```bash
npm install
npm start          # dev server at http://localhost:4200
npm run build      # production build + prerender → dist/rsdetailing/browser
npm run preview    # serve that build at http://localhost:8080
```

Requires Node 20.19+, 22.12+ or 24+.

## Where things live

```
src/
  index.html                 Fonts; inline script applies the saved theme and skips the intro for returning visitors
  styles.css                 Imports the global stylesheets in src/styles/, in cascade order
  app/
    app.ts                   Shell: intro, cursor, header, routed page, footer
    app.routes.ts            /, /contact, /:slug (one per service), 404
    app.routes.server.ts     Which routes are prerendered
    core/
      data/                  ALL site content: services, prices, contact details, home page copy, partners
      models/                Types for that content
      services/              loader (intro), motion (GSAP + Lenis), theme, SEO, booking prefill
    layout/                  Header + menus, footer, logo, intro loader, cursor, theme toggle
    shared/                  Contact section + form, location map, autoplay video, media, count-up
    pages/
      home/                  One component per section: film hero, welcome, services, pricing, …
      service/               The page for every service, driven by core/data/service-details.data.ts
      contact/, not-found/
public/                      Images (img/, ig/), videos (media/, v/), partner logos (img/partners/)
vercel.json                  Build settings, redirects from the old .html URLs, cache headers
```

## Common edits

- **Text, prices, phone, hours:** `src/app/core/data/`. Nothing is hard-coded in templates.
- **A new service:** add it to `SERVICES` in `services.data.ts` and its page content to `service-details.data.ts`. The route, menus, footer and prerendering pick it up.
- **A partner logo:** drop the file in `public/img/partners/` and add it to `PARTNERS` in `home.data.ts`.

## SEO

- **Per page:** each page sets its title, description, canonical URL, Open Graph/Twitter tags and JSON-LD through `SeoService`. All of it is baked into the prerendered HTML.
- **Structured data** (`core/seo/structured-data.ts`): the workshop as a local `AutoRepair` business with address, coordinates, opening hours and prices; a `Service` and breadcrumbs per service page; an `FAQPage` for the home page FAQ.
- **Crawler files:** `public/robots.txt` allows all crawlers. `sitemap.xml` is generated after every build from the prerendered pages (`scripts/generate-sitemap.mjs`). `public/llms.txt` summarises the business for AI assistants: **update it when prices or hours change**, along with `FAQS` in `home.data.ts`.
- **Domain:** set once in `SITE_URL` (`site.data.ts`), plus `robots.txt`, `llms.txt` and the sitemap script.

## Notes

- **Animations:** components build their scroll animations with `MotionService.context()` and revert them when destroyed, so nothing leaks between pages.
- **Intro:** the rev-counter intro plays once per browser session. Page changes are client-side and never replay it.
- **Contact form:** there is no backend yet. Submitting it shows the phone number and e-mail instead.
