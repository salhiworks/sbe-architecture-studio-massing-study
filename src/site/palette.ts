// Oriel & Close's colours.
//  - ACCENTS colour buttons and links on the plaster and concrete grounds.
//    Every one keeps white text readable on it and stays readable as text on
//    plaster (#f6f5f1), white and concrete (#ecebe6) — WCAG AA, 4.5:1 or more;
//    measured ratios beside each. The owner picks one in the dashboard and
//    cannot pick anything else.
//  - The two Glasgow building stones of the Massing Study (red sandstone for a
//    proposed volume, blond sandstone for the plot) are drawing colours (SVG
//    fills), never text, so they are not part of the owner's choice.

export const ACCENTS = [
  { value: '#2a2a28', label: 'Soot' }, // 13.18:1 on plaster, 14.38:1 on white, 12.05:1 on concrete
  { value: '#8e3a24', label: 'Red sandstone' }, // 6.92:1, 7.55:1, 6.33:1
  { value: '#1f4566', label: 'Clyde blue' }, // 9.16:1, 9.99:1, 8.37:1
  { value: '#3a5a3c', label: 'Moss' }, // 7.11:1, 7.76:1, 6.50:1
  { value: '#5a3d5c', label: 'Heather' }, // 8.53:1, 9.31:1, 7.80:1
] as const;

export const DEFAULT_ACCENT = ACCENTS[0].value;

/** A shade of an approved accent for hover and pressed states (lighter for the darkest, darker for the rest). */
export function accentHover(value: string): string {
  const n = parseInt(value.slice(1), 16);
  const lum = ((n >> 16) & 255) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11;
  const f = lum < 50 ? 1.45 : 0.8;
  const ch = (shift: number) => Math.min(255, Math.round(((n >> shift) & 255) * f));
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
}
