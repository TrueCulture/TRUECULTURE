import "server-only";
import Image, { type StaticImageData } from "next/image";
import type { RenderCtx } from "@/lib/cms/render";
import { CameraIcon } from "@/lib/icons";
import { photoPlaces, type PhotoPlace } from "@/lib/photo-places";

type ImageFile = { default: StaticImageData };

const byName = (files: Record<string, ImageFile>) =>
  Object.fromEntries(Object.entries(files).map(([path, file]) => [path.replace(/^.*\/|\.\w+$/g, ""), file.default]));

// A photo in fotos/ takes over from the drawing with the same name in fotos/voorbeeld. Whole modules, because with
// `import: "default"` every file is undefined in a production build (Next.js 16.4).
const photos = byName(import.meta.glob<ImageFile>("/fotos/*.{jpg,jpeg,png,webp}", { eager: true }));
export const drawings = byName(import.meta.glob<ImageFile>("/fotos/voorbeeld/*.svg", { eager: true }));

const uploaded = (ctx: RenderCtx, id: unknown) => {
  const media = typeof id === "string" ? ctx.media(id) : null;
  return media?.kind === "image" ? media : null;
};

/** Whether there is a photo of our own for this place, uploaded in the CMS or in fotos/. */
export const hasPhoto = (ctx: RenderCtx, image: unknown, place: string) => Boolean(uploaded(ctx, image) || photos[place]);

type PhotoProps = {
  ctx: RenderCtx;
  /** A photo from the media library, which goes before the one that belongs to the place. */
  image?: unknown;
  place: string;
  /** How wide it is on screen, so phones do not download more than they need. Wider than its frame when that is
      taller than the photo and cuts off the sides. */
  sizes: string;
  /** Its proportions and corners. */
  className?: string;
  eager?: boolean;
  /** Next to text that already says who or what it shows. */
  decorative?: boolean;
  /** What the note on the drawing says; on a small photo only the camera fits. */
  note?: "full" | "short" | "icon";
};

/** One of our own photos, or a drawing with a note that a photo is still to come. */
export default function Photo({ ctx, image, place, sizes, className = "", eager = false, decorative = false, note = "full" }: PhotoProps) {
  const media = uploaded(ctx, image);
  const photo = photos[place];
  const subject = photoPlaces[place as PhotoPlace] ?? "";
  const shared = { fill: true, sizes, loading: eager ? "eager" : "lazy" } as const;
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {media ? (
        <Image {...shared} src={media.url} alt={decorative ? "" : media.alt} className="object-cover" style={{ objectPosition: `${media.focalX}% ${media.focalY}%` }} />
      ) : photo ? (
        <Image {...shared} src={photo} alt={decorative ? "" : subject} className="object-cover" />
      ) : (
        <>
          {drawings[place] && <Image {...shared} src={drawings[place]} alt="" className="object-cover" />}
          {ctx.showPlaceholders && <Pending icon={<CameraIcon className="h-4.5 w-4.5 shrink-0" />} text={note === "icon" ? "" : note === "short" || !subject ? "Foto volgt" : `Foto volgt: ${subject.toLowerCase()}`} />}
        </>
      )}
    </div>
  );
}

/** The note on a place that still waits for a photo or video. */
export function Pending({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <p className={`absolute flex items-center gap-1.5 rounded-lg bg-ink text-[0.8125rem]/5 font-medium text-paper ${text ? "bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] px-2 py-1" : "top-1.5 left-1.5 p-1"}`}>
      {icon}
      {text}
    </p>
  );
}
