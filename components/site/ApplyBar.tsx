"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRightIcon, PhoneIcon, WhatsAppIcon } from "@/lib/icons";
import { vacancyFromPath, withVacancy } from "@/lib/vacancy-link";

export type ChatLinks = {
  /** The chat with the standard message. */
  href: string;
  /** Chats that name the vacancy, by the vacancy's URL name. */
  byVacancy: Record<string, string>;
  label: string;
};

/** The chat link for the page that is open: on a vacancy page the message names that vacancy. */
export function chatHrefFor(chat: ChatLinks, pathname: string) {
  const vacancy = vacancyFromPath(pathname);
  return (vacancy && chat.byVacancy[vacancy]) || chat.href;
}

type ApplyBarProps = {
  /** The apply button; `form`: it leads to the application form, so on a vacancy page it says which vacancy. */
  apply: { label: string; href: string; external: boolean; form: boolean };
  /** The WhatsApp button next to it, or null to leave it out. */
  chat: ChatLinks | null;
  /** tel: link for the call button. */
  phone: string | null;
  /** Pages with the application form, where the form itself is the call to action. */
  formPaths: string[];
};

const applyClasses =
  "btn-text focus-ring flex min-h-12 flex-1 items-center justify-center gap-2 rounded-btn bg-accent px-4 font-semibold text-on-accent transition-[background-color,scale] duration-150 active:bg-accent-hover motion-safe:active:scale-[0.98]";
const squareClasses = "focus-ring flex h-12 w-12 shrink-0 items-center justify-center rounded-btn transition-colors duration-150";

/**
 * Phones only: a bar docked to the bottom edge with the apply button, WhatsApp and the phone. It slides in
 * once the visitor has scrolled past the top of the page, where the same buttons sit in the page itself,
 * and steps aside while they type. It is part of the frame, so nothing ever floats over the text.
 */
export default function ApplyBar({ apply, chat, phone, formPaths }: ApplyBarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 480);
    // The on-screen keyboard would push the bar over the field being filled in, so it steps aside meanwhile.
    const isTextField = (target: EventTarget | null) =>
      target instanceof HTMLElement && target.matches("input:not([type=radio],[type=checkbox],[type=submit],[type=button]), textarea, select");
    const onFocusIn = (e: FocusEvent) => isTextField(e.target) && setTyping(true);
    const onFocusOut = (e: FocusEvent) => isTextField(e.target) && setTyping(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  // On the application page the form is the call to action (and its own WhatsApp button sits right above it).
  if (formPaths.includes(pathname) || pathname === apply.href.split("#")[0]) return null;

  const chatHref = chat ? chatHrefFor(chat, pathname) : null;
  const vacancy = vacancyFromPath(pathname);
  const applyHref = apply.form && vacancy ? withVacancy(apply.href, vacancy) : apply.href;
  const shown = scrolled && !typing;
  const applyContent = (
    <>
      {apply.label}
      <ArrowRightIcon className="h-4 w-4 shrink-0" />
    </>
  );

  return (
    <>
      {/* Room under the footer as tall as the bar, so the last line of the page stays readable above it. */}
      <div className="h-[calc(4rem+env(safe-area-inset-bottom))] bg-ink md:hidden" aria-hidden="true" />
      <aside
        aria-label="Snel contact"
        inert={!shown}
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          shown ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center gap-2">
          {apply.external ? (
            <a href={applyHref} target="_blank" rel="noopener noreferrer" className={applyClasses}>
              {applyContent}
            </a>
          ) : (
            <Link href={applyHref} className={applyClasses}>
              {applyContent}
            </Link>
          )}
          {chatHref && chat && (
            <a
              href={chatHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${chat.label} via WhatsApp`}
              className={`${squareClasses} bg-whatsapp text-white active:bg-whatsapp-hover`}
            >
              <WhatsAppIcon className="h-6 w-6" />
            </a>
          )}
          {phone && (
            <a href={phone} aria-label="Bel ons" className={`${squareClasses} border border-white/30 text-paper active:border-white/80`}>
              <PhoneIcon className="h-5 w-5" />
            </a>
          )}
        </div>
      </aside>
    </>
  );
}
