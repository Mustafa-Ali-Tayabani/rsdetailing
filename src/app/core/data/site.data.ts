/** The live address of the site. Canonical URLs, the sitemap and structured data use it. */
export const SITE_URL = 'https://rsdetailing.ch';

/** Shared when a page is posted on social media or in chat apps (1200×630). */
export const SHARE_IMAGE = '/img/og-image.jpg';

/** Business details used across the site. Change them here only. */
export const CONTACT = {
  name: 'RS Detailing',
  phone: '+41 78 266 69 66',
  phoneHref: 'tel:+41782666966',
  /** Workshop landline. */
  landline: '+41 22 344 00 94',
  landlineHref: 'tel:+41223440094',
  email: 'info@rsdetailing.ch',
  street: '15-17 Chemin du Faubourg de Cruseilles',
  /** Postcode and town; the canton name is added per language. */
  town: '1227 Carouge',
  postalCode: '1227',
  locality: 'Carouge',
  region: 'GE',
  regionCode: 'CH-GE',
  country: 'CH',
  /** From OpenStreetMap for 15 Chemin du Faubourg-de-Cruseilles. */
  latitude: 46.1802158,
  longitude: 6.1361007,
  founded: '2021',
  mapsUrl: 'https://maps.google.com/?q=15-17+Chemin+du+Faubourg+de+Cruseilles,+1227+Carouge',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=15-17+Chemin+du+Faubourg+de+Cruseilles,+1227+Carouge',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=15-17%20Chemin%20du%20Faubourg%20de%20Cruseilles%2C%201227%20Carouge&z=16&output=embed',
  /** Opening hours in the workshop's time zone, used for the live open/closed badge. */
  timeZone: 'Europe/Zurich',
  openDays: [1, 2, 3, 4, 5] as readonly number[],
  opensAt: 9,
  closesAt: 17,
} as const;

export const SOCIAL = {
  instagram: 'https://www.instagram.com/rsdetailinggva/',
  instagramHandle: '@RSDETAILINGGVA',
  tiktok: 'https://www.tiktok.com/@rs.detailing.gva',
  tiktokHandle: '@rs.detailing.gva',
} as const;
