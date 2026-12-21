# RS Detailing website

Website for RS Detailing, a car detailing workshop in Carouge, Geneva. Built with Angular 21, in French (at `/`) and English (at `/en`). Every page is prerendered to static HTML at build time and deployed on Vercel.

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
    app.routes.ts            French pages at /, /contact, /:slug; the same in English under /en; 404
    app.routes.server.ts     Which routes are prerendered
    core/
      i18n/                  ALL wording, one folder per language (fr/, en/), and the I18n service
        <lang>/site.ts         Menus, home page, prices, FAQ, form, SEO titles
        <lang>/services.ts     The service pages, including their URL slug in that language
      data/                  What is the same in both languages: prices, contact details, pictures, icons
      models/                Types for that content
      services/              loader (intro), motion (GSAP + Lenis), theme, SEO, booking prefill
    layout/                  Header + menus, footer, language links, logo, intro loader, cursor, theme toggle
    shared/                  Contact section + form, location map, autoplay video, media, count-up
    pages/
      home/                  One component per section: film hero, welcome, services, pricing, …
      service/               The page for every service, driven by core/i18n/<lang>/services.ts
      contact/, not-found/
public/                      Images (img/, ig/), videos (media/, v/), partner logos (img/partners/)
vercel.json                  Build settings, redirects from the old WordPress and .html URLs, cache headers
```

## Common edits

- **Text:** `src/app/core/i18n/fr/` and `src/app/core/i18n/en/`. Nothing is hard-coded in templates. Both languages have the same shape, so the build fails if a text exists in one and not the other.
- **Prices, phone, hours:** prices in `core/data/pricing.data.ts`, contact details in `core/data/site.data.ts`. The hours are also written out in words in each language's `site.ts`.
- **A new service:** add its pictures to `SERVICE_ASSETS` in `core/data/services.data.ts` and its page to `services.ts` in both language folders, at the same position. The routes, menus, footer and prerendering pick it up.
- **A partner logo:** drop the file in `public/img/partners/` and add it to `PARTNERS` in `home.data.ts`.

## SEO

- **Per page:** each page sets its title, description, canonical URL, Open Graph/Twitter tags and JSON-LD through `SeoService`. All of it is baked into the prerendered HTML.
- **Two languages:** every page links to its other-language version with `hreflang` tags (French is the default), and the sitemap lists both. The language switch in the header goes to the same page in the other language.
- **Structured data** (`core/seo/structured-data.ts`): the workshop as a local `AutoRepair` business with address, coordinates, opening hours and prices; a `Service` and breadcrumbs per service page; an `FAQPage` for the home page FAQ.
- **Crawler files:** `public/robots.txt` allows all crawlers. `sitemap.xml` is generated after every build from the prerendered pages (`scripts/generate-sitemap.mjs`). `public/llms.txt` summarises the business for AI assistants: **update it when prices or hours change**, along with the FAQ in each language's `site.ts`.
- **Domain:** set once in `SITE_URL` (`site.data.ts`), plus `robots.txt`, `llms.txt` and the sitemap script.

## Hosting on Infomaniak

The build output `dist/rsdetailing/browser/` is a static site plus one PHP file. Upload its whole
contents (including the hidden `.htaccess`) to the site's root folder on Infomaniak web hosting.

- `.htaccess` (from `public/`) gives Apache the same routing as `vercel.json`: clean URLs, no trailing
  slashes, HTTPS, the bare domain, the old WordPress redirects and the app's 404 page.
- `api/contact.php` (from `public/api/`) sends the booking form over SMTP through the
  info@rsdetailing.ch mailbox (`mail.infomaniak.com`, port 465). The form posts to `/api/contact`.

**Mailbox password.** It is never in this repository. On the server, create `rsdetailing-mail.php`
one folder *above* the site's root (so it can't be downloaded):

```php
<?php return ['pass' => 'the info@rsdetailing.ch mailbox password'];
```

Optional keys: `user`, `host`, `port`, `to`. Without this file the form still works: it opens the
visitor's e-mail app instead.

On Vercel the same `/api/contact` is served by `api/contact.mjs`, which reads the `SMTP_PASS`
environment variable instead.

## Notes

- **Animations:** components build their scroll animations with `MotionService.context()` and revert them when destroyed, so nothing leaks between pages.
- **Intro:** the rev-counter intro plays once per browser session. Page changes are client-side and never replay it.
- **Contact form:** there is no backend yet. Submitting it shows the phone number and e-mail instead.
