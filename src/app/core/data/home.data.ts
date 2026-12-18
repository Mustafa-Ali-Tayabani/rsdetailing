/**
 * The parts of the home page that are the same in every language: timings,
 * icons, links and pictures. The words that go with them are in
 * core/i18n/<lang>/site.ts, in the same order.
 */

/** Scroll progress (0–1) through the film at which each chapter starts. */
export const FILM_TIMING: readonly number[] = [0, 0.17, 0.42, 0.647, 0.818];

/** Icons for the four welcome features, drawn in a 30×30 viewBox. */
export const WELCOME_ICONS: readonly (readonly string[])[] = [
  ['M6 20c4-8 14-8 18 0M10 24h10', 'M18 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0'],
  [
    'M20 15a5 5 0 1 1-10 0a5 5 0 1 1 10 0',
    'M15 3v4M15 23v4M3 15h4M23 15h4M6.5 6.5l3 3M20.5 20.5l3 3M23.5 6.5l-3 3M9.5 20.5l-3 3',
  ],
  ['M15 4c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15z'],
  ['M15 4l10 4v7c0 6-4 10-10 12C9 25 5 21 5 15V8z'],
];

export interface Partner {
  readonly name: string;
  readonly logo: string;
  /** Single-colour artwork that needs recolouring to show on a dark tile. */
  readonly mono?: boolean;
}

/** Partner logos, taken from rsdetailing.ch. */
export const PARTNERS: readonly Partner[] = [
  { name: 'Ceratech Pro', logo: '/img/partners/ceratech-pro.webp' },
  { name: 'Skinworks', logo: '/img/partners/skinworks.webp' },
  { name: 'Motors & Co', logo: '/img/partners/motors-co.svg', mono: true },
  { name: 'Mercedes-Benz', logo: '/img/partners/mercedes-benz.webp' },
  { name: 'Ferrari', logo: '/img/partners/ferrari.webp' },
];

/** Workshop videos in /v/<slug>.mp4 with a /v/<slug>.webp poster. */
export const REELS: readonly { readonly car: string; readonly slug: string }[] = [
  { car: 'Ferrari', slug: 'ferrari-black' },
  { car: 'Dodge Super Bee', slug: 'superbee' },
  { car: 'Porsche 911 Carrera', slug: 'porsche-997' },
  { car: 'Ferrari', slug: 'ferrari-red' },
  { car: 'Classic Porsche 911', slug: 'porsche-classic' },
];

export const INSTAGRAM_POSTS: readonly { readonly url: string; readonly image: string }[] = [
  { url: 'https://www.instagram.com/reel/C_aW-RqIROn/', image: '/ig/ig0.webp' },
  { url: 'https://www.instagram.com/reel/C7WFLmXMZLY/', image: '/ig/ig1.webp' },
  { url: 'https://www.instagram.com/reel/C6g41vvILZU/', image: '/ig/ig2.webp' },
  { url: 'https://www.instagram.com/reel/C6ZSGTvIVbb/', image: '/ig/ig3.webp' },
  { url: 'https://www.instagram.com/reel/C6LcfOUoMDc/', image: '/ig/ig4.webp' },
  { url: 'https://www.instagram.com/reel/C6B1Weuop8C/', image: '/ig/ig5.webp' },
  { url: 'https://www.instagram.com/reel/C58ZdAdo6i5/', image: '/ig/ig6.webp' },
  { url: 'https://www.instagram.com/reel/C5wNO5xIytB/', image: '/ig/ig7.webp' },
  { url: 'https://www.instagram.com/reel/C5oD6DcofD1/', image: '/ig/ig8.webp' },
  { url: 'https://www.instagram.com/reel/C5gjYN5I6fG/', image: '/ig/ig9.webp' },
  { url: 'https://www.instagram.com/reel/C4QrKC0o--_/', image: '/ig/ig10.webp' },
  { url: 'https://www.instagram.com/reel/C4Gon7_oRI_/', image: '/ig/ig11.webp' },
];
