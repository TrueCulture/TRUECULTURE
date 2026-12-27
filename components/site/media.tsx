import type { ReactNode } from "react";
import type { RenderCtx } from "@/lib/cms/render";
import { CameraIcon, PlayIcon } from "@/lib/icons";
import MobileCarousel from "./MobileCarousel";
import VideoPlayer from "./VideoPlayer";
import { asBg, bgClass, list, MediaImage, pad, SectionHeading, str, type BlockProps } from "./shared";

export type MediaKind = "photo" | "video";

const asId = (value: unknown) => (typeof value === "string" && value ? value : null);

/** Whether a media field holds an existing photo or video (and not, say, a photo in a video field). */
export function hasMedia(ctx: RenderCtx, id: unknown, kind: "image" | "video") {
  return ctx.media(asId(id))?.kind === kind;
}

/** Stands in for a photo or video that has not been added yet, so the page already shows where it goes. */
export function MediaPlaceholder({ kind, text }: { kind: MediaKind; text?: string }) {
  const Icon = kind === "video" ? PlayIcon : CameraIcon;
  return (
    <div className="absolute inset-0 flex flex-col justify-end bg-ink-2 p-5 text-paper">
      <Icon className="h-6 w-6 text-paper/60" />
      <p className="mt-3 text-sm font-semibold">{kind === "video" ? "Video volgt" : "Foto volgt"}</p>
      {text && <p className="mt-1 max-w-[24ch] text-sm leading-snug text-paper/70">{text}</p>}
    </div>
  );
}

type MediaSlotProps = {
  ctx: RenderCtx;
  /** What belongs here while the slot is still empty. */
  kind: MediaKind;
  image?: unknown;
  video?: unknown;
  /** A photo to show before the video plays; without one a still from the video itself is used. */
  poster?: unknown;
  /** Shown on the placeholder, e.g. "Het team na een werkdag". */
  text?: string;
  /** What the video is about, for the play button. */
  label?: string;
  aspect: string;
  /** Tailwind aspect classes instead of `aspect`, for a ratio that changes with the screen size. */
  aspectClass?: string;
  sizes: string;
  className?: string;
  preload?: boolean;
  /** False keeps the fallback even when placeholders are switched on. */
  allowPlaceholder?: boolean;
  fallback?: ReactNode;
};

/** A video if there is one, else a photo, else a placeholder (when the site shows them), else the fallback. */
export function MediaSlot({
  ctx,
  kind,
  image,
  video,
  poster,
  text = "",
  label = "",
  aspect,
  aspectClass,
  sizes,
  className = "",
  preload = false,
  allowPlaceholder = true,
  fallback = null,
}: MediaSlotProps) {
  const clip = ctx.media(asId(video));
  const photo = ctx.media(asId(image));
  const frame = (children: ReactNode) => (
    <div className={`relative overflow-hidden bg-ink ${aspectClass ?? ""} ${className}`} style={aspectClass ? undefined : { aspectRatio: aspect }}>
      {children}
    </div>
  );

  if (clip?.kind === "video") {
    const still = ctx.media(asId(poster));
    const posterInfo =
      still?.kind === "image"
        ? { url: still.url, position: `${still.focalX}% ${still.focalY}%` }
        : clip.posterUrl
          ? { url: clip.posterUrl, position: `${clip.focalX}% ${clip.focalY}%` }
          : null;
    return frame(
      <VideoPlayer
        src={clip.url}
        type={clip.mimeType}
        poster={posterInfo}
        label={label || clip.alt || text || "video"}
        duration={clip.duration}
        sizes={sizes}
        position={`${clip.focalX}% ${clip.focalY}%`}
      />,
    );
  }
  if (photo?.kind === "image") return frame(<MediaImage media={photo} sizes={sizes} preload={preload} />);
  if (ctx.showPlaceholders && allowPlaceholder) return frame(<MediaPlaceholder kind={kind} text={text} />);
  return <>{fallback}</>;
}

function SectionHeader({ data, dark }: { data: BlockProps["data"]; dark: boolean }) {
  if (!str(data.eyebrow) && !str(data.title) && !str(data.intro)) return null;
  return <SectionHeading eyebrow={str(data.eyebrow)} title={str(data.title)} intro={str(data.intro)} tone={dark ? "dark" : "light"} />;
}

const photoCols = (n: number) =>
  n === 1 ? "max-w-sm" : n === 2 ? "max-w-3xl sm:grid-cols-2" : n === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4";

export function PhotoStripBlock({ data, ctx, layout }: BlockProps) {
  const bg = asBg(data.background, "light");
  const dark = bg === "dark";
  const carousel = data.mobileCarousel !== false;
  const photos = list<{ image?: unknown; caption?: unknown }>(data.photos)
    .map((p) => ({ image: p.image, caption: str(p.caption), real: hasMedia(ctx, p.image, "image") }))
    .filter((p) => p.real || ctx.showPlaceholders);
  if (!photos.length) return null;

  return (
    <section className={`${bgClass[bg]} ${pad(layout.spaceTop)}`}>
      <div className="mx-auto max-w-site px-6">
        <SectionHeader data={data} dark={dark} />
        <MobileCarousel
          enabled={carousel}
          tone={dark ? "dark" : "light"}
          label={str(data.title) || "Foto's"}
          itemWidth="max-md:*:w-[min(72%,17rem)]"
          className={`mt-10 grid gap-4 md:mt-14 ${photoCols(photos.length)}`}
        >
          {photos.map((p, i) => (
            <figure key={i}>
              <MediaSlot
                ctx={ctx}
                kind="photo"
                image={p.image}
                text={p.caption}
                aspect="4/5"
                sizes="(min-width: 1024px) 288px, (min-width: 640px) 50vw, 72vw"
                className="rounded-tile"
              />
              {p.real && p.caption && <figcaption className={`mt-3 text-sm ${dark ? "text-paper/60" : "text-ink/60"}`}>{p.caption}</figcaption>}
            </figure>
          ))}
        </MobileCarousel>
      </div>
    </section>
  );
}

type Story = { video?: unknown; poster?: unknown; name?: unknown; role?: unknown; quote?: unknown; transcript?: unknown };

export function VideoStoriesBlock({ data, ctx, layout }: BlockProps) {
  const bg = asBg(data.background, "dark");
  const dark = bg === "dark";
  const carousel = data.mobileCarousel !== false;
  const stories = list<Story>(data.items)
    .map((s) => ({ ...s, name: str(s.name), role: str(s.role), quote: str(s.quote), transcript: str(s.transcript), real: hasMedia(ctx, s.video, "video") }))
    .filter((s) => s.real || ctx.showPlaceholders);
  if (!stories.length) return null;
  const muted = dark ? "text-paper/60" : "text-ink/60";

  return (
    <section className={`${bgClass[bg]} ${pad(layout.spaceTop)}`}>
      <div className="mx-auto max-w-site px-6">
        <SectionHeader data={data} dark={dark} />
        <MobileCarousel
          enabled={carousel}
          tone={dark ? "dark" : "light"}
          label={str(data.title) || "Video's"}
          itemWidth="max-md:*:w-[min(64%,15rem)]"
          className={`mt-10 grid gap-5 sm:grid-cols-2 md:mt-14 ${stories.length >= 3 ? "max-w-5xl lg:grid-cols-3" : "max-w-3xl"}`}
        >
          {stories.map((s, i) => {
            const who = [s.name, s.role].filter(Boolean).join(", ");
            return (
              <figure key={i} className="flex h-full flex-col">
                <MediaSlot
                  ctx={ctx}
                  kind="video"
                  video={s.video}
                  poster={s.poster}
                  text={s.role || s.name}
                  label={who || "een collega over het werk"}
                  aspect="9/16"
                  sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 64vw"
                  className="rounded-card"
                />
                {s.real && (s.quote || who) && (
                  <figcaption className="mt-5">
                    {s.quote && <p className={`text-lg leading-snug ${dark ? "text-paper/85" : "text-ink/80"}`}>“{s.quote}”</p>}
                    {s.name && <p className={`font-semibold ${s.quote ? "mt-3" : ""} ${dark ? "text-paper" : "text-ink"}`}>{s.name}</p>}
                    {s.role && <p className={`text-sm ${muted}`}>{s.role}</p>}
                  </figcaption>
                )}
                {s.real && s.transcript && (
                  <details className="mt-4">
                    <summary className={`cursor-pointer text-sm font-semibold underline decoration-accent decoration-2 underline-offset-4 ${dark ? "text-paper" : "text-ink"}`}>
                      Lees wat er gezegd wordt
                    </summary>
                    <p className={`mt-3 whitespace-pre-line text-sm leading-relaxed ${muted}`}>{s.transcript}</p>
                  </details>
                )}
              </figure>
            );
          })}
        </MobileCarousel>
      </div>
    </section>
  );
}
