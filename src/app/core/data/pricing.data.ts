/**
 * Prices and drawings for the package configurator. The names, items and labels
 * are in core/i18n/<lang>/site.ts, in the same order as these lists.
 */

/** Silhouette and wheel positions for the 92×40 picker icons: coupé, saloon, MPV. */
export const VEHICLE_SHAPES: readonly {
  readonly silhouette: string;
  readonly wheels: readonly [number, number];
}[] = [
  {
    silhouette: 'M4 30 C10 22 22 17 36 15 L52 12 C62 12 72 18 80 22 L88 24 L88 30 Z',
    wheels: [22, 72],
  },
  { silhouette: 'M4 30 L6 22 L22 19 L32 11 H60 L72 19 L86 21 L88 30 Z', wheels: [22, 70] },
  { silhouette: 'M4 31 L5 18 L14 16 L22 6 H70 L80 15 L88 17 L88 31 Z', wheels: [22, 70] },
];

/** Price in CHF per package (Initial Radiance, Advanced Prestige, Absolute Elegance) and vehicle category. */
export const PACKAGE_PRICES: readonly (readonly [number, number, number])[] = [
  [250, 300, 350],
  [2000, 2200, 2500],
  [3800, 4400, 5000],
];

/** How full each summary bar is (0–1), per package, in the order of `meterLabels`. */
export const PACKAGE_METER_FILLS: readonly (readonly number[])[] = [
  [0, 0, 0, 0],
  [2 / 3, 0, 1, 0.5],
  [1, 1, 1, 0.9],
];

export interface VehicleCategory {
  readonly label: string;
  /** Short name used in the booking message, e.g. "saloon". */
  readonly short: string;
  readonly silhouette: string;
  readonly wheels: readonly [number, number];
}

export interface Package {
  readonly name: string;
  readonly subtitle: string;
  /** Price in CHF per vehicle category, same order as the categories. */
  readonly prices: readonly [number, number, number];
  /** "Everything in the lower packs" line, empty for the first pack. */
  readonly includesLower: string;
  readonly items: readonly string[];
  /** The bars in the summary panel. */
  readonly meters: readonly { label: string; value: string; fill: number }[];
}

/** Swiss franc formatting with the Swiss apostrophe: 3’800. */
export function formatChf(n: number): string {
  return Math.round(n).toLocaleString('de-CH').replace(/[’']/g, '’');
}
