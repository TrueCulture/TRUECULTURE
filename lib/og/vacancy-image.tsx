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

// As on the site: the logo on a black bar, below it the yellow opening or the photo.
const BAR = 92;
const PHOTO = { width: shareImageSize.width, height: shareImageSize.height - BAR };
// WhatsApp sometimes cuts the image to a square, so all words stay within the middle 630 pixels.
const COLUMN = 590;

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

/** Share image for a vacancy: its title on its photo or, without one, its title and key facts like the opening of the homepage. */
export async function vacancyShareImage(bundle: Bundle, service: BundleService) {
  const [{ semibold, extrabold, narrow, wordmark, gorilla }, photo] = await Promise.all([loadAssets(), photoOf(bundle, service)]);
  const { accent, onAccent, ink } = bundle.theme.colors;

  const words = service.title.split(/\s+/);
  // The longest word must fit on one line and the whole title on two.
  const longest = Math.max(...words.map((w) => w.length), 1);
  const titleSize = Math.round(Math.max(52, Math.min(124, COLUMN / (0.54 * longest), (COLUMN * 2) / (0.6 * service.title.length))));
  const regions = regionsText(service);
  // Without a place to work it is not an opening but a step up, and a sentence about it says more than hours and pay.
  const facts = (regions ? [service.payText, employmentLabel(service.employmentType)] : [service.short]).filter(Boolean);

  const marker = (text: string, fontSize: number, color: string, backgroundColor: string) => (
    <div style={{ padding: "0.08em 0.35em 0.17em", backgroundColor, color, fontFamily: "Archivo Narrow", fontSize, fontStyle: "italic", fontWeight: 700, lineHeight: 1.15, whiteSpace: "nowrap", transform: "rotate(-1.5deg)" }}>
      {text}
    </div>
  );

  const image = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", backgroundColor: accent, color: onAccent, fontFamily: "Archivo", fontWeight: 600 }}>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element -- drawn by the image generator, not shown in a page
          <img src={photo} {...PHOTO} alt="" style={{ position: "absolute", top: BAR, left: 0 }} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- drawn by the image generator, not shown in a page
          <img src={gorilla} width={1130} height={865} alt="" style={{ position: "absolute", top: 40, right: -90, opacity: 0.2 }} />
        )}
        <div style={{ width: "100%", height: BAR, display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: ink }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- drawn by the image generator, not shown in a page */}
          <img src={wordmark} width={155} height={60} alt="" />
        </div>
        {photo ? (
          <div style={{ flexGrow: 1, display: "flex", alignItems: "flex-end", paddingBottom: 36 }}>
            {marker(service.title, Math.min(88, COLUMN / (0.46 * service.title.length)), onAccent, accent)}
          </div>
        ) : (
          <div style={{ flexGrow: 1, width: COLUMN, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26 }}>
            {/* Words never break inside; lines only wrap between words. */}
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", columnGap: titleSize * 0.2, fontSize: titleSize, fontWeight: 800, lineHeight: 0.98, letterSpacing: titleSize * -0.04 }}>
              {words.map((word, i) => (
                <span key={i} style={{ whiteSpace: "nowrap" }}>
                  {word}
                </span>
              ))}
            </div>
            {regions && marker(regions, 40, accent, ink)}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", fontSize: 32, lineHeight: 1.35, textAlign: "center", textWrap: "balance" }}>
              {facts.map((fact) => (
                <span key={fact}>{fact}</span>
              ))}
            </div>
          </div>
        )}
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
  // WhatsApp leaves out images over 600 kB. A photo stays far below that as a JPEG, but not as the PNG that is drawn here.
  const jpeg = await sharp(await image.arrayBuffer()).jpeg({ quality: 86, chromaSubsampling: "4:4:4" }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { ...Object.fromEntries(image.headers), "content-type": "image/jpeg" } });
}
