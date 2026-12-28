import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import type { CtaValue } from "@/lib/cms/fields";
import type { RenderCtx } from "@/lib/cms/render";
import { ArrowRightIcon, PhoneIcon, WhatsAppIcon } from "@/lib/icons";
import { localPhone, telHref, whatsappChat } from "@/lib/whatsapp";
import gorilla from "./art/gorilla.svg";
import { buttons, textIcon } from "./buttons";

export const wrap = "mx-auto w-full max-w-[82rem] px-(--edge) lg:px-14";

export const textLink =
  "inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-accent decoration-[3px] underline-offset-[7px] transition-colors duration-150 hover:decoration-current active:decoration-current";

export const Arrow = () => <ArrowRightIcon className={`${textIcon} stroke-[2.5]`} />;

/** A link within the site or out of it: other sites, WhatsApp included, open in a new tab. */
export function SmartLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  if (/^https?:/.test(href)) return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
  if (/^(tel|mailto):/.test(href)) return <a href={href} {...props} />;
  return <Link href={href} {...props} />;
}

type ContactWay = { verb: "App" | "Bel"; href: string; number: string; Icon: typeof PhoneIcon };

// Next to the WhatsApp logo, which is solid and drawn larger, the receiver should look just as big and heavy.
const CallIcon: typeof PhoneIcon = ({ className }) => <PhoneIcon className={`scale-110 fill-current ${className}`} />;

/** The ways to get in touch besides the form. A number that is not filled in leaves its button out. */
export function contactWays(ctx: RenderCtx): ContactWay[] {
  const { contact } = ctx.bundle.settings;
  const chat = whatsappChat(contact, ctx.vacancy?.title);
  const call = telHref(contact.phone);
  return [
    ...(chat ? [{ verb: "App" as const, href: chat, number: localPhone(contact.whatsapp), Icon: WhatsAppIcon }] : []),
    ...(call ? [{ verb: "Bel" as const, href: call, number: localPhone(contact.phone), Icon: CallIcon }] : []),
  ];
}

/** Apply, WhatsApp and call, always together. While they are in view, the bar at the bottom of a phone stays away. */
export function Actions({ ctx, label, href, className = "" }: { ctx: RenderCtx; label: string; href: string | null; className?: string }) {
  return (
    <div data-actions className={`grid grid-cols-2 gap-2 md:flex md:justify-center md:gap-3 ${className}`}>
      {href && label && (
        <SmartLink href={href} className={`${buttons.go} col-span-2`}>
          {label}
        </SmartLink>
      )}
      {contactWays(ctx).map(({ verb, href: way, Icon }) => (
        <SmartLink key={verb} href={way} className={buttons.line}>
          <Icon className={textIcon} />
          {verb} ons
        </SmartLink>
      ))}
    </div>
  );
}

/** A button from the CMS; nothing without a text or a place to go. */
export function CtaLink({ cta, ctx, className = buttons.go }: { cta: CtaValue | undefined; ctx: RenderCtx; className?: string }) {
  const href = ctx.href(cta?.link);
  if (!href || !cta?.label) return null;
  return (
    <SmartLink href={href} className={className}>
      {cta.label}
    </SmartLink>
  );
}

export function Heading({ title, highlight = "", as: Tag = "h2", className = "head-2" }: { title: string; highlight?: string; as?: "h1" | "h2"; className?: string }) {
  if (!title && !highlight) return null;
  return (
    <Tag className={className}>
      {title}{" "}
      {highlight && (
        <>
          <br className={Tag === "h1" ? "" : "md:hidden"} />
          <span className="marker mt-[0.1em]">{highlight}</span>
        </>
      )}
    </Tag>
  );
}

/** The gorilla, painted on the yellow of a section with `on-mural`. */
export const Mural = ({ eager = false }: { eager?: boolean }) => <Image src={gorilla} alt="" loading={eager ? "eager" : "lazy"} className="mural" />;

/** The yellow section at the end of a page. On phones the gorilla looks out from between the heading and the rest. */
export const MuralSection = ({ heading, children }: { heading: ReactNode; children: ReactNode }) => (
  <section className="on-accent on-mural pt-18 pb-16 text-center lg:pt-32 lg:pb-40">
    <div className={wrap}>
      {heading}
      <div className="relative h-28 md:static md:h-auto">
        <Mural />
      </div>
      {children}
    </div>
  </section>
);

// Four strokes of a pen, each drawn a little differently.
const strokes = [
  "M25 9L46 0L26 141L0 150Z",
  "M79 2L99 8L79 149L54 139Z",
  "M132 11L154 3L131 138L107 146Z",
  "M186 0L207 7L185 147L161 141Z",
];

export function Tally({ count }: { count: number }) {
  return (
    <svg viewBox={`0 0 ${54 * count - 8} 150`} aria-hidden="true" className="tally h-12 w-auto fill-current lg:h-14">
      {Array.from({ length: count }, (_, i) => (
        <g key={i} transform={`translate(${216 * Math.floor(i / 4)})`}>
          <path d={strokes[i % 4]} style={{ "--i": i } as CSSProperties} />
        </g>
      ))}
    </svg>
  );
}
