import Link from "next/link";
import type { ComponentProps, CSSProperties } from "react";
import type { RenderCtx } from "@/lib/cms/render";
import { PhoneIcon, WhatsAppIcon } from "@/lib/icons";
import { localPhone, telHref, whatsappChat } from "@/lib/whatsapp";

export const wrap = "mx-auto w-full max-w-[90rem] px-(--edge) lg:px-12";

/** An icon next to text. Bigger on phones, where it is also what people aim for. */
export const textIcon = "h-6 w-6 shrink-0 md:h-5 md:w-5";

const button =
  "inline-flex h-14 items-center justify-center gap-2.5 rounded-sm px-6 text-[1.0625rem] font-bold whitespace-nowrap transition-colors duration-150";

export const buttons = {
  ink: `${button} bg-ink text-paper hover:bg-stone-800 active:bg-stone-800`,
  yellow: `${button} bg-accent text-on-accent hover:bg-accent-hover active:bg-accent-hover`,
  outline: `${button} border-2 border-ink text-ink hover:bg-ink hover:text-paper active:bg-ink active:text-paper`,
};

export const textLink =
  "inline-flex min-h-11 items-center gap-2.5 font-semibold underline decoration-accent decoration-[3px] underline-offset-[7px] transition-colors duration-150 hover:decoration-current active:decoration-current";

/** A link within the site or out of it: other sites, WhatsApp included, open in a new tab. */
export function SmartLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  if (/^https?:/.test(href)) return <a href={href} target="_blank" rel="noopener noreferrer" {...props} />;
  if (/^(tel|mailto):/.test(href)) return <a href={href} {...props} />;
  return <Link href={href} {...props} />;
}

type ContactWay = { verb: "App" | "Bel"; href: string; number: string; Icon: typeof PhoneIcon };

// Next to the WhatsApp logo, which is solid and drawn larger, the receiver should look just as big and heavy.
export const CallIcon: typeof PhoneIcon = ({ className }) => <PhoneIcon className={`scale-110 fill-current ${className}`} />;

/** The ways to get in touch besides the form. A number that is not filled in leaves its button out. */
export function contactWays(ctx: RenderCtx): ContactWay[] {
  const { contact } = ctx.bundle.settings;
  const chat = whatsappChat(contact);
  const call = telHref(contact.phone);
  return [
    ...(chat ? [{ verb: "App" as const, href: chat, number: localPhone(contact.whatsapp), Icon: WhatsAppIcon }] : []),
    ...(call ? [{ verb: "Bel" as const, href: call, number: localPhone(contact.phone), Icon: CallIcon }] : []),
  ];
}

// Average widths, in ems, of Archivo capitals at their widest and heaviest.
function lineWidth(text: string) {
  const width = (char: string) => {
    if (char === " ") return 0.26;
    if (/[I.,!]/.test(char)) return 0.36;
    if (/[MW]/.test(char)) return 1.17;
    if (char === "+") return 0.72;
    return /\p{L}/u.test(char) ? 0.88 : 0.78;
  };
  return [...text.toUpperCase()].reduce((sum, char) => sum + width(char), 0);
}

/** One line of a headline, sized to fill the width of the `@container` it is in. */
export function FitLine({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`fit-line ${className}`} style={{ "--w": lineWidth(children) } as CSSProperties}>
      {children}
    </span>
  );
}
