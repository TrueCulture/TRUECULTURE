import Image from "next/image";
import type { MediaInfo } from "@/lib/cms/types";

const WORDMARK = { url: "/brand/wordmark.png", width: 760, height: 295 };

export default function Logo({ media, alt }: { media: MediaInfo | null; alt: string }) {
  const image = media ?? WORDMARK;
  // The logo is drawn at a fixed height, so its width follows from the aspect ratio. Telling the browser
  // keeps phones from downloading a version many times larger than the logo on screen.
  const shownWidth = image.height > 0 ? Math.ceil(44 * (image.width / image.height)) : 240;
  return (
    <Image
      src={image.url}
      alt={media?.alt || alt}
      width={image.width}
      height={image.height}
      sizes={`${shownWidth}px`}
      loading="eager"
      className="h-10 w-auto object-contain sm:h-11"
    />
  );
}
