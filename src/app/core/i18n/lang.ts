/** The site's languages. French is the main one and lives at the root; English is under /en. */
export type Lang = 'fr' | 'en';

export const LANGS: readonly Lang[] = ['fr', 'en'];
export const DEFAULT_LANG: Lang = 'fr';

const PREFIX: Record<Lang, string> = { fr: '', en: '/en' };

/** Value for <html lang> and schema.org `inLanguage`. */
export const HTML_LANG: Record<Lang, string> = { fr: 'fr-CH', en: 'en-CH' };
export const OG_LOCALE: Record<Lang, string> = { fr: 'fr_CH', en: 'en_CH' };

/** A site path in the given language: localePath('en', '/contact') → '/en/contact'. */
export function localePath(lang: Lang, path: string): string {
  const prefix = PREFIX[lang];
  return path === '/' ? prefix || '/' : prefix + path;
}
