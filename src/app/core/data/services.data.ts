import { Lang, localePath } from '../i18n/lang';
import { SERVICES_EN } from '../i18n/en/services';
import { SERVICES_FR } from '../i18n/fr/services';
import { Service, ServiceAssets, ServiceId, ServiceText } from '../models/service.model';

/** Pictures and prices of each service. The words are in core/i18n/<lang>/services.ts. */
const SERVICE_ASSETS: Record<ServiceId, ServiceAssets> = {
  polishing: {
    image: '/ig/ig8.webp',
    heroMedia: { kind: 'video', poster: '/img/polish.webp', src: '/media/polish.mp4' },
    benefitsMedia: { kind: 'image', src: '/ig/ig8.webp' },
  },
  ceramic: {
    image: '/ig/ig4.webp',
    heroMedia: { kind: 'video', poster: '/img/ceramic.webp', src: '/media/ceramic.mp4' },
    benefitsMedia: { kind: 'image', src: '/ig/ig4.webp' },
  },
  detailing: {
    image: '/ig/ig5.webp',
    heroMedia: { kind: 'video', poster: '/img/wash.webp', src: '/media/wash.mp4' },
    benefitsMedia: { kind: 'image', src: '/ig/ig6.webp' },
  },
  lustrage: {
    image: '/ig/ig9.webp',
    heroMedia: { kind: 'image', src: '/ig/ig9.webp' },
    benefitsMedia: { kind: 'image', src: '/ig/ig11.webp' },
  },
  upholstery: {
    image: '/ig/ig0.webp',
    heroMedia: { kind: 'image', src: '/ig/ig0.webp' },
    benefitsMedia: {
      kind: 'video',
      poster: '/v/porsche-classic.webp',
      src: '/v/porsche-classic.mp4',
    },
  },
  motorcycle: {
    image: '/ig/ig7.webp',
    heroMedia: { kind: 'image', src: '/ig/ig7.webp' },
    benefitsMedia: { kind: 'image', src: '/ig/moto0.webp' },
    priceRange: [80, 150],
  },
  body: {
    image: '/ig/ig1.webp',
    heroMedia: { kind: 'image', src: '/ig/ig1.webp' },
    benefitsMedia: { kind: 'image', src: '/ig/ig2.webp' },
  },
};

const withAssets = (lang: Lang, list: readonly ServiceText[]): readonly Service[] =>
  list.map((text) => ({
    ...text,
    ...SERVICE_ASSETS[text.id],
    path: localePath(lang, '/' + text.slug),
  }));

/** Services in display order, per language. */
export const SERVICES: Record<Lang, readonly Service[]> = {
  en: withAssets('en', SERVICES_EN),
  fr: withAssets('fr', SERVICES_FR),
};

export function findService(lang: Lang, slug: string): Service | undefined {
  return SERVICES[lang].find((s) => s.slug === slug);
}

/** The same service in another language, for the language switch. */
export function serviceById(lang: Lang, id: ServiceId): Service {
  return SERVICES[lang].find((s) => s.id === id)!;
}

/** The service after this one, wrapping round, for the "Next service" link. */
export function nextService(lang: Lang, id: ServiceId): Service {
  const list = SERVICES[lang];
  return list[(list.findIndex((s) => s.id === id) + 1) % list.length];
}
