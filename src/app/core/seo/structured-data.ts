/**
 * schema.org structured data (JSON-LD). Search engines use it for rich results
 * and local search; AI answer engines use it to describe the business correctly.
 * Built from the same data files as the pages, so the two never disagree.
 */
import { FAQS } from '../data/home.data';
import { PACKAGES, VEHICLE_CATEGORIES } from '../data/pricing.data';
import { SERVICES } from '../data/services.data';
import { CONTACT, SHARE_IMAGE, SITE_URL, SOCIAL } from '../data/site.data';
import { ServiceDetail } from '../models/service.model';

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const pad = (h: number) => `${String(h).padStart(2, '0')}:00`;

/** The workshop itself. Every other entity points at it by @id. */
export function businessSchema(): object {
  const minPrice = Math.min(...PACKAGES.flatMap((p) => p.prices), 80);
  const maxPrice = Math.max(...PACKAGES.flatMap((p) => p.prices));
  return {
    '@type': ['AutoRepair', 'LocalBusiness'],
    '@id': BUSINESS_ID,
    name: CONTACT.name,
    description:
      'Car and motorcycle detailing workshop in Carouge, Geneva: paint polishing, ceramic protection, interior and exterior detailing, upholstery and bodywork.',
    url: SITE_URL + '/',
    logo: `${SITE_URL}/favicon.svg`,
    image: `${SITE_URL}${SHARE_IMAGE}`,
    telephone: CONTACT.phone.replace(/\s/g, ''),
    email: CONTACT.email,
    foundingDate: CONTACT.founded,
    priceRange: `CHF ${minPrice}–${maxPrice}`,
    currenciesAccepted: 'CHF',
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT.street,
      postalCode: CONTACT.postalCode,
      addressLocality: CONTACT.locality,
      addressRegion: CONTACT.region,
      addressCountry: CONTACT.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: CONTACT.latitude, longitude: CONTACT.longitude },
    hasMap: CONTACT.mapsUrl,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: CONTACT.openDays.map((d) => DAYS[d]),
        opens: pad(CONTACT.opensAt),
        closes: pad(CONTACT.closesAt),
      },
    ],
    areaServed: [
      { '@type': 'City', name: 'Geneva' },
      { '@type': 'City', name: 'Carouge' },
      { '@type': 'AdministrativeArea', name: 'Canton of Geneva' },
    ],
    sameAs: [SOCIAL.instagram, SOCIAL.tiktok],
    makesOffer: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, url: `${SITE_URL}/${s.slug}` },
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Detailing packages',
      itemListElement: PACKAGES.flatMap((p) =>
        VEHICLE_CATEGORIES.map((c, i) => ({
          '@type': 'Offer',
          name: `${p.name} (${c.label})`,
          price: p.prices[i],
          priceCurrency: 'CHF',
          itemOffered: { '@type': 'Service', name: p.name, description: p.items.join('; ') },
        })),
      ),
    },
  };
}

export function websiteSchema(): object {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL + '/',
    name: CONTACT.name,
    inLanguage: 'en',
    publisher: { '@id': BUSINESS_ID },
  };
}

export function webPageSchema(page: { path: string; title: string; description: string; type?: string }): object {
  return {
    '@type': page.type ?? 'WebPage',
    '@id': `${SITE_URL}${page.path}#webpage`,
    url: SITE_URL + page.path,
    name: page.title,
    description: page.description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
  };
}

export function breadcrumbSchema(trail: readonly { name: string; path: string }[]): object {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: SITE_URL + t.path,
    })),
  };
}

export function serviceSchema(s: ServiceDetail): object {
  const price = s.priceTag?.value.match(/(\d+)\D+(\d+)/);
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}/${s.slug}#service`,
    name: s.name,
    serviceType: s.name,
    description: s.intro,
    url: `${SITE_URL}/${s.slug}`,
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'City', name: 'Geneva' },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: s.stepsTitle,
      itemListElement: s.steps.map((step) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: step.title, description: step.text },
      })),
    },
    ...(price && {
      offers: { '@type': 'AggregateOffer', priceCurrency: 'CHF', lowPrice: Number(price[1]), highPrice: Number(price[2]) },
    }),
  };
}

export function faqSchema(): object {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}
