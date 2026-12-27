import Image from "next/image";
import { Fragment, type CSSProperties } from "react";
import type { CtaValue } from "@/lib/cms/fields";
import { serviceSlug, type RenderCtx } from "@/lib/cms/render";
import { sanitizeRichText } from "@/lib/cms/sanitize";
import { PlusIcon, WhatsAppIcon } from "@/lib/icons";
import { vacancyPlaces } from "@/lib/photo-places";
import { whatsappHref } from "@/lib/whatsapp";
import { textIcon } from "./buttons";
import gorilla from "./art/gorilla.svg";
import Clip, { hasVideo } from "./Clip";
import JsonLd from "./JsonLd";
import Photo, { hasPhoto } from "./Photo";
import { ground, hasFrame, list, RichText, room, str, type BlockProps } from "./shared";
import { Actions, Arrow, contactWays, Heading, Lookout, SmartLink, Tally, textLink, wrap } from "./ui";

// Who stands where, and how tall: the share of the row a photo fills. Phones have room for the two next to the
// gorilla and a bit of the next one.
const left = [
  { place: "portret-7", tall: 60 },
  { place: "portret-3", tall: 76 },
  { place: "portret-4", tall: 66 },
  { place: "portret-2", tall: 86 },
];
const right = [
  { place: "portret-5", tall: 82 },
  { place: "portret-6", tall: 68 },
  { place: "portret-1", tall: 78 },
  { place: "portret-8", tall: 62 },
];

function LineUp({ ctx }: { ctx: RenderCtx }) {
  const person = ({ place, tall }: (typeof left)[number], away: number) => (
    <div key={place} className={away > 1 ? "max-md:hidden" : ""} style={{ height: `${tall}%`, "--wait": `${away * 70}ms` } as CSSProperties}>
      <Photo ctx={ctx} place={place} sizes="(min-width: 768px) 18vw, 33vw" className="h-full rounded-[inherit]" note="icon" eager={away < 2} decorative />
    </div>
  );
  return (
    <div aria-hidden="true" className="line-up md:order-last">
      {left.map((who, i) => person(who, left.length - 1 - i))}
      <div className="gorilla">
        <Image src={gorilla} alt="" loading="eager" style={{ "--wait": "220ms" } as CSSProperties} />
      </div>
      {right.map((who, i) => person(who, i))}
    </div>
  );
}

export function Hero({ data, ctx }: BlockProps) {
  const [title, highlight] = [str(data.title), str(data.highlight)];
  const apply = data.primaryCta as CtaValue;
  const promises = list<string>(data.trustPoints).filter(Boolean);
  // The first sentence is part of the headline and the last one stands below the buttons. What is in between, the
  // hourly wage and the commission, is what the next section is about.
  const sentences = str(data.intro).split(/(?<=[.!?])\s+/).filter(Boolean);
  return (
    <section className="opening on-accent flex flex-col text-center" style={{ "--letters": Math.max(title.length, highlight.length, 1) } as CSSProperties}>
      <div className="px-(--edge) pt-3 pb-2 md:pt-10 md:pb-0">
        {str(data.eyebrow) && <p className="text-[0.9375rem]/5 font-semibold md:text-lg/7">{str(data.eyebrow)}</p>}
        <h1 className="mt-1.5 text-[length:var(--size)]/[0.86] font-extrabold tracking-[-0.045em] text-balance md:mt-3">
          <span className="max-md:block">{title}</span> <span className="max-md:block">{highlight}</span>
        </h1>
        {sentences[0] && <p className="marker mt-4.5 text-[min(1.5rem,6.4vw)]/7 md:mt-6 md:text-4xl/11">{sentences[0].replace(/\.$/, "")}</p>}
      </div>
      {/* On wide screens the team stands below the buttons, on the edge of the black that follows. */}
      <LineUp ctx={ctx} />
      <div className="px-(--edge) pt-3 max-md:on-ink md:pt-8 md:pb-9">
        <Actions ctx={ctx} label={apply?.label} href={ctx.href(apply?.link)} />
        <div className="mt-6 md:mt-5 md:flex md:justify-center md:gap-2">
          {promises.length > 0 && (
            <p className="font-semibold max-md:text-lg/7">
              {promises.map((promise) => (
                <span key={promise} className="max-md:block">
                  {promise}.{" "}
                </span>
              ))}
            </p>
          )}
          {sentences.length > 1 && <p className="text-(--soft) max-md:mt-2">{sentences.at(-1)}</p>}
        </div>
      </div>
    </section>
  );
}

export function Earnings({ data, ctx }: BlockProps) {
  const customers = Math.max(1, Number(data.customers) || 1);
  const chat = str(data.chatLabel) && whatsappHref(ctx.bundle.settings.contact.whatsapp, str(data.chatMessage));
  return (
    <section className="on-ink pt-14 pb-18 lg:pt-24 lg:pb-32">
      <div className={wrap}>
        <div className="mx-auto max-w-[42rem] text-center">
          <Heading title={str(data.title)} highlight={str(data.highlight)} />
          <p className="lead mt-4 text-(--soft) lg:mt-6">{str(data.intro)}</p>
        </div>
        <div className="relative mt-9 lg:mt-14">
          <Photo ctx={ctx} image={data.image} place={str(data.place)} sizes="(min-width: 1312px) 1200px, 100vw" className="aspect-[4/3] rounded-photo max-md:[&>p]:top-2.5 max-md:[&>p]:bottom-auto md:aspect-[2/1]" />
          {/* The sum on a slip of paper that lies on the photo. On phones it covers the bottom, and the note with it. */}
          <div className="relative mx-auto -mt-20 w-[18rem] -rotate-2 bg-paper p-6 pt-5 text-ink md:absolute md:right-[7%] md:-bottom-14 md:mt-0 md:w-88 md:p-8 md:pt-7">
            <p className="head-3">{str(data.baseLabel)}</p>
            <div className="mt-1 flex items-end justify-between gap-4 border-b-3 border-ink pb-4">
              <p className="head-3">+ {str(data.extraLabel)}</p>
              <Tally count={customers} />
            </div>
            <p className="mt-4 text-[4.75rem]/[0.9] font-extrabold tracking-[-0.045em] md:text-8xl/[0.9]">{str(data.total)}</p>
            <p className="mt-2 font-semibold">
              op een dag met {customers} {customers === 1 ? "klant" : "klanten"}
            </p>
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-[34rem] text-center md:mx-0 md:mt-10 md:text-left">
          <p className="text-(--soft)">{str(data.note)}</p>
          {chat && (
            <SmartLink href={chat} className={`${textLink} mt-3`}>
              <WhatsAppIcon className={textIcon} />
              {str(data.chatLabel)}
            </SmartLink>
          )}
        </div>
      </div>
    </section>
  );
}

export function Work({ data, ctx, joined }: BlockProps) {
  const { services } = ctx.bundle;
  // A vacancy without a place to work is a step up for colleagues, not an opening.
  const openings = services.filter((s) => s.locations.length > 0);
  const stepsUp = services.filter((s) => s.locations.length === 0);
  return (
    <section className={room(joined)}>
      <div className={wrap}>
        <div className="mx-auto max-w-[42rem] text-center">
          <Heading title={str(data.title)} />
          <p className="lead mt-4 text-(--soft) lg:mt-6">{str(data.intro)}</p>
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6 lg:mt-16">
          {openings.map((service) => (
            <VacancyTile key={service.id} service={service} ctx={ctx} />
          ))}
        </div>
        {stepsUp.map((service) => (
          <article key={service.id} className="group relative mt-10 md:mt-20 md:grid md:grid-cols-12 md:items-center md:gap-6 lg:gap-14">
            <Photo ctx={ctx} image={service.image} place={vacancyPlaces(serviceSlug(service)).photo} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[4/3] rounded-photo md:col-span-7 md:aspect-[16/9]" decorative />
            <div className="mt-4 md:col-span-5 md:mt-0">
              <h3 className="head-3">En daarna: {service.title.toLowerCase()}</h3>
              <p className="mt-1.5 text-(--soft)">{service.short}</p>
              <SmartLink href={ctx.serviceDetailHref(service)} className={`${textLink} mt-1.5 after:absolute after:inset-0`}>
                Meer over {service.title.toLowerCase()}
              </SmartLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** A vacancy as a photo with its name; the whole tile is the link. */
export function VacancyTile({ service, ctx }: { service: RenderCtx["bundle"]["services"][number]; ctx: RenderCtx }) {
  return (
    <article className="group relative">
      <Photo ctx={ctx} image={service.image} place={vacancyPlaces(serviceSlug(service)).photo} sizes="(min-width: 768px) 60vw, 112vw" className="aspect-[4/3] rounded-photo md:aspect-[4/5]" note="short" decorative />
      <h3 className="head-3 mt-4 lg:mt-5">
        <SmartLink href={ctx.serviceDetailHref(service)} className="decoration-accent decoration-4 underline-offset-[6px] group-hover:underline group-active:underline after:absolute after:inset-0">
          {service.title}
        </SmartLink>
      </h3>
      <p className="mt-1.5 text-(--soft)">{service.short}</p>
      <p aria-hidden="true" className="mt-3 flex items-center gap-2 font-bold">
        Bekijk vacature <Arrow />
      </p>
    </article>
  );
}

// On phones a row to swipe through, from edge to edge; the next one peeks in at the side.
export const swipe = "flex snap-x snap-mandatory scroll-px-(--edge) gap-4 overflow-x-auto px-(--edge) py-3 [scrollbar-width:none] md:snap-none md:overflow-visible md:py-0";
export const swipeItem = "w-[76vw] max-w-80 shrink-0 snap-start md:w-auto md:max-w-none md:shrink";

const tilts = ["-rotate-2", "rotate-[1.5deg]", "-rotate-1", "rotate-2"];

type PhotoItem = { image?: unknown; place?: unknown; caption?: unknown };

/** The photos there are and, while the drawings say so, the places that still wait for one. */
export const shownPhotos = (data: BlockProps["data"], ctx: RenderCtx) =>
  list<PhotoItem>(data.photos).filter((p) => ctx.showPlaceholders || hasPhoto(ctx, p.image, str(p.place)));

export function Photos({ data, ctx, joined }: BlockProps) {
  return (
    <section className={`overflow-x-clip ${room(joined)}`}>
      <div className={`${wrap} text-center`}>
        <Heading title={str(data.title)} />
        {str(data.intro) && <p className="lead mx-auto mt-4 max-w-[34rem] text-(--soft) lg:mt-6">{str(data.intro)}</p>}
      </div>
      <ul className={`${swipe} mt-7 md:mt-14 md:grid md:auto-cols-fr md:grid-flow-col md:gap-5 md:px-3 lg:mt-20`}>
        {shownPhotos(data, ctx).map((photo, i) => (
          <li key={i} className={`${swipeItem} ${tilts[i % tilts.length]} ${i % 2 ? "md:mt-10" : ""}`}>
            <Photo ctx={ctx} image={photo.image} place={str(photo.place)} sizes="(min-width: 768px) 25vw, 76vw" className="aspect-[4/5] rounded-photo" note="short" />
            {str(photo.caption) && <p className="mt-3 text-center font-semibold">{str(photo.caption)}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Statement({ data, ctx, joined }: BlockProps) {
  return (
    <section className={`on-ink overflow-x-clip ${room(joined)}`}>
      <div className={`${wrap} md:grid md:grid-cols-12 md:items-center md:gap-10`}>
        <div
          className="statement text-[1.75rem]/10 font-bold tracking-[-0.02em] md:col-span-7 md:text-4xl/13 xl:text-[3.25rem]/18"
          dangerouslySetInnerHTML={{ __html: sanitizeRichText(str(data.text)) }}
        />
        {hasFrame(data) && (
          <Photo ctx={ctx} image={data.image} place={str(data.place)} sizes="(min-width: 768px) 35vw, 80vw" className="mx-auto mt-10 aspect-[4/5] w-[78%] rotate-2 rounded-photo md:col-span-4 md:col-start-9 md:mt-0 md:w-full md:rotate-3" />
        )}
      </div>
    </section>
  );
}

export function Steps({ data, ctx, joined }: BlockProps) {
  const more = data.cta as CtaValue;
  const moreHref = ctx.href(more?.link);
  return (
    <section className={room(joined)}>
      <div className={`${wrap} md:grid md:grid-cols-12 md:items-center md:gap-10`}>
        <div className="md:col-span-7 md:col-start-6 md:row-start-1 lg:col-span-6 lg:col-start-7">
          <Heading title={str(data.title)} />
          <ol className="route mt-8 lg:mt-12">
            {list<{ title?: unknown; description?: unknown }>(data.items).map((step, i) => (
              <li key={i}>
                <h3 className="head-3">{str(step.title)}</h3>
                <p className="mt-1 text-(--soft)">{str(step.description)}</p>
              </li>
            ))}
          </ol>
          {moreHref && (
            <SmartLink href={moreHref} className={`${textLink} mt-5 lg:mt-8`}>
              {more.label} <Arrow />
            </SmartLink>
          )}
        </div>
        {hasFrame(data) && (
          <Photo ctx={ctx} image={data.image} place={str(data.place)} sizes="(min-width: 768px) 75vw, 112vw" className="mt-8 aspect-[4/3] rounded-photo md:col-span-5 md:row-start-1 md:mt-0 md:aspect-[4/5]" />
        )}
      </div>
    </section>
  );
}

type Story = { video?: unknown; poster?: unknown; place?: unknown; name?: unknown; role?: unknown; quote?: unknown; transcript?: unknown };

export const shownStories = (data: BlockProps["data"], ctx: RenderCtx) =>
  list<Story>(data.items)
    .map((s) => ({ ...s, name: str(s.name), role: str(s.role), quote: str(s.quote), transcript: str(s.transcript), real: hasVideo(ctx, s.video) }))
    .filter((s) => s.real || ctx.showPlaceholders);

export function VideoStories({ data, ctx, joined }: BlockProps) {
  const stories = shownStories(data, ctx);
  return (
    <section className={`${ground(data.background)} overflow-x-clip ${room(joined)}`}>
      <div className={`${wrap} text-center`}>
        <Heading title={str(data.title)} />
        {str(data.intro) && <p className="lead mx-auto mt-4 max-w-[36rem] text-(--soft) lg:mt-6">{str(data.intro)}</p>}
      </div>
      <div className={`${swipe} mt-7 md:mt-16 md:justify-center md:gap-8 lg:gap-12`}>
        {stories.map((s, i) => {
          const who = [s.name, s.role].filter(Boolean).join(", ");
          // Like a fan: the middle one straight, the others turned a little and lower.
          const turn = i - (stories.length - 1) / 2;
          return (
            <figure key={i} className={`w-[64vw] max-w-72 shrink-0 snap-start md:w-72 md:shrink ${turn < 0 ? "md:mt-10 md:-rotate-3" : turn > 0 ? "md:mt-10 md:rotate-3" : ""}`}>
              <Clip ctx={ctx} video={s.video} poster={s.poster} place={str(s.place)} about={who} sizes="(min-width: 768px) 288px, 64vw" className="aspect-[9/16] rounded-photo" />
              {(s.quote || who) && (
                <figcaption className="mt-4">
                  {s.quote && <p className="text-lg/6.5">“{s.quote}”</p>}
                  {(s.name || !s.real) && <p className={`font-bold ${s.quote ? "mt-2" : ""}`}>{s.name || "Naam"}</p>}
                  {s.role && <p className="text-(--soft)">{s.role}</p>}
                </figcaption>
              )}
              {s.real && s.transcript && (
                <details className="mt-2">
                  <summary className={`${textLink} cursor-pointer`}>Lees wat er gezegd wordt</summary>
                  <p className="mt-2 whitespace-pre-line text-(--soft)">{s.transcript}</p>
                </details>
              )}
            </figure>
          );
        })}
      </div>
    </section>
  );
}

type Question = { question: string; answer: string };

export function Questions({ data, ctx, joined }: BlockProps) {
  const items = list<Question>(data.items);
  return (
    <section className={room(joined)}>
      <div className={wrap}>
        <Heading title={str(data.title)} className="head-2 text-center" />
        <div className="mx-auto mt-8 max-w-[47.5rem] divide-y divide-(--hair) rounded-photo bg-paper px-5 py-1 lg:mt-14 lg:px-10 lg:py-3">
          {items.map((item, i) => (
            <details key={i} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4.5 text-lg/6.5 font-semibold lg:py-5.5 lg:text-xl/7 [&::-webkit-details-marker]:hidden">
                {item.question}
                <PlusIcon className="h-7 w-7 shrink-0 stroke-[2.5] transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <p className="max-w-[42em] pb-5 whitespace-pre-line text-(--soft) lg:pb-6">{item.answer}</p>
            </details>
          ))}
        </div>
        <div className="mx-auto mt-8 flex max-w-[47.5rem] items-center gap-5 lg:mt-12 lg:gap-8">
          {hasFrame(data) && (
            <Photo ctx={ctx} image={data.image} place={str(data.place)} sizes="144px" className="aspect-[4/5] w-28 shrink-0 -rotate-3 rounded-photo lg:w-36" note="icon" />
          )}
          <div>
            <RichText html={str(data.text)} className="text-(--soft) [&_a]:py-2.5 [&_a]:text-(--text)" />
            <ContactLinks ctx={ctx} />
          </div>
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }}
      />
    </section>
  );
}

function ContactLinks({ ctx }: { ctx: RenderCtx }) {
  return (
    <div className="mt-1 flex flex-wrap gap-x-7">
      {contactWays(ctx).map(({ verb, href, Icon }) => (
        <SmartLink key={verb} href={href} className={textLink}>
          <Icon className={textIcon} />
          {verb} ons
        </SmartLink>
      ))}
    </div>
  );
}

export function Closing({ data, ctx }: BlockProps) {
  const apply = data.cta as CtaValue;
  // The number in the text is a link too: on a phone people tap it.
  const call = contactWays(ctx).find(({ verb }) => verb === "Bel");
  const text = call ? str(data.text).split(call.number) : [str(data.text)];
  return (
    <section className="on-accent pt-18 text-center lg:pt-32">
      <div className={wrap}>
        <Heading title={str(data.title)} highlight={str(data.highlight)} className="text-[min(3.25rem,14vw)]/[1.02] font-extrabold tracking-[-0.04em] text-balance md:text-7xl/[1] lg:text-8xl/[1]" />
        {str(data.text) && (
          <p className="lead mx-auto mt-5 max-w-[34rem] lg:mt-8">
            {text.map((part, i) => (
              <Fragment key={i}>
                {call && i > 0 && (
                  <a href={call.href} className="py-2.5 font-semibold whitespace-nowrap underline decoration-2 underline-offset-4">
                    {call.number}
                  </a>
                )}
                {part}
              </Fragment>
            ))}
          </p>
        )}
        <Actions ctx={ctx} label={apply?.label} href={ctx.href(apply?.link)} className="mt-7 lg:mt-10" />
      </div>
      <Lookout />
    </section>
  );
}
