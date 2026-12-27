import "server-only";
import Image from "next/image";
import { Fragment } from "react";
import Eyebrow from "@/components/Eyebrow";
import { sanitizeRichText } from "@/lib/cms/sanitize";
import type { MediaInfo } from "@/lib/cms/types";
import type { RenderCtx } from "@/lib/cms/render";
import type { Values } from "@/lib/cms/fields";

export type Bg = "white" | "light" | "dark";
export type SpaceTop = "full" | "none" | "small";

export type BlockProps = {
  data: Values;
  ctx: RenderCtx;
  layout: { spaceTop: SpaceTop; nextBg: Bg | null; index: number };
};

export const bgClass: Record<Bg, string> = { white: "bg-paper", light: "bg-mist", dark: "bg-ink" };

export function asBg(value: unknown, fallback: Bg): Bg {
  return value === "white" || value === "light" || value === "dark" ? value : fallback;
}

export function pad(spaceTop: SpaceTop, size: "md" | "sm" = "md") {
  if (size === "sm") {
    return spaceTop === "full" ? "py-section-sm" : spaceTop === "small" ? "pt-12 pb-section-sm" : "pb-section-sm";
  }
  return spaceTop === "full" ? "py-section" : spaceTop === "small" ? "pt-12 pb-section" : "pb-section";
}

export const str = (v: unknown) => (typeof v === "string" ? v : "");
export const list = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

export function RichText({ html, className = "" }: { html: string; className?: string }) {
  const clean = sanitizeRichText(html);
  if (!clean) return null;
  return <div className={`rich ${className}`} dangerouslySetInnerHTML={{ __html: clean }} />;
}

export function Title({ title, highlight, newLine = false }: { title: string; highlight: string; newLine?: boolean }) {
  return (
    <>
      {title}
      {highlight &&
        (newLine ? (
          <span className="block text-accent">{highlight}</span>
        ) : (
          <>
            {title ? " " : ""}
            <span className="text-accent">{highlight}</span>
          </>
        ))}
    </>
  );
}

/** The heading of a section: an optional quiet line above it, the title and an optional intro. */
export function SectionHeading({
  eyebrow = "",
  title,
  intro = "",
  tone = "light",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={className}>
      {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
      {title && <h2 className={`display text-title ${eyebrow ? "mt-3" : ""} ${dark ? "text-paper" : "text-ink"}`}>{title}</h2>}
      {intro && <p className={`mt-5 max-w-xl text-lg leading-relaxed ${dark ? "text-paper/70" : "text-ink/70"}`}>{intro}</p>}
    </div>
  );
}

// How wide each capital is (in em) in the widest display face, Archivo at width 125 and weight 900,
// measured in the browser without kerning. Other display faces are narrower, so a line never overflows.
const POSTER_EM: Record<string, number> = {
  " ": 0.29, A: 0.954, B: 0.93, C: 0.939, D: 0.933, E: 0.86, F: 0.807, G: 1.012, H: 1.009, I: 0.395, J: 0.764, K: 0.988, L: 0.786,
  M: 1.178, N: 1.007, O: 1.008, P: 0.865, Q: 1.008, R: 0.943, S: 0.882, T: 0.877, U: 0.989, V: 0.938, W: 1.23, X: 0.961, Y: 0.966, Z: 0.877,
  0: 0.811, 1: 0.731, 2: 0.809, 3: 0.813, 4: 0.819, 5: 0.813, 6: 0.815, 7: 0.755, 8: 0.828, 9: 0.815,
  "€": 0.819, "+": 0.75, "?": 0.743, "!": 0.391, ".": 0.381, ",": 0.381, ":": 0.371, "-": 0.416, "&": 1.065, "'": 0.324, "’": 0.324,
};

function posterEm(text: string) {
  let em = 0;
  // Accented capitals are as wide as the letter itself; an unknown character counts as a wide one.
  for (const ch of text.toUpperCase().normalize("NFD")) em += POSTER_EM[ch] ?? (/\p{M}/u.test(ch) ? 0 : 1);
  return em;
}

/**
 * A headline set like a poster: every line is sized so that it fills the width of its column, the way
 * the lines of the logo do. The size follows from the width of the letters, so it needs no script
 * and nothing jumps after the page has loaded.
 */
export function PosterTitle({
  title,
  highlight = "",
  newLine = true,
  highlightClass = "text-accent",
  as: Tag = "h2",
  className = "",
}: {
  title: string;
  highlight?: string;
  /** Put the highlighted part on a line of its own. */
  newLine?: boolean;
  highlightClass?: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  const lines = (newLine ? [{ text: title, highlight: "" }, { text: "", highlight }] : [{ text: title, highlight }])
    .map((line) => ({ text: line.text.trim(), highlight: line.highlight.trim() }))
    .filter((line) => line.text || line.highlight);
  if (!lines.length) return null;
  return (
    <div className={`@container ${className}`}>
      <Tag className="poster">
        {lines.map((line, i) => {
          const em = posterEm([line.text, line.highlight].filter(Boolean).join(" "));
          // A long line stops shrinking at 2rem and wraps; a short one always fits and stays whole.
          const style = { fontSize: `clamp(2rem, ${(100 / (em * 1.005)).toFixed(3)}cqw, 9rem)`, whiteSpace: em <= 8.5 ? "nowrap" : undefined };
          return (
            <Fragment key={i}>
              {i > 0 && " "}
              <span className="block" style={style}>
                {line.text}
                {line.text && line.highlight ? " " : ""}
                {line.highlight && <span className={highlightClass}>{line.highlight}</span>}
              </span>
            </Fragment>
          );
        })}
      </Tag>
    </div>
  );
}

/** Tally marks, the way you count customers on a day sheet: four strokes, the fifth across them. Up to ten. */
export function Tally({ count, className = "" }: { count: number; className?: string }) {
  if (!(count >= 1 && count <= 10)) return null;
  const groups: number[] = [];
  for (let left = Math.floor(count); left > 0; left -= 5) groups.push(Math.min(5, left));
  return (
    <span aria-hidden="true" className={`flex gap-4 ${className}`}>
      {groups.map((n, g) => (
        <span key={g} className="relative flex gap-1.5">
          {Array.from({ length: Math.min(4, n) }, (_, i) => (
            <span key={i} className="h-8 w-1 bg-current" />
          ))}
          {n === 5 && <span className="absolute -inset-x-1.5 top-1/2 h-1 -translate-y-1/2 -rotate-[24deg] bg-current" />}
        </span>
      ))}
    </span>
  );
}

export function MediaImage({
  media,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  preload = false,
  fill = true,
}: {
  media: MediaInfo;
  className?: string;
  sizes?: string;
  preload?: boolean;
  fill?: boolean;
}) {
  const position = `${media.focalX}% ${media.focalY}%`;
  if (!fill) {
    return (
      <Image
        src={media.url}
        alt={media.alt}
        width={media.width}
        height={media.height}
        sizes={sizes}
        preload={preload}
        className={className}
        style={{ objectPosition: position }}
      />
    );
  }
  return (
    <Image
      src={media.url}
      alt={media.alt}
      fill
      sizes={sizes}
      preload={preload}
      className={`object-cover ${className}`}
      style={{ objectPosition: position }}
    />
  );
}
