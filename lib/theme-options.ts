// Shared between the admin UI and the server: the curated, safe choices for the theme editor.

export const displayFonts = {
  "archivo-wide": { label: "Archivo Extended (standaard)", cssVar: "--font-archivo", width: 125, weights: [700, 800, 900] },
  "archivo-condensed": { label: "Archivo Condensed", cssVar: "--font-archivo", width: 62, weights: [700, 800, 900] },
  anton: { label: "Anton", cssVar: "--font-anton", width: 100, weights: [400] },
  "bebas-neue": { label: "Bebas Neue", cssVar: "--font-bebas", width: 100, weights: [400] },
  oswald: { label: "Oswald", cssVar: "--font-oswald", width: 100, weights: [500, 600, 700] },
  "barlow-condensed": { label: "Barlow Condensed", cssVar: "--font-barlow-condensed", width: 100, weights: [600, 700, 800, 900] },
} as const;

export const bodyFonts = {
  archivo: { label: "Archivo (standaard)", cssVar: "--font-archivo" },
  inter: { label: "Inter", cssVar: "--font-inter" },
  manrope: { label: "Manrope", cssVar: "--font-manrope" },
  "dm-sans": { label: "DM Sans", cssVar: "--font-dm-sans" },
  "work-sans": { label: "Work Sans", cssVar: "--font-work-sans" },
  barlow: { label: "Barlow", cssVar: "--font-barlow" },
} as const;

export type DisplayFontKey = keyof typeof displayFonts;
export type BodyFontKey = keyof typeof bodyFonts;

export const buttonShapes = {
  square: { label: "Recht (standaard)", radius: "0.125rem" },
  rounded: { label: "Afgerond", radius: "0.75rem" },
  pill: { label: "Pil (volledig rond)", radius: "9999px" },
} as const;

export const cornerStyles = {
  small: { label: "Klein (standaard)", scale: 0.3 },
  medium: { label: "Gemiddeld", scale: 0.6 },
  large: { label: "Groot", scale: 1 },
  none: { label: "Geen", scale: 0 },
} as const;

export const containerWidths = {
  narrow: { label: "Smal (1024 px)", value: "64rem" },
  normal: { label: "Normaal (1152 px, standaard)", value: "72rem" },
  wide: { label: "Breed (1280 px)", value: "80rem" },
} as const;

export const sectionSpacings = {
  compact: { label: "Compact (standaard)", mobile: "4rem", desktop: "7rem" },
  normal: { label: "Normaal", mobile: "5rem", desktop: "9rem" },
  spacious: { label: "Ruim", mobile: "6rem", desktop: "11rem" },
} as const;

export const shadowStyles = {
  none: { label: "Geen schaduw (standaard)" },
  soft: { label: "Zacht" },
} as const;

export const formStyles = {
  filled: { label: "Gevuld (standaard)" },
  outlined: { label: "Omlijnd" },
} as const;
