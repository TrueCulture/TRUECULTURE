import Image from "next/image";
import type { CtaValue } from "@/lib/cms/fields";
import { applyLabel, serviceSlug } from "@/lib/cms/render";
import { MailIcon, MapPinIcon } from "@/lib/icons";
import { vacancyPlaces, videoPlaces } from "@/lib/photo-places";
import { buttons, textIcon } from "./buttons";
import gorilla from "./art/gorilla.svg";
import Clip, { hasVideo } from "./Clip";
import ContactForm from "./ContactForm";
import { swipe, swipeItem } from "./home-blocks";
import Photo, { hasPhoto } from "./Photo";
import { ground, hasFrame, list, RichText, room, str, type BlockProps } from "./shared";
import { contactWays, CtaLink, Heading, SmartLink, textLink, wrap } from "./ui";

/** Short points under each other, kept apart by a thin line. */
export function Points({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`divide-y divide-(--hair) border-y border-(--hair) ${className}`}>
      {items
        .filter((item) => item.trim())
        .map((item, i) => (
          <li key={i} className="py-2.5 lg:py-3">
            {item}
          </li>
        ))}
    </ul>
  );
}

export function PageHero({ data, ctx, first }: BlockProps) {
  return (
    <section className="pt-12 pb-12 lg:pt-22 lg:pb-20">
      <div className={wrap}>
        <Heading as={first ? "h1" : "h2"} title={str(data.title)} highlight={str(data.highlight)} className="head-1 mx-auto max-w-[56rem] text-center" />
        {str(data.intro) && <p className="lead mx-auto mt-5 max-w-[38rem] text-center text-(--soft) lg:mt-8">{str(data.intro)}</p>}
        {hasFrame(data) && (
          <Photo ctx={ctx} image={data.image} place={str(data.place)} sizes="(min-width: 1312px) 1200px, 100vw" className="mt-9 aspect-[4/3] rounded-photo md:aspect-[16/9] lg:mt-16" eager={first} />
        )}
      </div>
    </section>
  );
}

export function ServicesDetailed({ data, ctx, joined }: BlockProps) {
  return (
    <section className={room(joined)}>
      <div className={`${wrap} grid gap-16 lg:gap-28`}>
        {ctx.bundle.services.map((s, i) => (
          <article key={s.id} id={s.anchor || undefined} className="md:grid md:grid-cols-12 md:items-center md:gap-8 xl:gap-14">
            <Photo
              ctx={ctx}
              image={s.image}
              place={vacancyPlaces(serviceSlug(s)).photo}
              sizes="(min-width: 768px) 58vw, 100vw"
              className={`aspect-[4/3] rounded-photo md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}
              eager={i === 0}
            />
            <div className="mt-5 md:col-span-5 md:mt-0">
              <h2 className="head-2">{s.title}</h2>
              <p className="mt-2.5 lg:mt-4">{s.short}</p>
              {str(data.pointsTitle) && s.points.length > 0 && <p className="mt-5 font-bold">{str(data.pointsTitle)}</p>}
              <Points items={s.points} className="mt-2.5" />
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                <CtaLink cta={{ label: applyLabel(s), link: { kind: "url", href: ctx.applyHref(s) ?? "" } }} ctx={ctx} />
                {str(data.detailLabel) && (
                  <SmartLink href={ctx.serviceDetailHref(s)} className={textLink}>
                    {str(data.detailLabel)}
                  </SmartLink>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

type Step = { title?: unknown; detail?: unknown; outcome?: unknown; image?: unknown; place?: unknown };

export function StepsDetailed({ data, ctx, joined }: BlockProps) {
  return (
    <section className={room(joined)}>
      <div className={wrap}>
        <ol className="route mx-auto max-w-[64rem]">
          {list<Step>(data.items).map((step, i) => (
            <li key={i} className="md:grid md:grid-cols-[1fr_20rem] md:gap-10 md:pb-14! md:pl-20! lg:grid-cols-[1fr_24rem] lg:gap-16 lg:pb-20!">
              <div>
                <h2 className="head-3 lg:text-4xl/11">{str(step.title)}</h2>
                <p className="mt-1.5 text-(--soft) lg:mt-4">{str(step.detail)}</p>
                {str(step.outcome) && (
                  <p className="mt-3 font-semibold lg:mt-5">
                    {str(data.resultLabel) && `${str(data.resultLabel)}: `}
                    {str(data.resultLabel) ? str(step.outcome).charAt(0).toLowerCase() + str(step.outcome).slice(1) : str(step.outcome)}
                  </p>
                )}
              </div>
              {hasFrame(step) && (
                <Photo ctx={ctx} image={step.image} place={str(step.place)} sizes="(min-width: 768px) 384px, 84vw" className={`mt-5 aspect-[4/3] rounded-photo md:mt-0 md:aspect-[5/4] ${i % 2 ? "md:-rotate-2" : "md:rotate-2"}`} />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

type Point = { title?: unknown; text?: unknown; image?: unknown; place?: unknown };

export function PointsRow({ data, ctx, joined }: BlockProps) {
  const items = list<Point>(data.items);
  const photos = items.some(hasFrame);
  return (
    <section className={`${ground(data.background)} ${room(joined)}`}>
      <div className={wrap}>
        <Heading title={str(data.title)} className="head-2 text-center" />
      </div>
      <ol className={`mx-auto max-w-[82rem] md:grid md:auto-cols-fr md:grid-flow-col md:gap-6 lg:px-14 ${photos ? `${swipe} mt-7 md:mt-14` : "mt-8 grid gap-6 px-(--edge) md:mt-14 lg:gap-10"}`}>
        {items.map((item, i) => (
          <li key={i} className={photos ? swipeItem : "border-t-3 border-(--text) pt-4 lg:pt-6"}>
            {photos && <Photo ctx={ctx} image={item.image} place={str(item.place)} sizes="(min-width: 768px) 33vw, 76vw" className="mb-4 aspect-[4/5] rounded-photo lg:mb-6" note="short" />}
            <h3 className="head-3">{str(item.title)}</h3>
            <p className="mt-1.5 text-(--soft)">{str(item.text)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Values({ data, ctx, joined }: BlockProps) {
  return (
    <section className={`on-ink overflow-x-clip ${room(joined)}`}>
      <div className={wrap}>
        <div className="md:grid md:grid-cols-12 md:gap-10 lg:gap-14">
          <div className="md:col-span-5">
            <Heading title={str(data.title)} />
            {hasFrame(data) && (
              <Photo ctx={ctx} image={data.image} place={str(data.place)} sizes="(min-width: 768px) 38vw, 100vw" className="mt-8 aspect-[4/3] rounded-photo md:aspect-[4/5] md:w-[88%] md:-rotate-2 lg:mt-14" />
            )}
          </div>
          <div className="mt-8 md:col-span-7 md:mt-0">
            <dl className="divide-y divide-(--hair)">
              {list<Point>(data.items).map((item, i) => (
                <div key={i} className="py-5 first:pt-0 lg:py-8">
                  <dt className="head-3 lg:text-3xl/9">{str(item.title)}</dt>
                  <dd className="mt-1.5 max-w-[36rem] text-(--soft) lg:mt-2.5">{str(item.text)}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 lg:mt-8">
              <CtaLink cta={data.primaryCta as CtaValue} ctx={ctx} />
              <CtaLink cta={data.secondaryCta as CtaValue} ctx={ctx} className={textLink} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type Colleague = { name?: unknown; role?: unknown; image?: unknown; place?: unknown };

export const shownPeople = (data: BlockProps["data"], ctx: BlockProps["ctx"]) =>
  list<Colleague>(data.people).filter((p) => ctx.showPlaceholders || hasPhoto(ctx, p.image, str(p.place)));

export function Team({ data, ctx, joined }: BlockProps) {
  const join = data.cta as CtaValue;
  const joinHref = ctx.href(join?.link);
  const tile = "aspect-[4/5] rounded-photo";
  return (
    <section className={room(joined)}>
      <div className={wrap}>
        <Heading title={str(data.title)} className="head-2 text-center" />
        {str(data.intro) && <p className="lead mx-auto mt-4 max-w-[34rem] text-center text-(--soft) lg:mt-6">{str(data.intro)}</p>}
        <ul className="mt-8 flex flex-wrap justify-center gap-x-3 gap-y-6 *:w-[calc(50%-0.375rem)] md:gap-x-6 md:gap-y-10 md:*:w-[calc(25%-1.125rem)] lg:mt-14">
          {shownPeople(data, ctx).map((p, i) => (
            <li key={i}>
              <Photo ctx={ctx} image={p.image} place={str(p.place)} sizes="(min-width: 768px) 25vw, 50vw" className={tile} note="icon" decorative={Boolean(p.name)} />
              <p className="mt-2.5 font-bold">{str(p.name) || (ctx.showPlaceholders && "Naam")}</p>
              <p className="text-base/6 text-(--soft)">{str(p.role) || (ctx.showPlaceholders && "Functie")}</p>
            </li>
          ))}
          {joinHref && join.label && (
            <li className="group relative">
              <div className={`relative overflow-hidden bg-accent ${tile}`}>
                <Image src={gorilla} alt="" className="absolute -bottom-px left-[-34%] w-[150%] max-w-none transition-[translate] duration-200 group-hover:-translate-y-1.5" />
              </div>
              <p className="mt-2.5 font-bold">{str(data.openText)}</p>
              <SmartLink href={joinHref} className="text-base/6 font-semibold underline decoration-accent decoration-[3px] underline-offset-4 after:absolute after:inset-0">
                {join.label}
              </SmartLink>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}

export function Story({ data, ctx, joined }: BlockProps) {
  return (
    <section className={room(joined)}>
      <div className={`${wrap} md:grid md:grid-cols-12 md:items-center md:gap-10`}>
        <div className="md:col-span-6 lg:pr-8">
          <Heading title={str(data.title)} />
          <RichText html={str(data.body)} className="mt-5 text-(--soft) lg:mt-8 lg:text-xl/8" />
        </div>
        {hasFrame(data) && (
          <Photo ctx={ctx} image={data.image} place={str(data.place)} sizes="(min-width: 768px) 42vw, 100vw" className="mt-9 aspect-[4/5] rounded-photo md:col-span-5 md:col-start-8 md:mt-0 md:rotate-2" />
        )}
      </div>
    </section>
  );
}

/** A block about a video that is still to come; a photo can take its place too. */
export const waitsForVideo = (data: BlockProps["data"], ctx: BlockProps["ctx"]) =>
  str(data.place) in videoPlaces && !hasVideo(ctx, data.video) && !data.image;

export function ImageText({ data, ctx, joined }: BlockProps) {
  const aspect = str(data.mediaAspect) || "4/3";
  // Upright photos and phone videos stay narrow, so they do not tower over the text next to them.
  const upright = aspect === "9/16" || aspect === "4/5";
  const place = str(data.place);
  const media = `rounded-photo ${upright ? "mx-auto w-[72%] max-w-80 md:rotate-2" : ""}`;
  const isVideo = hasVideo(ctx, data.video) || waitsForVideo(data, ctx);
  const left = data.imagePosition === "left";
  return (
    <section className={`${ground(data.background)} overflow-x-clip ${room(joined)}`}>
      <div className={`${wrap} md:grid md:grid-cols-2 md:items-center md:gap-10 lg:gap-14`}>
        <div className={left ? "md:order-2" : ""}>
          <Heading title={str(data.title)} />
          <RichText html={str(data.body)} className="mt-4 max-w-[34rem] text-(--soft) lg:mt-6 lg:text-xl/8" />
          <CtaLink cta={data.cta as CtaValue} ctx={ctx} className={`${buttons.go} mt-6 lg:mt-9`} />
        </div>
        <div className="mt-9 md:mt-0">
          <div style={{ "--aspect": aspect } as React.CSSProperties}>
            {isVideo ? (
              <Clip ctx={ctx} video={data.video} poster={data.poster} place={place} about={str(data.title)} sizes={upright ? "320px" : "(min-width: 768px) 50vw, 100vw"} className={`aspect-(--aspect) ${media}`} />
            ) : (
              <Photo ctx={ctx} image={data.image} place={place} sizes={upright ? "320px" : "(min-width: 768px) 50vw, 100vw"} className={`aspect-(--aspect) ${media}`} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ImageBlock({ data, ctx, joined }: BlockProps) {
  const media = ctx.media(str(data.image));
  if (media?.kind !== "image") return null;
  const wide = data.size === "wide";
  const aspect = str(data.aspect);
  return (
    <section className={`${ground(data.background)} ${room(joined)}`}>
      <figure className={wrap}>
        <div className={wide ? "" : "mx-auto max-w-[47.5rem]"}>
          <div style={{ "--aspect": aspect && aspect !== "original" ? aspect : `${media.width}/${media.height}` } as React.CSSProperties}>
            <Photo ctx={ctx} image={media.id} place="" sizes={wide ? "(min-width: 1312px) 1200px, 100vw" : "(min-width: 800px) 760px, 100vw"} className="aspect-(--aspect) rounded-photo" />
          </div>
          {str(data.caption) && <figcaption className="mt-3 text-base/6 text-(--soft)">{str(data.caption)}</figcaption>}
        </div>
      </figure>
    </section>
  );
}

export function ProseBlock({ data, joined }: BlockProps) {
  return (
    <section className={`${ground(data.background)} ${room(joined)}`}>
      <div className={wrap}>
        <div className="mx-auto max-w-[42.5rem]">
          <Heading title={str(data.title)} />
          <RichText html={str(data.body)} className="mt-5 lg:mt-8" />
        </div>
      </div>
    </section>
  );
}

export function TextSections({ data, joined }: BlockProps) {
  return (
    <section className={room(joined)}>
      <div className={wrap}>
        <div className="mx-auto grid max-w-[42.5rem] gap-9 lg:gap-12">
          {list<{ title?: unknown; body?: unknown }>(data.items).map((item, i) => (
            <div key={i}>
              {str(item.title) && <h2 className="head-3">{str(item.title)}</h2>}
              <RichText html={str(item.body)} className="mt-2 text-stone-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactHero({ data, ctx, first }: BlockProps) {
  const whatsappLabel = str(data.whatsappLabel);
  const [chat, call] = ["App", "Bel"].map((verb) => contactWays(ctx).find((way) => way.verb === verb));
  // The question goes above the link: "Eerst een vraag?" and then "App ons".
  const [, question, chatLabel] = whatsappLabel.match(/^(.*\?)?\s*(.*)$/) ?? [];
  const ways = [
    ...(chat && chatLabel ? [{ ...chat, question, label: chatLabel }] : []),
    ...(call ? [{ ...call, question: "Liever meteen bellen?", label: call.number }] : []),
  ];
  const bullets = list<string>(data.bullets).filter(Boolean);
  return (
    <section className="pt-9 pb-18 lg:pt-20 lg:pb-32">
      <div className={`${wrap} lg:grid lg:grid-cols-[5fr_6fr] lg:grid-rows-[auto_1fr] lg:gap-x-16`}>
        <div className="max-lg:text-center">
          <Heading as={first ? "h1" : "h2"} title={str(data.title)} highlight={str(data.highlight)} className="head-1" />
          {str(data.intro) && <p className="lead mx-auto mt-4 max-w-[32rem] text-(--soft) lg:mx-0 lg:mt-7">{str(data.intro)}</p>}
          {bullets.length > 0 && <Points items={bullets} className="mt-9 hidden font-semibold lg:block" />}
        </div>
        <div className="-mx-2 mt-7 rounded-photo bg-paper px-4 py-6 sm:mx-0 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:p-10">
          {str(data.formTitle) && <h2 className="head-3">{str(data.formTitle)}</h2>}
          {str(data.formIntro) && <p className="mt-1 text-(--soft)">{str(data.formIntro)}</p>}
          <div className="mt-6">
            <ContactForm
              config={ctx.bundle.forms}
              whatsapp={chat && whatsappLabel ? { href: chat.href, label: whatsappLabel } : null}
              contact={ctx.bundle.settings.contact}
              vacancies={ctx.bundle.services.map((s) => ({ slug: serviceSlug(s), title: s.title }))}
            />
          </div>
        </div>
        {/* The one who calls you back, for people who would rather ask something first. */}
        <div className="mt-9 flex items-center gap-5 lg:mt-12 lg:gap-7 lg:self-start">
          {hasFrame(data) && (
            <Photo ctx={ctx} image={data.image} place={str(data.place)} sizes="176px" className="aspect-[4/5] w-32 shrink-0 -rotate-3 rounded-photo lg:w-44" note="short" />
          )}
          <div className="grid gap-3">
            {ways.map(({ verb, href, question, label, Icon }) => (
              <SmartLink key={verb} href={href} className="block">
                {question && <span className="block text-(--soft)">{question} </span>}
                <span className={textLink}>
                  <Icon className={textIcon} />
                  {label}
                </span>
              </SmartLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials({ data, ctx, joined }: BlockProps) {
  return (
    <section className={`${ground(data.background)} ${room(joined)}`}>
      <div className={wrap}>
        <Heading title={str(data.title)} className="head-2 text-center" />
        {str(data.intro) && <p className="lead mx-auto mt-4 max-w-[34rem] text-center text-(--soft) lg:mt-6">{str(data.intro)}</p>}
        <div className="mt-9 grid gap-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-12">
          {ctx.bundle.testimonials.map((t) => (
            <figure key={t.id} className="border-t-3 border-(--text) pt-5">
              <blockquote className="text-xl/8 font-semibold">“{t.quote}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-4">
                {ctx.media(t.photo) && <Photo ctx={ctx} image={t.photo} place="" sizes="64px" className="h-16 w-16 shrink-0 rounded-xl" decorative />}
                <span>
                  <span className="block font-bold">{t.name}</span>
                  <span className="block text-base/6 text-(--soft)">{[t.role, t.company].filter(Boolean).join(", ")}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export const shownCases = (data: BlockProps["data"], ctx: BlockProps["ctx"]) =>
  data.show === "all" ? ctx.bundle.cases : ctx.bundle.cases.filter((c) => c.featured);

export function Cases({ data, ctx, joined }: BlockProps) {
  return (
    <section className={room(joined)}>
      <div className={wrap}>
        <Heading title={str(data.title)} highlight={str(data.highlight)} className="head-2 text-center" />
        {str(data.text) && <p className="lead mx-auto mt-4 max-w-[34rem] text-center text-(--soft) lg:mt-6">{str(data.text)}</p>}
        <div className="mt-9 grid gap-10 md:grid-cols-2 md:gap-6 lg:mt-16">
          {shownCases(data, ctx).map((c) => (
            <article key={c.id} className="group relative">
              {ctx.media(c.coverImage) && <Photo ctx={ctx} image={c.coverImage} place="" sizes="(min-width: 768px) 50vw, 100vw" className="mb-4 aspect-[4/3] rounded-photo" decorative />}
              <h3 className="head-3">
                <SmartLink href={`/cases/${c.slug}`} className="decoration-accent decoration-4 underline-offset-[6px] group-hover:underline after:absolute after:inset-0">
                  {c.title}
                </SmartLink>
              </h3>
              {c.client && <p className="mt-1 text-(--soft)">{c.client}</p>}
            </article>
          ))}
        </div>
        <div className="mt-9 text-center">
          <CtaLink cta={data.cta as CtaValue} ctx={ctx} />
        </div>
      </div>
    </section>
  );
}

export function ContactDetails({ data, ctx, joined }: BlockProps) {
  const { contact, company } = ctx.bundle.settings;
  return (
    <section className={`${ground(data.background)} ${room(joined)}`}>
      <div className={wrap}>
        <Heading title={str(data.title)} />
        {str(data.intro) && <p className="lead mt-4 max-w-[34rem] text-(--soft) lg:mt-6">{str(data.intro)}</p>}
        <ul className="mt-6 grid gap-1 text-lg/7">
          {contactWays(ctx).map(({ verb, href, number, Icon }) => (
            <li key={verb}>
              <SmartLink href={href} className={textLink}>
                <Icon className={textIcon} />
                {verb === "Bel" ? number : "App ons"}
              </SmartLink>
            </li>
          ))}
          {contact.email && (
            <li>
              <a href={`mailto:${contact.email}`} className={textLink}>
                <MailIcon className={textIcon} />
                {contact.email}
              </a>
            </li>
          )}
          {company.address && (
            <li className="flex min-h-11 items-start gap-2 pt-2">
              <MapPinIcon className={textIcon} />
              <span className="whitespace-pre-line">{company.address}</span>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}
