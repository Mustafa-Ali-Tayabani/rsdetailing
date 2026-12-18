import { DOCUMENT, Injectable, computed, inject, signal } from '@angular/core';
import { CONTENT } from './content';
import { DEFAULT_LANG, HTML_LANG, LANGS, Lang } from './lang';

/**
 * The language of the page being shown. The router sets it before a page is
 * created (see app.routes.ts), so constructors can already read the right text.
 */
@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly doc = inject(DOCUMENT);

  readonly lang = signal<Lang>(DEFAULT_LANG);
  /** All words and data for the current language. */
  readonly content = computed(() => CONTENT[this.lang()]);
  /** Shortcut to the words. */
  readonly t = computed(() => this.content().text);

  /** The same page in each language, set by the page itself; used by the language switch. */
  readonly alternates = signal<Record<Lang, string>>({ fr: '/', en: '/en' });
  /** The language that is not shown, and where its version of this page is. */
  readonly other = computed(() => {
    const lang = LANGS.find((l) => l !== this.lang())!;
    return { lang, path: this.alternates()[lang] };
  });

  use(lang: Lang): void {
    this.lang.set(lang);
    this.doc.documentElement.setAttribute('lang', HTML_LANG[lang]);
  }
}
