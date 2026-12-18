/** A hero or illustration slot: either a looping muted video with a poster, or a still image. */
export type Media =
  | { readonly kind: 'video'; readonly src: string; readonly poster: string }
  | { readonly kind: 'image'; readonly src: string };

/** Stable identifier of a service, the same in every language. */
export type ServiceId = 'polishing' | 'ceramic' | 'detailing' | 'lustrage' | 'upholstery' | 'motorcycle' | 'body';

export interface ServiceStep {
  /** SVG path data, drawn in a 34×34 viewBox with a stroke. See SERVICE_ICONS. */
  readonly icon: readonly string[];
  readonly optional: boolean;
  readonly title: string;
  readonly text: string;
}

export interface ServiceBenefit {
  readonly title: string;
  readonly text: string;
}

/** The words of a service page, written once per language. */
export interface ServiceText {
  readonly id: ServiceId;
  /** The page URL in this language: /polissage, /en/polishing, … */
  readonly slug: string;
  readonly name: string;
  /** One line under the name in the mega menu. */
  readonly menuBlurb: string;
  /** The longer line on the home page service card. */
  readonly cardBlurb: string;
  /** Short word for the scrolling marquee. */
  readonly marquee: string;
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly intro: string;
  readonly stepsTitle: string;
  readonly steps: readonly ServiceStep[];
  readonly benefits: readonly ServiceBenefit[];
  readonly bookTitle: string;
}

/** Pictures and prices of a service, shared by every language. */
export interface ServiceAssets {
  /** Square picture for menus and cards. */
  readonly image: string;
  readonly heroMedia: Media;
  readonly benefitsMedia: Media;
  /** Shown as a price tag on the page, in CHF. */
  readonly priceRange?: readonly [number, number];
}

/** Everything a service page, menu or card renders. */
export type Service = ServiceText &
  ServiceAssets & {
    /** The page in its language: /polissage or /en/polishing. */
    readonly path: string;
  };
