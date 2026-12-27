import type { Metadata, Viewport } from "next";
import { siteIcons, siteUrl } from "@/lib/cms/metadata";
import { getLiveBundle } from "@/lib/cms/repo";
import { browserBarColor } from "@/lib/cms/theme-css";

export async function generateMetadata(): Promise<Metadata> {
  const bundle = await getLiveBundle();
  return {
    metadataBase: new URL(siteUrl(bundle)),
    title: bundle.settings.siteName,
    description: bundle.settings.defaultDescription,
    icons: siteIcons(bundle),
    robots: bundle.settings.allowIndexing ? undefined : { index: false, follow: false },
    // iPhones turn numbers in the text into links of their own, which breaks what React expects to find.
    formatDetection: { telephone: false, date: false, address: false, email: false },
  };
}

export async function generateViewport(): Promise<Viewport> {
  const bundle = await getLiveBundle();
  return {
    themeColor: browserBarColor(bundle.theme),
    // Edge to edge on phones with a notch, and no automatic dark version of the yellow and white.
    viewportFit: "cover",
    colorScheme: "only light",
  };
}

// Menu and footer are part of each page (see components/site/Chrome.tsx).
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return children;
}
