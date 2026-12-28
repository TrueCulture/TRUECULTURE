import "server-only";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { readMediaFile } from "@/lib/cms/media";
import { serviceSlug } from "@/lib/cms/render";
import type { Bundle, BundleService } from "@/lib/cms/types";
import { employmentLabel, regionsText } from "@/lib/cms/vacancy";
import { vacancyPlaces } from "@/lib/photo-places";

export const shareImageSize = { width: 1200, height: 630 };

const PHOTO = { width: 416, height: 520 };
// As on the site: the logo on a black bar, the rest in yellow.
const BAR = 104;
const EDGE = 60;

const dataUri = (type: string, data: Buffer) => `data:${type};base64,${data.toString("base64")}`;

type Assets = Record<"semibold" | "extrabold" | "narrow", Buffer> & Record<"wordmark" | "gorilla", string>;
let assets: Promise<Assets> | null = null;

// Fonts and brand files are read once per server instance.
function loadAssets() {
  // Literal paths, so only these files are bundled with the server code.
  assets ??= Promise.all([
    readFile(path.join(process.cwd(), "lib/og/fonts/archivo-semibold.ttf")),
    readFile(path.join(process.cwd(), "lib/og/fonts/archivo-extrabold.ttf")),
    readFile(path.join(process.cwd(), "lib/og/fonts/archivo-narrow-bold-italic.ttf")),
    readFile(path.join(process.cwd(), "public/brand/wordmark.png")),
    readFile(path.join(process.cwd(), "components/site/art/gorilla.svg")),
  ])
    .then(([semibold, extrabold, narrow, wordmark, gorilla]) => ({
      semibold,
      extrabold,
      narrow,
      wordmark: dataUri("image/png", wordmark),
      // In the tints of the mural on the site: a deeper and a lighter yellow.
      gorilla: dataUri("image/svg+xml", Buffer.from(gorilla.toString().replace('"#050505"', '"#ae5b00"').replace('"#fff"', '"#fffbaa"'))),
    }))
    .catch((error) => {
      assets = null;
      throw error;
    });
  return assets;
}

/** The photo in fotos/ that the vacancy's page shows. The path is written out here, so Next.js bundles the folder with the server code. */
async function sitePhoto(service: BundleService) {
  const folder = path.join(process.cwd(), "fotos");
  const files = await readdir(folder).catch(() => []);
  const file = files.find((name) => /\.(jpe?g|png|webp)$/.test(name) && path.parse(name).name === vacancyPlaces(serviceSlug(service)).photo);
  return file ? readFile(path.join(folder, file)) : null;
}

/** The vacancy's photo, cut to the frame around its focal point. */
async function photoOf(bundle: Bundle, service: BundleService) {
  const media = [service.seo.ogImage, service.image].map((id) => (id ? bundle.media[id] : null)).find((m) => m?.kind === "image");
  const source = media ? await readMediaFile(media.url) : await sitePhoto(service);
  if (!source) return null;
  const { focalX, focalY } = media ?? { focalX: 50, focalY: 50 };
  try {
    const meta = await sharp(source).metadata();
    if (!meta.width || !meta.height) return null;
    const scale = Math.max(PHOTO.width / meta.width, PHOTO.height / meta.height);
    const width = Math.ceil(meta.width * scale);
    const height = Math.ceil(meta.height * scale);
    const clamp = (v: number, max: number) => Math.min(Math.max(Math.round(v), 0), max);
    const left = clamp((width * focalX) / 100 - PHOTO.width / 2, width - PHOTO.width);
    const top = clamp((height * focalY) / 100 - PHOTO.height / 2, height - PHOTO.height);
    const jpeg = await sharp(source)
      .rotate()
      .resize(width, height)
      .extract({ left, top, width: PHOTO.width, height: PHOTO.height })
      .jpeg({ quality: 82 })
      .toBuffer();
    return dataUri("image/jpeg", jpeg);
  } catch {
    return null;
  }
}

/** Share image for a vacancy, like the opening of the homepage: its title and key facts on yellow, with its photo when there is one. */
export async function vacancyShareImage(bundle: Bundle, service: BundleService) {
  const [{ semibold, extrabold, narrow, wordmark, gorilla }, photo] = await Promise.all([loadAssets(), photoOf(bundle, service)]);
  const { accent, onAccent, ink } = bundle.theme.colors;

  const column = 640;
  const words = service.title.split(/\s+/);
  // The longest word must fit on one line and the whole title on two.
  const longest = Math.max(...words.map((w) => w.length), 1);
  const titleSize = Math.round(Math.max(52, Math.min(124, column / (0.54 * longest), (column * 2) / (0.6 * service.title.length))));
  const regions = regionsText(service);
  // Without a place to work it is not an opening but a step up, and a sentence about it says more than hours and pay.
  const facts = (regions ? [service.payText, employmentLabel(service.employmentType)] : [service.short]).filter(Boolean);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", backgroundColor: accent, color: onAccent, fontFamily: "Archivo", fontWeight: 600 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- drawn by the image generator, not shown in a page */}
        <img src={gorilla} width={1130} height={865} alt="" style={{ position: "absolute", top: 40, right: -90, opacity: 0.2 }} />
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element -- drawn by the image generator, not shown in a page
          <img src={photo} {...PHOTO} alt="" style={{ position: "absolute", top: BAR + 34, right: EDGE, borderRadius: 24, transform: "rotate(2deg)" }} />
        )}
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: BAR, display: "flex", alignItems: "center", padding: `0 ${EDGE}px`, backgroundColor: ink }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- drawn by the image generator, not shown in a page */}
          <img src={wordmark} width={155} height={60} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", width: column + EDGE, padding: `${BAR}px 0 0 ${EDGE}px` }}>
          {/* Words never break inside; lines only wrap between words. */}
          <div style={{ display: "flex", flexWrap: "wrap", columnGap: titleSize * 0.2, fontSize: titleSize, fontWeight: 800, lineHeight: 0.98, letterSpacing: titleSize * -0.04 }}>
            {words.map((word, i) => (
              <span key={i} style={{ whiteSpace: "nowrap" }}>
                {word}
              </span>
            ))}
          </div>
          {regions && (
            <div
              style={{
                marginTop: 26,
                padding: "3px 14px 7px",
                backgroundColor: ink,
                color: accent,
                fontFamily: "Archivo Narrow",
                fontSize: 40,
                fontStyle: "italic",
                fontWeight: 700,
                transform: "rotate(-1.5deg)",
              }}
            >
              {regions}
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", marginTop: 26, fontSize: 32, lineHeight: 1.35 }}>
            {facts.map((fact) => (
              <span key={fact}>{fact}</span>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...shareImageSize,
      fonts: [
        { name: "Archivo", data: semibold, weight: 600, style: "normal" },
        { name: "Archivo", data: extrabold, weight: 800, style: "normal" },
        { name: "Archivo Narrow", data: narrow, weight: 700, style: "italic" },
      ],
    },
  );
}
