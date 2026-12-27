import type { BlockType, Section } from "@/lib/cms/blocks";
import type { RenderCtx } from "@/lib/cms/render";
import { Closing, Earnings, Hero, Photos, Questions, shownPhotos, shownStories, Statement, Steps, VideoStories, Work } from "./home-blocks";
import {
  Cases,
  ContactDetails,
  ContactHero,
  ImageBlock,
  ImageText,
  PageHero,
  PointsRow,
  ProseBlock,
  ServicesDetailed,
  shownCases,
  shownPeople,
  StepsDetailed,
  Story,
  Team,
  Testimonials,
  TextSections,
  Values,
  waitsForVideo,
} from "./page-blocks";
import type { BlockProps } from "./shared";

const renderers: Record<BlockType, (props: BlockProps) => React.ReactNode> = {
  hero: Hero,
  earnings: Earnings,
  statement: Statement,
  pageHero: PageHero,
  servicesOverview: Work,
  servicesDetailed: ServicesDetailed,
  steps: Steps,
  stepsDetailed: StepsDetailed,
  cases: Cases,
  faq: Questions,
  closingCta: Closing,
  storySplit: Story,
  valuesGrid: Values,
  team: Team,
  contactHero: ContactHero,
  numberedCards: PointsRow,
  textCards: TextSections,
  richText: ProseBlock,
  imageText: ImageText,
  image: ImageBlock,
  photoStrip: Photos,
  videoStories: VideoStories,
  testimonials: Testimonials,
  contactDetails: ContactDetails,
};

/** The ground a block is on: two in a row on the same ground share the room between them. */
function groundOf({ type, data }: Section) {
  if (type === "hero" || type === "closingCta") return "yellow";
  if (type === "earnings" || type === "statement" || type === "valuesGrid" || data.background === "dark") return "dark";
  return "light";
}

/** Blocks that are filled from elsewhere, or with photos and videos, disappear while they have nothing to show. */
function hasContent({ type, data }: Section, ctx: RenderCtx) {
  if (type === "testimonials") return ctx.bundle.testimonials.length > 0;
  if (type === "cases") return shownCases(data, ctx).length > 0;
  if (type === "image") return Boolean(ctx.media(data.image as string | null));
  if (type === "photoStrip") return shownPhotos(data, ctx).length > 0;
  if (type === "videoStories") return shownStories(data, ctx).length > 0;
  if (type === "team") return shownPeople(data, ctx).length > 0;
  if (type === "imageText") return ctx.showPlaceholders || !waitsForVideo(data, ctx);
  return true;
}

export default function Sections({ sections, ctx }: { sections: Section[]; ctx: RenderCtx }) {
  const visible = sections.filter((s) => !s.hidden && hasContent(s, ctx));
  return visible.map((section, i) => {
    const Render = renderers[section.type];
    const joined = i > 0 && groundOf(visible[i - 1]) === groundOf(section);
    return <Render key={section.id} data={section.data} ctx={ctx} first={i === 0} joined={joined} />;
  });
}
