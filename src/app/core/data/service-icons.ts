/** Line icons for the service steps, drawn in a 34×34 viewBox with a stroke. */
export const SERVICE_ICONS = {
  scratches: ['M5 27 L27 5M10 29 L29 10M5 20 L20 5'],
  sparkle: ['M17 3v8M17 23v8M3 17h8M23 17h8M8 8l5 5M21 21l5 5M26 8l-5 5M13 21l-5 5'],
  headlight: ['M4 12c6-6 14-6 20 0v10c-6 6-14 6-20 0z', 'M26 13h5M26 17h6M26 21h5'],
  shield: ['M17 4l11 4v8c0 7-5 12-11 14C11 28 6 23 6 16V8z'],
  drop: ['M17 4c6 8 9 13 9 17a9 9 0 0 1-18 0c0-4 3-9 9-17z'],
  seat: ['M11 4h10q3 0 3 3v12H10V7q0-3 1-3zM7 19h20v6H7zM10 25v5M24 25v5'],
  wrench: ['M22 4a7 7 0 0 0-6 10L5 25l4 4 11-11a7 7 0 0 0 10-6l-4 4-4-1-1-4z'],
} as const satisfies Record<string, readonly string[]>;
