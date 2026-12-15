/** Content for the home page sections. */

export interface FilmChapter {
  readonly step: string;
  readonly railLabel: string;
  readonly title: string;
  readonly text: string;
  /** Scroll progress (0–1) through the film at which this chapter starts. */
  readonly from: number;
}

export const FILM_CHAPTERS: readonly FilmChapter[] = [
  {
    step: 'Arrival in the atelier',
    railLabel: 'Arrival',
    title: 'Reveal the shine of your vehicle',
    text: 'Entrust us with your car and discover the art of detailing, redefined. RS Detailing, where perfection meets the road.',
    from: 0,
  },
  {
    step: 'Wash and decontamination',
    railLabel: 'Wash',
    title: 'Clean before it shines',
    text: 'Pre-wash, hand wash and hand drying. Rims removed and decontaminated; wheel arches, brake calipers and engine bay cleaned. Road deposits lifted from the paint.',
    from: 0.17,
  },
  {
    step: 'Paint correction',
    railLabel: 'Correction',
    title: 'Swirls out. Depth back.',
    text: 'Up to three polishing passes remove about 90% of micro-scratches, including lacquered parts, tail lights and door sills. Checked with a paint thickness report.',
    from: 0.42,
  },
  {
    step: 'Ceramic protection',
    railLabel: 'Ceramic',
    title: 'Sealed for years',
    text: 'Ceramic on the body for 36 months minimum, plus trim, exterior plastics, rims and brake calipers. UV protection, no fading, water rolls straight off.',
    from: 0.647,
  },
  {
    step: 'Back to the road',
    railLabel: 'Road',
    title: 'Where perfection meets the road',
    text: 'Every vehicle gets a treatment made for it, from a qualified team. Monday to Friday, 9:00 to 17:00.',
    from: 0.818,
  },
];

export const WELCOME_FEATURES: readonly { title: string; text: string; icon: readonly string[] }[] = [
  {
    title: 'Simple maintenance',
    text: 'Protected paint stays clean longer and washes easily.',
    icon: ['M6 20c4-8 14-8 18 0M10 24h10', 'M18 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0'],
  },
  {
    title: 'UV protection',
    text: 'A shield against sun damage on paint and trim.',
    icon: [
      'M20 15a5 5 0 1 1-10 0a5 5 0 1 1 10 0',
      'M15 3v4M15 23v4M3 15h4M23 15h4M6.5 6.5l3 3M20.5 20.5l3 3M23.5 6.5l-3 3M9.5 20.5l-3 3',
    ],
  },
  {
    title: 'Discolouration prevention',
    text: 'Colours keep their depth instead of fading.',
    icon: ['M15 4c5 7 8 11 8 15a8 8 0 0 1-16 0c0-4 3-8 8-15z'],
  },
  {
    title: 'Surface protection',
    text: 'A hard layer between your paint and the road.',
    icon: ['M15 4l10 4v7c0 6-4 10-10 12C9 25 5 21 5 15V8z'],
  },
];

export const WELCOME_STATEMENT =
  'RS Detailing, located in the heart of Geneva, is the epicenter of excellence in automotive aesthetics. Founded in 2021, our company has built an unrivaled reputation by offering exceptional detailing.';

export const ADVANTAGES: readonly { title: string; text: string }[] = [
  { title: 'Expertise', text: 'Exceptional automotive know-how at RS Detailing.' },
  { title: 'Customizable', text: 'Personalized services for your vehicle.' },
  { title: 'Superior quality', text: 'Exceptional quality, every detail counts.' },
  { title: 'Comprehensive Range', text: 'Complete services, polishing and ceramics.' },
  { title: 'Advanced protection', text: 'Ceramic protection for a long-lasting shine.' },
  { title: 'Passion and Commitment', text: 'Passionate team, redefining art.' },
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

export const REELS: readonly { car: string; work: string; slug: string }[] = [
  { car: 'Ferrari', work: 'Paint polishing', slug: 'ferrari-black' },
  { car: 'Dodge Super Bee', work: 'Paint polishing', slug: 'superbee' },
  { car: 'Porsche 911 Carrera', work: 'Interior and exterior', slug: 'porsche-997' },
  { car: 'Ferrari', work: 'Detailing', slug: 'ferrari-red' },
  { car: 'Classic Porsche 911', work: 'Detailing', slug: 'porsche-classic' },
];

export const INSTAGRAM_POSTS: readonly { url: string; image: string; caption: string }[] = [
  { url: 'https://www.instagram.com/reel/C_aW-RqIROn/', image: '/ig/ig0.webp', caption: 'Custom saddle Bmw GS 1250 Saddle repair' },
  { url: 'https://www.instagram.com/reel/C7WFLmXMZLY/', image: '/ig/ig1.webp', caption: 'Interior Leather Restoration and Polishing' },
  { url: 'https://www.instagram.com/reel/C6g41vvILZU/', image: '/ig/ig2.webp', caption: "Here's why you should polish your vehicle" },
  { url: 'https://www.instagram.com/reel/C6ZSGTvIVbb/', image: '/ig/ig3.webp', caption: 'In stock right now! Porsche 911 Carrera 2.7' },
  { url: 'https://www.instagram.com/reel/C6LcfOUoMDc/', image: '/ig/ig4.webp', caption: 'We performed a complete polishing on this' },
  { url: 'https://www.instagram.com/reel/C6B1Weuop8C/', image: '/ig/ig5.webp', caption: 'Complete interior and exterior cleaning of this' },
  { url: 'https://www.instagram.com/reel/C58ZdAdo6i5/', image: '/ig/ig6.webp', caption: 'An exterior and interior cleaning was carried out.' },
  { url: 'https://www.instagram.com/reel/C5wNO5xIytB/', image: '/ig/ig7.webp', caption: 'A complete polishing was carried out on this sublime' },
  { url: 'https://www.instagram.com/reel/C5oD6DcofD1/', image: '/ig/ig8.webp', caption: 'Complete polishing on this magnificent F8 Tributo' },
  { url: 'https://www.instagram.com/reel/C5gjYN5I6fG/', image: '/ig/ig9.webp', caption: 'A complete polishing was carried out on this magnificent' },
  { url: 'https://www.instagram.com/reel/C4QrKC0o--_/', image: '/ig/ig10.webp', caption: 'Polishing stage on this magnificent Dodge Super Bee' },
  { url: 'https://www.instagram.com/reel/C4Gon7_oRI_/', image: '/ig/ig11.webp', caption: 'Polishing is a light abrasion technique,' },
];

/** Options in the contact form's "Interested in" list. */
export const FORM_OPTIONS: readonly string[] = [
  'Not sure yet',
  'Initial Radiance',
  'Advanced Prestige',
  'Absolute Elegance',
  'Polishing',
  'Ceramic',
  'Detailing',
  'Lustrage',
  'Upholstery and saddlery',
  'Motorcycle detailing',
  'Body',
];

/**
 * Frequently asked questions, shown on the home page and published as FAQPage
 * structured data. Every answer restates facts found elsewhere on the site;
 * keep them in step when prices or hours change.
 */
export const FAQS: readonly { question: string; answer: string }[] = [
  {
    question: 'Where is RS Detailing located?',
    answer:
      'Our workshop is at 15-17 Chemin du Faubourg de Cruseilles, 1227 Carouge, in the canton of Geneva, Switzerland. We work on cars and motorcycles from across Geneva.',
  },
  {
    question: 'What are your opening hours?',
    answer: 'Monday to Friday, 9:00 to 17:00. We are closed on Saturday and Sunday.',
  },
  {
    question: 'How much does car detailing cost in Geneva at RS Detailing?',
    answer:
      'Our packages start at CHF 250. Initial Radiance (exterior and interior wash) costs CHF 250 to 350, Advanced Prestige (adds a two-pass polish and interior care) CHF 2’000 to 2’500, and Absolute Elegance (three-pass polish and ceramic protection) CHF 3’800 to 5’000. The price depends on the vehicle: coupé, GT and supercar; saloon, estate and small SUV; or MPV and large SUV.',
  },
  {
    question: 'How long does ceramic protection last?',
    answer:
      'In our Absolute Elegance package, the ceramic coating on the bodywork lasts at least 36 months. The ceramic on joints, exterior plastics, rims and brake calipers lasts 12 months. Ask the workshop for the conditions.',
  },
  {
    question: 'What is the difference between polishing and lustrage?',
    answer:
      'Polishing removes micro-scratches and restores the clarity of the paint: our three-pass polish removes about 90% of micro-scratches. Lustrage is lighter: it removes swirls and holograms to bring back gloss, but corrects very few micro-scratches.',
  },
  {
    question: 'Do you detail motorcycles?',
    answer:
      'Yes. Motorcycle detailing costs between CHF 80 and CHF 150 and includes a precise exterior wash and a protective wax finish.',
  },
  {
    question: 'Do you repair car interiors and motorcycle seats?',
    answer:
      'Yes. Our upholstery and saddlery service renovates seats, deep-cleans fabrics and restores door panels and dashboards. Motorcycle seat repairs start at CHF 120, and custom BMW GS seats for two at CHF 800.',
  },
  {
    question: 'How do I book an appointment?',
    answer:
      'Call +41 79 386 84 48, write to info@rsdetailing.ch, or send the form on our website. Tell us about your vehicle and we will reply with a quote.',
  },
];
