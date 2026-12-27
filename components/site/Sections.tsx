import { Closing, Earnings, Hero, Photos, Questions, Statement, Steps, Work } from "@/components/poster/sections";
import type { BlockType, Section } from "@/lib/cms/blocks";
import type { RenderCtx } from "@/lib/cms/render";
import { CasesBlock, ServicesDetailedBlock, TestimonialsBlock } from "./collections";
import {
  ClosingCtaBlock,
  ComparisonBlock,
  ContactDetailsBlock,
  FaqBlock,
  ImageBlock,
  ImageTextBlock,
  IntroSplitBlock,
  MarqueeBlock,
  NumberedCardsBlock,
  RichTextBlock,
  StepsBlock,
  StepsDetailedBlock,
  StorySplitBlock,
  TextCardsBlock,
  ValuesGridBlock,
} from "./content";
import { ContactHeroBlock, PageHeroBlock } from "./heroes";
import { hasMedia, VideoStoriesBlock } from "./media";
import { asBg, list, type BlockProps, type Bg, type SpaceTop } from "./shared";

const renderers: Record<BlockType, (props: BlockProps) => React.ReactNode> = {
  hero: Hero,
  earnings: Earnings,
  statement: Statement,
  pageHero: PageHeroBlock,
  marquee: MarqueeBlock,
  introSplit: IntroSplitBlock,
  servicesOverview: Work,
  servicesDetailed: ServicesDetailedBlock,
  comparison: ComparisonBlock,
  steps: StepsBlock,
  stepsDetailed: StepsDetailedBlock,
  cases: CasesBlock,
  faq: FaqBlock,
  closingCta: ClosingCtaBlock,
  storySplit: StorySplitBlock,
  valuesGrid: ValuesGridBlock,
  contactHero: ContactHeroBlock,
  numberedCards: NumberedCardsBlock,
  textCards: TextCardsBlock,
  richText: RichTextBlock,
  imageText: ImageTextBlock,
  image: ImageBlock,
  testimonials: TestimonialsBlock,
  contactDetails: ContactDetailsBlock,
  photoStrip: Photos,
  videoStories: VideoStoriesBlock,
};

// The homepage has the new look. These blocks also appear on pages that still have the old one.
const posterRenderers: Partial<typeof renderers> = { steps: Steps, faq: Questions, closingCta: Closing };

/** The background colour a section starts with, used to avoid double spacing between equal sections. */
function backgroundOf(section: Section, poster: boolean): Bg {
  if (poster && section.type === "faq") return "white";
  switch (section.type) {
    case "hero":
    case "earnings":
    case "statement":
    case "pageHero":
    case "closingCta":
    case "contactHero":
      return "dark";
    case "introSplit":
    case "servicesDetailed":
    case "stepsDetailed":
    case "storySplit":
    case "textCards":
      return "light";
    case "servicesOverview":
    case "steps":
    case "cases":
    case "valuesGrid":
    case "photoStrip":
      return "white";
    case "marquee":
    case "faq":
    case "numberedCards":
    case "contactDetails":
      return asBg(section.data.background, "light");
    case "videoStories":
      return asBg(section.data.background, "dark");
    default:
      return asBg(section.data.background, "white");
  }
}

function hasContent(section: Section, ctx: RenderCtx) {
  if (section.type === "testimonials") return ctx.bundle.testimonials.length > 0;
  if (section.type === "image") return Boolean(ctx.media(section.data.image as string | null));
  // Photo and video rows without any real media only show while placeholders are switched on.
  if (section.type === "photoStrip") {
    const photos = list<{ image?: unknown }>(section.data.photos);
    return photos.some((p) => hasMedia(ctx, p.image, "image")) || (ctx.showPlaceholders && photos.length > 0);
  }
  if (section.type === "videoStories") {
    const items = list<{ video?: unknown }>(section.data.items);
    return items.some((v) => hasMedia(ctx, v.video, "video")) || (ctx.showPlaceholders && items.length > 0);
  }
  return true;
}

type SectionsProps = {
  sections: Section[];
  ctx: RenderCtx;
  /** The new look, for pages inside PosterChrome. */
  poster?: boolean;
};

export default function Sections({ sections, ctx, poster = false }: SectionsProps) {
  const visible = sections.filter((s) => !s.hidden && hasContent(s, ctx));
  return (
    <>
      {visible.map((section, i) => {
        const prev = visible[i - 1];
        const next = visible[i + 1];
        const bg = backgroundOf(section, poster);
        const sameAsPrev = prev && backgroundOf(prev, poster) === bg;
        let spaceTop: SpaceTop = "full";
        if (sameAsPrev && prev.type === "marquee") spaceTop = "small";
        else if (sameAsPrev && bg !== "dark") spaceTop = "none";
        const Render = (poster && posterRenderers[section.type]) || renderers[section.type];
        return (
          <Render
            key={section.id}
            data={section.data}
            ctx={ctx}
            layout={{ spaceTop, nextBg: next ? backgroundOf(next, poster) : null, index: i }}
          />
        );
      })}
    </>
  );
}
