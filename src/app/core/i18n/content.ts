import { FILM_TIMING, INSTAGRAM_POSTS, REELS, WELCOME_ICONS } from '../data/home.data';
import {
  PACKAGE_METER_FILLS,
  PACKAGE_PRICES,
  Package,
  VEHICLE_SHAPES,
  VehicleCategory,
} from '../data/pricing.data';
import { SERVICES } from '../data/services.data';
import { Service } from '../models/service.model';
import { SITE_EN, SiteText } from './en/site';
import { SITE_FR } from './fr/site';
import { Lang, localePath } from './lang';

/**
 * Everything a page needs in one language: the words from core/i18n/<lang>
 * joined to the shared prices, pictures and timings from core/data.
 */
export interface Content {
  readonly lang: Lang;
  readonly text: SiteText;
  readonly services: readonly Service[];
  readonly categories: readonly VehicleCategory[];
  readonly packages: readonly Package[];
  readonly film: readonly (SiteText['film']['chapters'][number] & { from: number })[];
  readonly features: readonly (SiteText['welcome']['features'][number] & {
    icon: readonly string[];
  })[];
  readonly reels: readonly { car: string; slug: string; work: string }[];
  readonly posts: readonly { url: string; image: string; caption: string }[];
  /** Options in the contact form's "Interested in" list. */
  readonly formOptions: readonly string[];
  /** Site paths in this language. */
  readonly paths: { readonly home: string; readonly contact: string };
}

function build(lang: Lang, text: SiteText): Content {
  const services = SERVICES[lang];
  const packages: Package[] = text.pricing.packages.map((p, i) => ({
    name: p.name,
    subtitle: p.subtitle,
    includesLower: p.includesLower,
    items: p.items,
    prices: PACKAGE_PRICES[i],
    meters: text.pricing.meterLabels.map((label, k) => ({
      label,
      value: p.meterValues[k],
      fill: PACKAGE_METER_FILLS[i][k],
    })),
  }));
  return {
    lang,
    text,
    services,
    packages,
    categories: text.pricing.categories.map((c, i) => ({ ...c, ...VEHICLE_SHAPES[i] })),
    film: text.film.chapters.map((c, i) => ({ ...c, from: FILM_TIMING[i] })),
    features: text.welcome.features.map((f, i) => ({ ...f, icon: WELCOME_ICONS[i] })),
    reels: REELS.map((r, i) => ({ ...r, work: text.work.reels[i] })),
    posts: INSTAGRAM_POSTS.map((p, i) => ({ ...p, caption: text.work.posts[i] })),
    formOptions: [
      text.contactSection.notSure,
      ...packages.map((p) => p.name),
      ...services.map((s) => s.name),
    ],
    paths: { home: localePath(lang, '/'), contact: localePath(lang, '/contact') },
  };
}

export const CONTENT: Record<Lang, Content> = {
  en: build('en', SITE_EN),
  fr: build('fr', SITE_FR),
};
