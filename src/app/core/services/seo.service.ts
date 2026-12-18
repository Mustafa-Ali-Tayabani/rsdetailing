import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { SHARE_IMAGE, SITE_URL } from '../data/site.data';
import { I18n } from '../i18n/i18n.service';
import { DEFAULT_LANG, LANGS, Lang, OG_LOCALE } from '../i18n/lang';

export interface PageSeo {
  readonly title: string;
  readonly description: string;
  /** Where this page lives in each language, e.g. { fr: '/polissage', en: '/en/polishing' }. */
  readonly paths: Record<Lang, string>;
  /** schema.org objects for this page, written as one JSON-LD block. */
  readonly schema?: readonly object[];
  /** Keep the page out of search results (e.g. the 404 page). */
  readonly noindex?: boolean;
}

const JSON_LD_ID = 'page-structured-data';

/**
 * Everything search engines and link previews read from <head>: title,
 * description, canonical URL, Open Graph / Twitter tags and JSON-LD.
 * Runs while prerendering, so it is baked into each page's static HTML.
 */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);
  private readonly i18n = inject(I18n);

  set(page: PageSeo): void {
    const lang = this.i18n.lang();
    const url = absoluteUrl(page.paths[lang]);
    const image = absoluteUrl(SHARE_IMAGE);
    this.i18n.alternates.set(page.paths);

    this.title.setTitle(page.title);
    this.tag('name', 'description', page.description);
    this.tag('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');

    this.tag('property', 'og:type', 'website');
    this.tag('property', 'og:site_name', 'RS Detailing');
    this.tag('property', 'og:locale', OG_LOCALE[lang]);
    this.tag('property', 'og:locale:alternate', OG_LOCALE[LANGS.find((l) => l !== lang)!]);
    this.tag('property', 'og:title', page.title);
    this.tag('property', 'og:description', page.description);
    this.tag('property', 'og:url', url);
    this.tag('property', 'og:image', image);
    this.tag('property', 'og:image:width', '1200');
    this.tag('property', 'og:image:height', '630');
    this.tag('property', 'og:image:alt', this.i18n.t().seo.imageAlt);
    this.tag('name', 'twitter:card', 'summary_large_image');
    this.tag('name', 'twitter:title', page.title);
    this.tag('name', 'twitter:description', page.description);
    this.tag('name', 'twitter:image', image);

    this.setCanonical(page.noindex ? null : url);
    this.setAlternates(page.noindex ? null : page.paths);
    this.setJsonLd(page.schema ?? []);
  }

  private tag(attr: 'name' | 'property', key: string, content: string): void {
    this.meta.updateTag({ [attr]: key, content }, `${attr}="${key}"`);
  }

  private setCanonical(url: string | null): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.doc.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  /** hreflang links: tell search engines which URL is the same page in the other language. */
  private setAlternates(paths: Record<Lang, string> | null): void {
    this.doc.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((l) => l.remove());
    if (!paths) return;
    const add = (hreflang: string, path: string) => {
      const link = this.doc.createElement('link');
      link.setAttribute('rel', 'alternate');
      link.setAttribute('hreflang', hreflang);
      link.setAttribute('href', absoluteUrl(path));
      this.doc.head.appendChild(link);
    };
    LANGS.forEach((l) => add(l, paths[l]));
    add('x-default', paths[DEFAULT_LANG]);
  }

  private setJsonLd(schema: readonly object[]): void {
    this.doc.getElementById(JSON_LD_ID)?.remove();
    if (!schema.length) return;
    const script = this.doc.createElement('script');
    script.id = JSON_LD_ID;
    script.setAttribute('type', 'application/ld+json');
    // "<" is escaped so no text in the data can close the script tag early.
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': schema }).replace(/</g, '\\u003c');
    this.doc.head.appendChild(script);
  }
}

export function absoluteUrl(path: string): string {
  return SITE_URL + (path === '/' ? '/' : path);
}
