import type { Theme } from "./documents";
import { seedTheme } from "./seed";

const HEX = /^#[0-9a-fA-F]{6}$/;

function themeColor(theme: Theme, key: keyof Theme["colors"]): string {
  return HEX.test(theme.colors?.[key] ?? "") ? theme.colors[key] : seedTheme().colors[key];
}

/** The page background, which phone browsers use to colour their address bar. */
export function browserBarColor(theme: Theme): string {
  return themeColor(theme, "ink");
}

/**
 * Turns the (already validated) theme into CSS custom properties. Every value is
 * re-checked here so no stored value can ever inject arbitrary CSS.
 */
export function themeToCss(theme: Theme): string {
  const vars = {
    "--tc-ink": "ink",
    "--tc-paper": "paper",
    "--tc-mist": "mist",
    "--tc-accent": "accent",
    "--tc-accent-hover": "accentHover",
    "--tc-on-accent": "onAccent",
  } as const;
  return `:root{${Object.entries(vars)
    .map(([name, key]) => `${name}:${themeColor(theme, key)}`)
    .join(";")}}`;
}

/** WCAG contrast ratio between two hex colours, used for warnings in the theme editor. */
export function contrastRatio(a: string, b: string) {
  const lum = (hex: string) => {
    const [r, g, b2] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b2);
  };
  if (!HEX.test(a) || !HEX.test(b)) return 21;
  const [l1, l2] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}
