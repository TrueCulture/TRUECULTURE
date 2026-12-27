import Image from "next/image";
import type { RenderCtx } from "@/lib/cms/render";
import { PlayIcon } from "@/lib/icons";
import { drawings, Pending } from "./Photo";
import VideoPlayer from "./VideoPlayer";

const asId = (value: unknown) => (typeof value === "string" && value ? value : null);

export const hasVideo = (ctx: RenderCtx, video: unknown) => ctx.media(asId(video))?.kind === "video";

type ClipProps = {
  ctx: RenderCtx;
  video: unknown;
  /** A photo to show before the video plays; without one a still from the video itself is used. */
  poster?: unknown;
  place: string;
  /** What the video is about, for the play button. */
  about: string;
  sizes: string;
  className?: string;
};

/** A video, or a drawing with a note that a video is still to come. */
export default function Clip({ ctx, video, poster, place, about, sizes, className = "" }: ClipProps) {
  const clip = ctx.media(asId(video));
  const still = ctx.media(asId(poster));
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {clip?.kind === "video" ? (
        <VideoPlayer
          src={clip.url}
          type={clip.mimeType}
          poster={
            still?.kind === "image"
              ? { url: still.url, position: `${still.focalX}% ${still.focalY}%` }
              : clip.posterUrl
                ? { url: clip.posterUrl, position: `${clip.focalX}% ${clip.focalY}%` }
                : null
          }
          label={about || clip.alt || "video"}
          duration={clip.duration}
          sizes={sizes}
          position={`${clip.focalX}% ${clip.focalY}%`}
        />
      ) : (
        <>
          {drawings[place] && <Image src={drawings[place]} alt="" fill sizes={sizes} className="object-cover" />}
          {ctx.showPlaceholders && <Pending icon={<PlayIcon className="h-4.5 w-4.5 shrink-0" />} text="Video volgt" />}
        </>
      )}
    </div>
  );
}
