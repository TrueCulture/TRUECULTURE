import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import PosterChrome from "@/components/poster/PosterChrome";
import JsonLd from "@/components/site/JsonLd";
import Sections from "@/components/site/Sections";
import { buildMetadata, organizationJsonLd } from "@/lib/cms/metadata";
import { createRenderCtx } from "@/lib/cms/render";
import { getLiveBundle } from "@/lib/cms/repo";
import { browserBarColor } from "@/lib/cms/theme-css";

// The homepage has the new look, with a menu and footer of its own. The other pages live in (site) and follow later.

async function getHome() {
  const bundle = await getLiveBundle();
  const page = bundle.pages.find((p) => p.systemKey === "home");
  if (!page) notFound();
  return { bundle, page };
}

export async function generateMetadata(): Promise<Metadata> {
  const { bundle, page } = await getHome();
  return buildMetadata(bundle, { title: page.title, seo: page.seo, path: "/", isHome: true });
}

export async function generateViewport(): Promise<Viewport> {
  const { bundle } = await getHome();
  return { themeColor: browserBarColor(bundle.theme) };
}

export default async function HomePage() {
  const { bundle, page } = await getHome();
  const ctx = createRenderCtx(bundle);
  return (
    <PosterChrome ctx={ctx}>
      <JsonLd data={organizationJsonLd(bundle)} />
      <Sections poster sections={page.sections} ctx={ctx} />
    </PosterChrome>
  );
}
