import { ServiceSummary } from '../models/service.model';
import { SERVICE_DETAILS } from './service-details.data';

/** Services in display order. The slug is the page URL: /polishing, /ceramic, … */
export const SERVICES: readonly ServiceSummary[] = [
  {
    slug: 'polishing',
    name: 'Polishing',
    menuBlurb: 'Vehicle is micro-scratched, altering appearance in the sun.',
    cardBlurb: 'Vehicle is micro-scratched, altering appearance in the sun.',
    image: '/ig/ig8.webp',
    marquee: 'Polishing',
  },
  {
    slug: 'ceramic',
    name: 'Ceramic',
    menuBlurb: 'Find our different ceramic protections here.',
    cardBlurb: 'Find our different ceramic protections here.',
    image: '/ig/ig4.webp',
    marquee: 'Ceramic',
  },
  {
    slug: 'detailing',
    name: 'Detailing',
    menuBlurb: 'Interior and exterior washing services.',
    cardBlurb: 'Find our interior and exterior washing services here.',
    image: '/ig/ig5.webp',
    marquee: 'Detailing',
  },
  {
    slug: 'lustrage',
    name: 'Lustrage',
    menuBlurb: 'You want to restore shine to your vehicle.',
    cardBlurb: 'You want to restore shine to your vehicle.',
    image: '/ig/ig9.webp',
    marquee: 'Lustrage',
  },
  {
    slug: 'upholstery',
    name: 'Upholstery and saddlery',
    menuBlurb: 'Is your interior degraded or damaged?',
    cardBlurb: 'Is the appearance of your interior degraded or damaged?',
    image: '/ig/ig0.webp',
    marquee: 'Upholstery',
  },
  {
    slug: 'motorcycle',
    name: 'Motorcycle detailing',
    menuBlurb: 'Price between 80.- / 150.-',
    cardBlurb: 'Price between 80.- / 150.-',
    image: '/ig/ig7.webp',
    marquee: 'Motorcycle',
  },
  {
    slug: 'body',
    name: 'Body',
    menuBlurb: 'Sheet metal and painting services.',
    cardBlurb: 'Find our sheet metal/painting services here.',
    image: '/ig/ig1.webp',
    marquee: 'Body',
  },
];

export function findServiceDetail(slug: string) {
  return SERVICE_DETAILS.find((s) => s.slug === slug);
}

/** The service after this one, wrapping round, for the "Next service" link. */
export function nextService(slug: string): ServiceSummary {
  const i = SERVICES.findIndex((s) => s.slug === slug);
  return SERVICES[(i + 1) % SERVICES.length];
}
