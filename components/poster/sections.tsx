import Image from "next/image";
import { FaqJsonLd, type FaqItem } from "@/components/Faq";
import { hasMedia, MediaSlot } from "@/components/site/media";
import { list, MediaImage, RichText, str, type BlockProps } from "@/components/site/shared";
import type { CtaValue } from "@/lib/cms/fields";
import { serviceSlug, type RenderCtx } from "@/lib/cms/render";
import { sanitizeRichText } from "@/lib/cms/sanitize";
import { ArrowRightIcon, PlusIcon, WhatsAppIcon } from "@/lib/icons";
import { whatsappHref } from "@/lib/whatsapp";
import events from "./art/events.svg";
import gorilla from "./art/gorilla.svg";
import promotor from "./art/promotor.svg";
import skyline from "./art/skyline.svg";
import straatwerving from "./art/straatwerving.svg";
import { buttons, contactWays, FitLine, SmartLink, textLink, wrap } from "./ui";

// Sections on the same white follow each other without a double gap.
const whiteRoom = ({ layout }: BlockProps) => `bg-paper text-ink pb-16 lg:pb-30 ${layout.spaceTop === "none" ? "" : "pt-16 lg:pt-30"}`;

const Arrow = () => <ArrowRightIcon className="h-5 w-5 shrink-0 stroke-[2.5]" />;

export function Hero({ data, ctx }: BlockProps) {
  const apply = data.primaryCta as CtaValue;
  const applyHref = ctx.href(apply?.link);
  const promises = list<string>(data.trustPoints).filter(Boolean);
  return (
    <section className="clip relative bg-accent text-on-accent">
      <div className={wrap}>
        <div className="relative z-10 pt-6 md:w-[min(47.25vw,42.5rem)] md:pt-10 md:pb-[18vw] xl:min-h-[48.75rem] xl:pt-18 xl:pb-44">
          {str(data.eyebrow) && <p className="text-[0.9375rem]/5 font-semibold xl:text-lg/7">{str(data.eyebrow)}</p>}
          <h1 className="@container mt-4 xl:mt-6">
            <FitLine className="leading-[0.76]">{str(data.title)}</FitLine>{" "}
            {str(data.highlight) && <FitLine className="mt-[0.12em] -ml-[0.06em] leading-[0.8]">{str(data.highlight)}</FitLine>}
          </h1>
          {str(data.intro) && <p className="lead mt-4 max-w-[33em] xl:mt-7">{str(data.intro)}</p>}
          <div data-actions className="mt-5 grid grid-cols-2 gap-2 lg:flex lg:*:px-4 xl:mt-8 xl:gap-3 xl:*:px-6">
            {applyHref && (
              <SmartLink href={applyHref} className={`${buttons.ink} col-span-2`}>
                {apply.label}
              </SmartLink>
            )}
            {contactWays(ctx).map(({ verb, href, Icon }) => (
              <SmartLink key={verb} href={href} className={buttons.outline}>
                <Icon className="h-5 w-5 shrink-0" />
                {verb} ons
              </SmartLink>
            ))}
          </div>
          {promises.length > 0 && <p className="mt-3.5 text-[0.9375rem]/5.5 font-medium xl:mt-5 xl:text-[1.0625rem]">{promises.join(". ")}.</p>}
        </div>
      </div>
      <div aria-hidden="true" className="scene mt-5 md:mt-0">
        <Image src={gorilla} alt="" loading="eager" className="scene-gorilla" />
        <div className="scene-ground" />
        <Image src={skyline} alt="" loading="eager" className="scene-skyline" />
      </div>
    </section>
  );
}

// Four strokes of chalk, each drawn a little differently.
const strokes = [
  "M25 9L46 0L26 141L0 150Z",
  "M79 2L99 8L79 149L54 139Z",
  "M132 11L154 3L131 138L107 146Z",
  "M186 0L207 7L185 147L161 141Z",
];

function Tally({ count }: { count: number }) {
  return (
    <svg viewBox={`0 0 ${54 * count - 8} 150`} aria-hidden="true" className="tally h-22 w-auto fill-accent xl:h-37.5">
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(${216 * Math.floor(i / 4)})`}>
          <path d={strokes[i % 4]} style={{ "--i": i } as React.CSSProperties} />
        </g>
      ))}
    </svg>
  );
}

export function Earnings({ data, ctx }: BlockProps) {
  const customers = Math.max(1, Number(data.customers) || 1);
  const chat = str(data.chatLabel) && whatsappHref(ctx.bundle.settings.contact.whatsapp, str(data.chatMessage));
  return (
    <section className="on-ink pt-12 pb-16 lg:pt-22 lg:pb-30">
      <div className={`${wrap} lg:grid lg:grid-cols-[5fr_7fr] lg:gap-x-20`}>
        <div>
          <h2 className="head-2">{str(data.title)}</h2>
          <p className="lead mt-4 text-stone-300 lg:mt-6">{str(data.intro)}</p>
        </div>
        <div className="@container mt-10 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
          <div className="border-b-4 pb-3.5 text-[1.625rem]/8 font-extrabold font-stretch-expanded tracking-tight xl:border-b-6 xl:pb-5 xl:text-5xl/14">
            <p>{str(data.baseLabel)}</p>
            <div className="mt-3.5 flex items-end justify-between gap-4 xl:mt-5">
              <p>+ {str(data.extraLabel)}</p>
              <Tally count={customers} />
            </div>
          </div>
          <p className="pt-6 text-accent xl:pt-9">
            <FitLine className="leading-[0.74]">{str(data.total)}</FitLine>
          </p>
          <p className="lead mt-5 font-semibold xl:mt-7">
            op een dag met {customers} {customers === 1 ? "klant" : "klanten"}
          </p>
        </div>
        <div className="mt-8 lg:mt-12 lg:self-end">
          <p className="text-[0.9375rem]/5.5 text-stone-400 lg:text-base/6">{str(data.note)}</p>
          {chat && (
            <SmartLink href={chat} className={`${textLink} mt-4`}>
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              {str(data.chatLabel)}
            </SmartLink>
          )}
        </div>
      </div>
    </section>
  );
}

type Service = RenderCtx["bundle"]["services"][number];

// A drawing per kind of work, for as long as a vacancy has no photo of its own.
function drawing(service: Service) {
  const slug = serviceSlug(service);
  return slug.startsWith("event") ? events : slug.startsWith("straat") ? straatwerving : promotor;
}

function Place({ service, ctx, wide }: { service: Service; ctx: RenderCtx; wide: boolean }) {
  const photo = ctx.media(service.image);
  const sizes = wide ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 50vw, 100vw";
  return (
    <article className={`group relative ${wide ? "lg:col-span-2 lg:grid lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-10" : ""}`}>
      <div className="relative aspect-[640/330] overflow-hidden bg-accent">
        {photo?.kind === "image" ? <MediaImage media={photo} sizes={sizes} /> : <Image src={drawing(service)} alt="" fill />}
      </div>
      <div className={wide ? "mt-4 lg:mt-0" : "mt-4 lg:mt-5"}>
        <h3 className="head-3">
          <SmartLink
            href={ctx.serviceDetailHref(service)}
            className="decoration-accent decoration-4 underline-offset-[6px] group-hover:underline after:absolute after:inset-0"
          >
            {service.title}
          </SmartLink>
        </h3>
        <p className="mt-1.5 text-stone-600">{service.short}</p>
        <p aria-hidden="true" className="mt-3 flex items-center gap-2 font-bold">
          Bekijk vacature <Arrow />
        </p>
      </div>
    </article>
  );
}

export function Work(props: BlockProps) {
  const { data, ctx } = props;
  // A vacancy without a place to work is a step up for colleagues, not an opening.
  const openings = ctx.bundle.services.filter((s) => s.locations.length > 0);
  const stepsUp = ctx.bundle.services.filter((s) => s.locations.length === 0);
  return (
    <section className={whiteRoom(props)}>
      <div className={wrap}>
        <div className="lg:grid lg:grid-cols-2 lg:items-end lg:gap-20">
          <h2 className="head-2">{str(data.title)}</h2>
          <p className="lead mt-4 lg:mt-0">{str(data.intro)}</p>
        </div>
        <div className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-16">
          {openings.map((service, i) => (
            <Place key={service.id} service={service} ctx={ctx} wide={i === 0} />
          ))}
        </div>
        {stepsUp.map((service) => (
          <article
            key={service.id}
            className="mt-10 border-t-3 border-ink pt-5 lg:mt-16 lg:grid lg:grid-cols-[4fr_6fr_auto] lg:items-baseline lg:gap-8 lg:pt-7"
          >
            <h3 className="head-3">En daarna: {service.title.toLowerCase()}</h3>
            <p className="mt-1.5 text-stone-600 lg:mt-0">{service.short}</p>
            <SmartLink href={ctx.serviceDetailHref(service)} className={`${textLink} mt-1 lg:mt-0`}>
              Meer over {service.title.toLowerCase()}
            </SmartLink>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Photos(props: BlockProps) {
  const { data, ctx } = props;
  const photos = list<{ image?: unknown; caption?: unknown }>(data.photos)
    .map(({ image, caption }) => ({ image, caption: str(caption), real: hasMedia(ctx, image, "image") }))
    .filter((photo) => photo.real || ctx.showPlaceholders);
  return (
    <section className={whiteRoom(props)}>
      <div className={wrap}>
        <h2 className="head-2">{str(data.title)}</h2>
        {str(data.intro) && <p className="lead mt-4">{str(data.intro)}</p>}
      </div>
      {/* On phones a row to swipe through, from edge to edge; the next photo peeks in at the side. */}
      <ul className="mx-auto mt-8 flex max-w-[90rem] snap-x scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible lg:mt-16 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none lg:gap-8 lg:px-12">
        {photos.map((photo, i) => (
          <li key={i} className="w-[78vw] shrink-0 snap-start sm:w-auto">
            <MediaSlot ctx={ctx} kind="photo" image={photo.image} text={photo.caption} aspect="4/5" sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 78vw" />
            {photo.real && photo.caption && <p className="mt-3 text-[0.9375rem]/5.5 text-stone-600">{photo.caption}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Statement({ data }: BlockProps) {
  return (
    <section className="on-ink py-18 lg:py-34">
      <div className={wrap}>
        <div
          className="statement max-w-[21em] text-[1.75rem]/10 font-semibold font-stretch-[106%] tracking-[-0.015em] lg:text-[3rem]/17 xl:text-[3.5rem]/19"
          dangerouslySetInnerHTML={{ __html: sanitizeRichText(str(data.text)) }}
        />
      </div>
    </section>
  );
}

export function Steps(props: BlockProps) {
  const { data, ctx } = props;
  const more = data.cta as CtaValue;
  const moreHref = ctx.href(more?.link);
  return (
    <section className={whiteRoom(props)}>
      <div className={wrap}>
        <h2 className="head-2">{str(data.title)}</h2>
        <ol className="route mt-9 lg:mt-16 lg:grid lg:auto-cols-fr lg:grid-flow-col lg:grid-rows-[auto_auto]">
          {list<{ title?: unknown; description?: unknown }>(data.items).map((step, i) => (
            <li key={i} className="lg:row-span-2 lg:grid lg:grid-rows-subgrid">
              <h3 className="head-3 text-balance">{str(step.title)}</h3>
              <p className="mt-1.5 text-stone-600">{str(step.description)}</p>
            </li>
          ))}
        </ol>
        {moreHref && (
          <SmartLink href={moreHref} className={`${textLink} mt-6 lg:mt-10`}>
            {more.label} <Arrow />
          </SmartLink>
        )}
      </div>
    </section>
  );
}

export function Questions(props: BlockProps) {
  const { data, ctx } = props;
  const items = list<FaqItem>(data.items);
  return (
    <section className={whiteRoom(props)}>
      <div className={`${wrap} lg:grid lg:grid-cols-[4fr_8fr] lg:gap-16`}>
        <div>
          <h2 className="head-2">{str(data.title)}</h2>
          <RichText html={str(data.text)} className="mt-4 text-stone-600 [&_a]:text-ink" />
          <div className="mt-2 flex gap-7">
            {contactWays(ctx).map(({ verb, href, Icon }) => (
              <SmartLink key={verb} href={href} className={textLink}>
                <Icon className="h-5 w-5 shrink-0" />
                {verb} ons
              </SmartLink>
            ))}
          </div>
        </div>
        <div className="mt-8 border-t-3 border-ink lg:mt-0">
          {items.map((item, i) => (
            <details key={i} className="group border-b border-stone-300">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4.5 text-lg/6.5 font-semibold lg:py-5.5 lg:text-[1.3125rem]/7 [&::-webkit-details-marker]:hidden">
                {item.question}
                <PlusIcon className="h-6.5 w-6.5 shrink-0 stroke-[2.5] transition-transform duration-200 group-open:rotate-45 lg:h-7 lg:w-7" />
              </summary>
              <p className="max-w-[42em] pb-5 whitespace-pre-line text-stone-600 lg:pb-6">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
      <FaqJsonLd items={items} />
    </section>
  );
}

export function Closing({ data, ctx }: BlockProps) {
  const apply = data.cta as CtaValue;
  const applyHref = ctx.href(apply?.link);
  const row = "flex min-h-18 items-center justify-between gap-4 rounded-sm border-2 border-ink px-5 py-3 text-xl/7 font-bold transition-colors duration-150 lg:min-h-22 lg:px-7 lg:text-2xl";
  return (
    <section className="clip relative bg-accent pt-16 pb-44 text-on-accent lg:pt-30 lg:pb-30">
      <div className={`${wrap} relative z-10 lg:grid lg:grid-cols-2 lg:gap-20`}>
        <h2 className="text-[2.75rem]/11 font-black font-stretch-expanded tracking-[-0.03em] text-balance lg:text-6xl/15 xl:text-[5.5rem]/21">
          {[data.title, data.highlight].map(str).filter(Boolean).join(" ")}
        </h2>
        <div>
          {/* The spaces inside a phone number do not break. */}
          {str(data.text) && <p className="lead mt-4 lg:mt-0">{str(data.text).replace(/(\d) (?=\d)/g, "$1\u00a0")}</p>}
          <div data-actions className="mt-7 grid gap-2 lg:mt-8 lg:gap-3">
            {applyHref && (
              <SmartLink href={applyHref} className={`${row} bg-ink text-paper hover:bg-stone-800 active:bg-stone-800`}>
                {apply.label} <ArrowRightIcon className="h-6.5 w-6.5 shrink-0 stroke-[2.5]" />
              </SmartLink>
            )}
            {contactWays(ctx).map(({ verb, href, Icon }) => (
              <SmartLink key={verb} href={href} className={`${row} hover:bg-ink hover:text-paper active:bg-ink active:text-paper`}>
                {verb} ons <Icon className="h-6.5 w-6.5 shrink-0" />
              </SmartLink>
            ))}
          </div>
        </div>
      </div>
      {/* The gorilla looks over the edge of the footer. */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32 overflow-hidden lg:h-57.5">
        <Image src={gorilla} alt="" className="absolute top-0 left-5 w-80 max-w-none lg:left-10 lg:w-140" />
      </div>
    </section>
  );
}
