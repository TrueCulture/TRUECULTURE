import "server-only";
import type { Values } from "@/lib/cms/fields";
import type { RenderCtx } from "@/lib/cms/render";
import { sanitizeRichText } from "@/lib/cms/sanitize";

export type BlockProps = {
  data: Values;
  ctx: RenderCtx;
  /** The first block of a page carries its main heading. */
  first: boolean;
  /** The block above is on the same ground and already left the room between the two. */
  joined: boolean;
};

/** The room above and below a block. */
export const room = (joined: boolean) => `pb-18 lg:pb-32 ${joined ? "" : "pt-18 lg:pt-32"}`;

/** Blocks that can be light or black; the page itself is light. */
export const ground = (background: unknown) => (background === "dark" ? "on-ink" : "");

export const str = (v: unknown) => (typeof v === "string" ? v : "");
export const list = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

/** Whether a block has a photo: one of its own, or the one that belongs to a place in the photo list. */
export const hasFrame = (data: { image?: unknown; place?: unknown }) => Boolean(data.image) || str(data.place) !== "";

export function RichText({ html, className = "" }: { html: string; className?: string }) {
  const clean = sanitizeRichText(html);
  if (!clean) return null;
  return <div className={`rich ${className}`} dangerouslySetInnerHTML={{ __html: clean }} />;
}
