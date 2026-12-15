export interface VehicleCategory {
  readonly label: string;
  /** Silhouette path for the 92×40 picker icon. */
  readonly silhouette: string;
  readonly wheels: readonly [number, number];
}

export interface Package {
  readonly name: string;
  readonly subtitle: string;
  /** Price in CHF per vehicle category, same order as VEHICLE_CATEGORIES. */
  readonly prices: readonly [number, number, number];
  /** "Everything in the lower packs" line, empty for the first pack. */
  readonly includesLower: string;
  readonly items: readonly string[];
  /** The bars in the summary panel. */
  readonly meters: readonly { label: string; value: string; fill: number }[];
}

export const VEHICLE_CATEGORIES: readonly VehicleCategory[] = [
  {
    label: 'Coupé, GT, Supercar',
    silhouette: 'M4 30 C10 22 22 17 36 15 L52 12 C62 12 72 18 80 22 L88 24 L88 30 Z',
    wheels: [22, 72],
  },
  {
    label: 'Saloon, Estate, Small SUV',
    silhouette: 'M4 30 L6 22 L22 19 L32 11 H60 L72 19 L86 21 L88 30 Z',
    wheels: [22, 70],
  },
  {
    label: 'MPV, Large SUV',
    silhouette: 'M4 31 L5 18 L14 16 L22 6 H70 L80 15 L88 17 L88 31 Z',
    wheels: [22, 70],
  },
];

export const PACKAGES: readonly Package[] = [
  {
    name: 'Initial Radiance',
    subtitle: 'Exterior & interior',
    prices: [250, 300, 350],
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
    meters: [
      { label: 'Polishing passes', value: 'None', fill: 0 },
      { label: 'Ceramic on the body', value: 'Not included', fill: 0 },
      { label: 'Interior care', value: 'Not included', fill: 0 },
      { label: 'Micro-scratches removed', value: 'Not included', fill: 0 },
    ],
  },
  {
    name: 'Advanced Prestige',
    subtitle: 'All the classic pack, plus',
    prices: [2000, 2200, 2500],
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
    meters: [
      { label: 'Polishing passes', value: '2 passes', fill: 2 / 3 },
      { label: 'Ceramic on the body', value: 'Not included', fill: 0 },
      { label: 'Interior care', value: 'Included', fill: 1 },
      { label: 'Micro-scratches removed', value: 'Two-pass polish', fill: 0.5 },
    ],
  },
  {
    name: 'Absolute Elegance',
    subtitle: 'All Classic & Advanced Pack, plus',
    prices: [3800, 4400, 5000],
    includesLower: 'All Classic & Advanced Pack',
    items: [
      'Removing brake dust residue from rims',
      'Polishing protocol with varnish thickness measurement report',
      '3-pass polishing. 90% removal of micro-scratches including lacquered parts, taillights and door sills',
      'Body ceramic, for shine and protection. Minimum duration 36 months*',
      'Ceramic on joints and exterior plastics. Duration 12 months*',
      'Ceramic on the rims and brake calipers. Duration 12 months*',
    ],
    meters: [
      { label: 'Polishing passes', value: '3 passes', fill: 1 },
      { label: 'Ceramic on the body', value: '36 months minimum*', fill: 1 },
      { label: 'Interior care', value: 'Included', fill: 1 },
      { label: 'Micro-scratches removed', value: 'About 90%', fill: 0.9 },
    ],
  },
];

/** Swiss franc formatting with the Swiss apostrophe: 3’800. */
export function formatChf(n: number): string {
  return Math.round(n)
    .toLocaleString('de-CH')
    .replace(/[’']/g, '’');
}
