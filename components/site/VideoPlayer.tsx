"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { PlayIcon } from "@/lib/icons";

type VideoPlayerProps = {
  src: string;
  type: string;
  /** Shown until the video plays. */
  poster: { url: string; position: string } | null;
  /** What the video is about, for the play button. */
  label: string;
  duration: number | null;
  sizes: string;
  position: string;
};

const formatDuration = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, "0")}`;

/**
 * Shows a still with a play button and loads nothing of the video itself until the visitor presses play,
 * so a page with several videos stays as light as a page with photos. Only one video plays at a time.
 */
export default function VideoPlayer({ src, type, poster, label, duration, sizes, position }: VideoPlayerProps) {
  const video = useRef<HTMLVideoElement>(null);
  const still = useRef<HTMLImageElement>(null);
  const [started, setStarted] = useState(false);
  const [posterSrc, setPosterSrc] = useState<string | undefined>(undefined);

  const start = () => {
    const el = video.current;
    if (!el) return;
    // The still is already loaded, so the video shows it instead of a black frame while it buffers.
    setPosterSrc(still.current?.currentSrc || undefined);
    setStarted(true);
    // Called inside the tap itself, so phones allow playing with sound.
    el.play().catch(() => {});
    el.focus({ preventScroll: true });
  };

  return (
    <>
      <video
        ref={video}
        className="absolute inset-0 h-full w-full bg-ink object-cover"
        style={{ objectPosition: position }}
        controls={started}
        playsInline
        preload="none"
        poster={posterSrc}
        tabIndex={started ? undefined : -1}
        aria-hidden={started ? undefined : true}
        onPlay={(e) => {
          for (const other of document.querySelectorAll("video")) if (other !== e.currentTarget) other.pause();
        }}
      >
        <source src={src} type={type === "video/quicktime" ? "video/mp4" : type} />
      </video>
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={`Speel de video af: ${label}`}
          className="absolute inset-0 flex items-center justify-center overflow-hidden bg-stone-800 focus-visible:-outline-offset-4!"
        >
          {poster && <Image ref={still} src={poster.url} alt="" fill sizes={sizes} className="object-cover" style={{ objectPosition: poster.position }} />}
          <span aria-hidden="true" className="relative flex h-16 w-16 items-center justify-center rounded-full bg-accent text-on-accent">
            <PlayIcon className="ml-1 h-7 w-7 fill-current" />
          </span>
          {duration ? (
            <span aria-hidden="true" className="absolute right-2.5 bottom-2.5 rounded-lg bg-ink px-2 py-1 text-[0.8125rem]/5 font-medium text-paper tabular-nums">
              {formatDuration(duration)}
            </span>
          ) : null}
        </button>
      )}
    </>
  );
}
