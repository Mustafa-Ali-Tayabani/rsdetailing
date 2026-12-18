/**
 * schema.org structured data (JSON-LD). Search engines use it for rich results
 * and local search; AI answer engines use it to describe the business correctly.
 * Built from the same content as the pages, in the page's language, so the two
 * never disagree.
 */
import { CONTACT, SHARE_IMAGE, SITE_URL, SOCIAL } from '../data/site.data';
import { Content } from '../i18n/content';
import { HTML_LANG } from '../i18n/lang';
import { Service } from '../models/service.model';

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const pad = (h: number) => `${String(h).padStart(2, '0')}:00`;
const url = (path: string) => SITE_URL + path;

/** The workshop itself. Every other entity points at it by @id. */
export function businessSchema(c: Content): object {
  const prices = c.packages.flatMap((p) => p.prices);
  const minPrice = Math.min(...prices, ...c.services.flatMap((s) => s.priceRange ?? []));
  const maxPrice = Math.max(...prices);
  return {
    '@type': ['AutoRepair', 'LocalBusiness'],
    '@id': BUSINESS_ID,
    name: CONTACT.name,
    description: c.text.seo.business,
    url: url(c.paths.home),
    logo: url('/favicon.svg'),
    image: url(SHARE_IMAGE),
    telephone: CONTACT.phone.replace(/\s/g, ''),
    contactPoint: [CONTACT.phone, CONTACT.landline].map((n) => ({
      '@type': 'ContactPoint',
      telephone: n.replace(/\s/g, ''),
      contactType: 'customer service',
      availableLanguage: ['French', 'English'],
    })),
    email: CONTACT.email,
    foundingDate: CONTACT.founded,
    priceRange: `CHF ${minPrice}–${maxPrice}`,
    currenciesAccepted: 'CHF',
    knowsLanguage: ['fr', 'en'],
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
      { '@type': 'City', name: c.text.canton },
      { '@type': 'City', name: 'Carouge' },
      { '@type': 'AdministrativeArea', name: c.text.seo.areaCanton },
    ],
    sameAs: [SOCIAL.instagram, SOCIAL.tiktok],
    makesOffer: c.services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, url: url(s.path) },
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: c.text.seo.catalog,
      itemListElement: c.packages.flatMap((p) =>
        c.categories.map((cat, i) => ({
          '@type': 'Offer',
          name: `${p.name} (${cat.label})`,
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
    url: url('/'),
    name: CONTACT.name,
    inLanguage: [HTML_LANG.fr, HTML_LANG.en],
    publisher: { '@id': BUSINESS_ID },
  };
}

export function webPageSchema(
  c: Content,
  page: { path: string; title: string; description: string; type?: string },
): object {
  return {
    '@type': page.type ?? 'WebPage',
    '@id': `${url(page.path)}#webpage`,
    url: url(page.path),
    name: page.title,
    description: page.description,
    inLanguage: HTML_LANG[c.lang],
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
      item: url(t.path),
    })),
  };
}

export function serviceSchema(c: Content, s: Service): object {
  const path = s.path;
  return {
    '@type': 'Service',
    '@id': `${url(path)}#service`,
    name: s.name,
    serviceType: s.name,
    description: s.intro,
    url: url(path),
    provider: { '@id': BUSINESS_ID },
    areaServed: { '@type': 'City', name: c.text.canton },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: s.stepsTitle,
      itemListElement: s.steps.map((step) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: step.title, description: step.text },
      })),
    },
    ...(s.priceRange && {
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'CHF',
        lowPrice: s.priceRange[0],
        highPrice: s.priceRange[1],
      },
    }),
  };
}

export function faqSchema(c: Content): object {
  return {
    '@type': 'FAQPage',
    '@id': `${url(c.paths.home)}#faq`,
    inLanguage: HTML_LANG[c.lang],
    mainEntity: c.text.faq.items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}
