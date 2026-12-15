import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { SHARE_IMAGE, SITE_URL } from '../data/site.data';

export interface PageSeo {
  readonly title: string;
  readonly description: string;
  /** Path of the page, e.g. "/polishing". Used for the canonical URL. */
  readonly path: string;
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

  set(page: PageSeo): void {
    const url = absoluteUrl(page.path);
    const image = absoluteUrl(SHARE_IMAGE);

    this.title.setTitle(page.title);
    this.tag('name', 'description', page.description);
    this.tag('name', 'robots', page.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');

    this.tag('property', 'og:type', 'website');
    this.tag('property', 'og:site_name', 'RS Detailing');
    this.tag('property', 'og:locale', 'en_CH');
    this.tag('property', 'og:title', page.title);
    this.tag('property', 'og:description', page.description);
    this.tag('property', 'og:url', url);
    this.tag('property', 'og:image', image);
    this.tag('property', 'og:image:width', '1200');
    this.tag('property', 'og:image:height', '630');
    this.tag('property', 'og:image:alt', 'RS Detailing: car detailing in Geneva');
    this.tag('name', 'twitter:card', 'summary_large_image');
    this.tag('name', 'twitter:title', page.title);
    this.tag('name', 'twitter:description', page.description);
    this.tag('name', 'twitter:image', image);

    this.setCanonical(page.noindex ? null : url);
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
