/**
 * Every English word on the site apart from the service pages. The French file
 * (../fr/site.ts) has exactly the same shape, so the compiler flags anything
 * missing in either language. Lists follow the order of the shared data in
 * core/data (film timings, icons, prices, reels, posts).
 */
export const SITE_EN = {
  /** "1227 Carouge, Geneva": the postcode line of the address. */
  canton: 'Geneva',
  skipLink: 'Skip to content',
  loading: 'Loading',
  themeToggle: 'Switch light or dark mode',

  nav: {
    label: 'Main',
    home: 'RS Detailing home',
    welcome: 'Welcome',
    workshop: 'The workshop',
    services: 'Our services',
    prices: 'Prices',
    advantages: 'Advantages',
    contact: 'Contact',
    book: 'Make an appointment',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    otherLanguage: 'Version française',
    packagesFrom: 'Packages from',
    megaLede: 'Pick your vehicle and see exactly what is included.',
    megaCta: 'Choose your shine',
  },

  hours: {
    short: 'Monday to Friday, 9:00 to 17:00',
    weekdays: 'Monday to Friday',
    weekdayTimes: '9:00 to 17:00',
    weekend: 'Saturday and Sunday',
    closed: 'closed',
    weekendClosed: 'Saturday and Sunday closed',
  },

  footer: {
    ctaBefore: 'Ready when',
    ctaEm: 'you',
    ctaAfter: 'are.',
    about:
      'Car and motorcycle detailing, polishing and ceramic protection in Carouge, Geneva. Since 2021.',
    services: 'Services',
    explore: 'Explore',
    priceList: 'List of prices',
    recentWork: 'Recent work',
    hours: 'Opening hours',
    workshop: 'Workshop',
  },

  /** Labels shown beside the custom cursor. */
  cursor: {
    book: 'Book',
    open: 'Open',
    next: 'Next',
    drag: 'Drag',
    explore: 'Explore',
    go: 'Go',
    view: 'View',
    send: 'Send',
  },

  common: {
    home: 'Home',
    learnMore: 'Learn more',
    seePackages: 'See packages',
    seePrices: 'See prices',
    optional: 'Optional',
    benefits: 'Benefits',
    nextService: 'Next service',
    priceBetween: 'Price between',
  },

  film: {
    videoLabel:
      'A red sports car arrives dirty at the RS Detailing studio, is washed, polished and coated, then leaves for the road, as you scroll',
    meter: 'Micro-scratches removed',
    scroll: 'Scroll',
    chapters: [
      {
        step: 'Arrival in the atelier',
        railLabel: 'Arrival',
        title: 'Reveal the shine of your vehicle',
        text: 'Entrust us with your car and discover the art of detailing, redefined. RS Detailing, where perfection meets the road.',
      },
      {
        step: 'Wash and decontamination',
        railLabel: 'Wash',
        title: 'Clean before it shines',
        text: 'Pre-wash, hand wash and hand drying. Rims removed and decontaminated; wheel arches, brake calipers and engine bay cleaned. Road deposits lifted from the paint.',
      },
      {
        step: 'Paint correction',
        railLabel: 'Correction',
        title: 'Swirls out. Depth back.',
        text: 'Up to three polishing passes remove about 90% of micro-scratches, including lacquered parts, tail lights and door sills. Checked with a paint thickness report.',
      },
      {
        step: 'Ceramic protection',
        railLabel: 'Ceramic',
        title: 'Sealed for years',
        text: 'Ceramic on the body for 36 months minimum, plus trim, exterior plastics, rims and brake calipers. UV protection, no fading, water rolls straight off.',
      },
      {
        step: 'Back to the road',
        railLabel: 'Road',
        title: 'Where perfection meets the road',
        text: 'Every vehicle gets a treatment made for it, from a qualified team. Monday to Friday, 9:00 to 17:00.',
      },
    ],
  },

  welcome: {
    imageAlt: 'A classic Porsche 911 in the RS Detailing workshop',
    kicker: 'Welcome to RS Detailing',
    title: 'Automotive detailing workshops in Geneva',
    statement:
      'RS Detailing, located in the heart of Geneva, is the epicenter of excellence in automotive aesthetics. Founded in 2021, our company has built an unrivaled reputation by offering exceptional detailing.',
    lede: 'Specialized in body polishing and paint protection, we are dedicated to enhancing every detail of your vehicle. Our qualified team combines passion and expertise to guarantee results that exceed your expectations. At RS Detailing, every car receives personalized treatment, making us the preferred choice of vehicle enthusiasts in Geneva.',
    years: 'years of experience',
    features: [
      {
        title: 'Simple maintenance',
        text: 'Protected paint stays clean longer and washes easily.',
      },
      { title: 'UV protection', text: 'A shield against sun damage on paint and trim.' },
      { title: 'Discolouration prevention', text: 'Colours keep their depth instead of fading.' },
      { title: 'Surface protection', text: 'A hard layer between your paint and the road.' },
    ],
  },

  servicesTrack: {
    kicker: 'Our services',
    title: 'Discover our services',
  },

  pricing: {
    kicker: 'List of prices',
    title: 'Our packages',
    lede: 'Pick your vehicle and how far you want to go. The price and what is included update as you choose. Prices in Swiss francs.',
    vehicleStep: 'Your vehicle',
    packageStep: 'Your package',
    vehicleGroup: 'Vehicle category',
    packageGroup: 'Package',
    selected: 'Selected',
    plus: 'plus:',
    book: (pkg: string) => `Book ${pkg}`,
    bookMessage: (pkg: string, vehicle: string) => `I'm interested in ${pkg} for my ${vehicle}.`,
    note: '*Minimum durability of the ceramic coating. Ask the workshop for conditions.',
    categories: [
      { label: 'Coupé, GT, Supercar', short: 'coupé' },
      { label: 'Saloon, Estate, Small SUV', short: 'saloon' },
      { label: 'MPV, Large SUV, Supercar', short: 'MPV' },
    ],
    meterLabels: ['Polishing passes', 'Ceramic on the body', 'Micro-scratches removed'],
    packages: [
      {
        name: 'Initial Radiance',
        subtitle: 'Exterior & interior',
        includesLower: '',
        items: [
          'Prewash',
          'Manual washing',
          'Rinsing',
          'Manual drying',
          'Washing and decontamination of rims (with disassembly)',
          'Washing tire sidewalls',
          'Washing wheel arches and brake calipers',
          'Cleaning engine compartment',
        ],
        meterValues: ['None', 'Not included', 'Not included'],
      },
      {
        name: 'Advanced Prestige',
        subtitle: 'Exterior & interior',
        includesLower: 'All the classic pack',
        items: [
          'Thorough dusting (brush)',
          'Thorough surface cleaning',
          'Cleaning & nourishing leather seats',
          'Decontamination & removal of road deposits',
          '2-pass body polishing',
          'Nourishing polish',
          'Natural carnauba wax',
          'Hydrophobic treatment',
          'Satin tire finish',
        ],
        meterValues: ['2 passes', 'Not included', 'Two-pass polish'],
      },
      {
        name: 'Absolute Elegance',
        subtitle: 'Exterior & interior',
        includesLower: 'All Classic & Advanced Pack',
        items: [
          'Removing brake dust residue from rims',
          'Polishing protocol with varnish thickness measurement report',
          '3-pass polishing. 90% removal of micro-scratches including lacquered parts, taillights and door sills',
          'Body ceramic, for shine and protection. Minimum duration 36 months*',
          'Ceramic on joints and exterior plastics. Duration 12 months*',
          'Ceramic on the rims and brake calipers. Duration 12 months*',
        ],
        meterValues: ['3 passes', '36 months minimum*', 'About 90%'],
      },
    ],
  },

  beforeAfter: {
    label: 'Before and after: drag to compare',
    afterAlt: 'The same car after detailing: deep, glossy red paint',
    beforeAlt: 'The car before detailing: dusty, dull paint',
    before: 'Before',
    after: 'After',
    range: 'Before and after position',
  },

  advantages: {
    kicker: 'Advantages',
    title: 'Benefits',
    items: [
      { title: 'Expertise', text: 'Exceptional automotive know-how at RS Detailing.' },
      { title: 'Customizable', text: 'Personalized services for your vehicle.' },
      { title: 'Superior quality', text: 'Exceptional quality, every detail counts.' },
      { title: 'Comprehensive Range', text: 'Complete services, polishing and ceramics.' },
      { title: 'Advanced protection', text: 'Ceramic protection for a long-lasting shine.' },
      { title: 'Passion and Commitment', text: 'Passionate team, redefining art.' },
    ],
  },

  partners: {
    title: 'Our partners',
    lede: 'Brands and specialists we work with.',
  },

  work: {
    title: 'Recently on the bench',
    lede: 'Straight from the workshop in Carouge. More every week on Instagram.',
    previous: 'Previous',
    next: 'Next',
    reelsLabel: 'Recent work videos',
    sound: 'Sound',
    follow: 'Follow on Instagram',
    /** What was done in each reel, same order as REELS. */
    reels: [
      'Paint polishing',
      'Paint polishing',
      'Interior and exterior',
      'Detailing',
      'Detailing',
    ],
    /** Caption of each post, same order as INSTAGRAM_POSTS. */
    posts: [
      'Custom saddle Bmw GS 1250 Saddle repair',
      'Interior Leather Restoration and Polishing',
      "Here's why you should polish your vehicle",
      'In stock right now! Porsche 911 Carrera 2.7',
      'We performed a complete polishing on this',
      'Complete interior and exterior cleaning of this',
      'An exterior and interior cleaning was carried out.',
      'A complete polishing was carried out on this sublime',
      'Complete polishing on this magnificent F8 Tributo',
      'A complete polishing was carried out on this magnificent',
      'Polishing stage on this magnificent Dodge Super Bee',
      'Polishing is a light abrasion technique,',
    ],
  },

  homeCta: {
    label: 'Book',
    line1: 'Your car.',
    line2: 'Our atelier.',
  },

  faq: {
    title: 'Questions, answered',
    lede: 'Prices, hours and how we work. Anything else, call us on the number below.',
    /**
     * Shown on the home page and published as FAQPage structured data. Every
     * answer restates facts found elsewhere on the site; keep them in step when
     * prices or hours change.
     */
    items: [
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
          'Call +41 78 266 69 66 or +41 22 344 00 94, write to info@rsdetailing.ch, or send the form on our website. Tell us about your vehicle and we will reply with a quote.',
      },
    ],
  },

  contactSection: {
    kicker: 'Contact',
    title: 'Make an appointment',
    lede: 'Tell us about your vehicle and what you would like done. We will come back to you with a quote.',
    workshop: 'Workshop',
    phone: 'Phone',
    email: 'E-mail',
    hours: 'Hours',
    stepsShort: ['Vehicle', 'Services', 'Date', 'Details'],
    next: 'Next',
    back: 'Back',
    summary: 'Your request',
    summaryEmpty: 'Your choices appear here as you fill in the form.',
    stepVehicle: 'Your vehicle',
    motorcycle: 'Motorcycle',
    stepServices: 'What would you like?',
    servicesHint: 'A package, extra services, or both. Not sure? Skip this step.',
    packages: 'Packages',
    services: 'Services',
    stepWhen: 'When suits you?',
    date: 'Preferred day',
    weekendNote: 'We are closed at weekends: we will suggest the nearest weekday.',
    slot: 'Time of day',
    slots: ['Any time', 'Morning', 'Afternoon'],
    stepYou: 'Your details',
    name: 'Name',
    model: 'Make and model',
    vehiclePlaceholder: 'e.g. Porsche 911 Carrera 4S',
    optional: 'optional',
    message: 'Message',
    estimate: 'Indicative price',
    onQuote: 'On quote',
    estimateNote:
      'From our price list. We confirm the price with a quote once we have seen your vehicle.',
    send: 'Send request',
    invalid: 'Add your name and a valid e-mail so we can reply.',
    sending: 'Sending your request…',
    sent: 'Thank you! Your request has been sent. We will get back to you shortly, usually within one working day.',
    /** Fallback when the site cannot send: the request is handed to the visitor's e-mail app. */
    mailOpened: (phone: string, email: string) =>
      `Your e-mail app has opened with your request: just press send. If nothing opened, call ${phone} or write to ${email}.`,
    mailSubject: (name: string) => `Appointment request from ${name}`,
    mailIntro: 'Hello RS Detailing, I would like to make an appointment.',
  },

  map: {
    title: (address: string) => `Map: RS Detailing, ${address}`,
    explore: 'Click to explore the map',
    kicker: 'The workshop',
    directions: 'Get directions',
    call: 'Call',
    openUntil: (h: number) => `Open now · until ${h}:00`,
    opensToday: (h: number) => `Closed · opens today at ${h}:00`,
    opensOn: (day: string, h: number) => `Closed · opens ${day} at ${h}:00`,
    tomorrow: 'tomorrow',
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  },

  contactPage: {
    title: 'Contact',
    lede: 'Make an appointment at our workshop in Carouge. Call us, write to us, or send the form and we will come back to you with a quote.',
    formKicker: 'Write to us',
  },

  notFound: {
    crumb: 'Not found',
    title: 'Wrong turn',
    lede: 'This page does not exist. Try one of our services, or head back to the start.',
    back: 'Back to the home page',
    contact: 'Contact us',
  },

  /** Titles and descriptions for search results and link previews. */
  seo: {
    homeTitle: 'Car Detailing in Geneva · Polishing & Ceramic · RS Detailing',
    homeDescription:
      'Car and motorcycle detailing workshop in Carouge, Geneva: paint polishing, ceramic coating, interior care and bodywork. Packages from CHF 250.',
    contactTitle: 'Contact & Directions · RS Detailing Carouge, Geneva',
    contactDescription: (phone: string, email: string) =>
      `Book car detailing in Carouge, Geneva: call ${phone} or write to ${email}. Open Monday to Friday, 9:00 to 17:00.`,
    notFoundTitle: 'Page not found · RS Detailing',
    notFoundDescription: 'This page does not exist.',
    imageAlt: 'RS Detailing: car detailing in Geneva',
    business:
      'Car and motorcycle detailing workshop in Carouge, Geneva: paint polishing, ceramic protection, interior and exterior detailing, upholstery and bodywork.',
    catalog: 'Detailing packages',
    areaCanton: 'Canton of Geneva',
  },
};

export type SiteText = typeof SITE_EN;
