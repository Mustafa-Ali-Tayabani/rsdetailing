/** A hero or illustration slot: either a looping muted video with a poster, or a still image. */
export type Media =
  | { readonly kind: 'video'; readonly src: string; readonly poster: string }
  | { readonly kind: 'image'; readonly src: string };

export interface ServiceStep {
  /** SVG path data, drawn in a 34×34 viewBox with a stroke. */
  readonly icon: readonly string[];
  readonly optional: boolean;
  readonly title: string;
  readonly text: string;
}

export interface ServiceBenefit {
  readonly title: string;
  readonly text: string;
}

/** Everything a service page renders. */
export interface ServiceDetail {
  readonly slug: string;
  readonly name: string;
  /** The matching option in the contact form's "Interested in" list. */
  readonly formOption: string;
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly intro: string;
  readonly heroMedia: Media;
  readonly priceTag?: { readonly label: string; readonly value: string };
  readonly stepsTitle: string;
  readonly steps: readonly ServiceStep[];
  readonly benefitsMedia: Media;
  readonly benefits: readonly ServiceBenefit[];
  readonly bookTitle: string;
}

/** The short form of a service used in menus and on the home page. */
export interface ServiceSummary {
  readonly slug: string;
  readonly name: string;
  /** One line under the name in the mega menu. */
  readonly menuBlurb: string;
  /** The longer line on the home page service card. */
  readonly cardBlurb: string;
  readonly image: string;
  /** Short word for the scrolling marquee. */
  readonly marquee: string;
}
