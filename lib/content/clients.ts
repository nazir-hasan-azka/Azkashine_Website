/**
 * The partner logos, shown in the closing chapter of the home page.
 *
 * TEN PARTNERS. Nazir named fifteen on 2026-10-06; AionX, IXAI, Qudrah, Prowess and Open
 * Insights Technology were removed at his direction on 2026-12-25, having done no business
 * together in the past year. New partners are added once their NDAs are signed.
 *
 * WHERE THE ARTWORK CAME FROM. Every mark was taken from the company's own website on
 * 2026-10-06 — the logo file its header serves, as SVG where the site has one (Vi, VVDN,
 * MVS360) and as the largest PNG it serves otherwise, trimmed to its ink.
 *
 * Vi's mark is the current lowercase "vi" lockup from myvi.in, not the older uppercase
 * one the previous file showed. CSG is Centre Systems Group (centresystemsgroup.net) —
 * NOT CSG Systems International at csgi.com, which is a different company.
 *
 * WHY EACH LOGO IS SIZED BY ITS SHAPE. A square mark and a long wordmark at the same
 * height make the wordmark look tiny; at the same width, the square looks huge. The row
 * reads as balanced when each mark covers roughly the same AREA, so `Clients.tsx` gives
 * each one a width that grows with its aspect ratio (to the power 0.6 — a touch more than
 * equal area, because a long wordmark's letters are thin). `weight` is the hand
 * correction on top, for marks whose ink is unusually dense or light for their shape.
 */

export interface ClientLogo {
  /** File in /public/partners, with its extension. */
  file: string;
  /** The company, as it should be read aloud by a screen reader. */
  name: string;
  /** The file's intrinsic size, trimmed to its ink. Only the ratio matters. */
  width: number;
  height: number;
  /** Optical correction on top of the shape rule. 1 is none. */
  weight?: number;
  /** Where the partner is based, as Nazir listed them on 2026-10-06. */
  country?: string;
}

/** The row's heading. */
export const CLIENTS_LABEL = "Our partners";

export const CLIENT_LOGOS: ClientLogo[] = [
  { file: "vi.svg", name: "Vodafone Idea (Vi)", width: 60, height: 60, weight: 0.9, country: "India" },
  { file: "sasken.png", name: "Sasken Technologies", width: 578, height: 350, country: "India" },
  { file: "vvdn.svg", name: "VVDN Technologies", width: 981, height: 342, country: "India" },
  { file: "cloudit.png", name: "CloudIT ME", width: 491, height: 210, country: "Qatar" },
  { file: "engineai.png", name: "Engine AI", width: 1196, height: 194, country: "Oman" },
  { file: "mvs360.svg", name: "MVS360", width: 160, height: 84, country: "USA" },
  { file: "csg.png", name: "Centre Systems Group", width: 1562, height: 527, country: "Saudi Arabia & UAE" },
  { file: "telenoc.png", name: "Telenoc", width: 391, height: 147, country: "Saudi Arabia" },
  { file: "mruqmi.png", name: "Mishroua Ruqmi for IT Systems", width: 1192, height: 193, country: "Saudi Arabia" },
  { file: "mizala.png", name: "Mizala", width: 698, height: 190, weight: 0.9, country: "Saudi Arabia" },
];

/**
 * A logo's width in px at full size, from its shape (see the note at the top). `base` is
 * the width of a square mark; every other width follows from it.
 */
export function logoWidth(logo: ClientLogo, base = 62): number {
  return Math.round(base * Math.pow(logo.width / logo.height, 0.6) * (logo.weight ?? 1));
}

/** The line above the partner cards, Nazir's wording of 2026-12-25. It follows
 *  `CLIENTS_LABEL`, and replaced a count of partners and countries. */
export const CLIENTS_STATEMENT = "And business collaborations with";
