import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageView from "@/components/site/PageView";
import { buildMetadata } from "@/lib/cms/metadata";
import { getLiveBundle } from "@/lib/cms/repo";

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

export default async function HomePage() {
  return <PageView {...await getHome()} />;
}
