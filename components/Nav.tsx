"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { PhoneIcon, WhatsAppIcon } from "@/lib/icons";
import { vacancyFromPath, withVacancy } from "@/lib/vacancy-link";
import { chatHrefFor, type ChatLinks } from "./site/ApplyBar";

export type NavLink = { label: string; href: string; external: boolean; children: { label: string; href: string; external: boolean }[] };

type NavProps = {
  logo: ReactNode;
  items: NavLink[];
  /** `form`: the button leads to the application form, so on a vacancy page it says which vacancy. */
  cta: { label: string; mobileLabel: string; href: string; external: boolean; form?: boolean } | null;
  homeHref?: string;
  offsetTop?: boolean;
  chat?: ChatLinks | null;
  /** Show the WhatsApp button next to the phone number on wide screens. */
  chatButton?: boolean;
  /** The phone number: a tel: link and the number the way people write it. */
  phone?: { href: string; label: string } | null;
};

function SmartLink({ href, external, className, children, onClick, current }: { href: string; external: boolean; className: string; children: ReactNode; onClick?: () => void; current?: boolean }) {
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick} aria-current={current ? "page" : undefined}>
      {children}
    </Link>
  );
}

// Close to the top of the page the menu always shows; further down it follows the scroll direction.
const ALWAYS_SHOWN_UNTIL = 80;
// How far (px) someone scrolls in one direction before the menu reacts, so a resting thumb changes nothing.
const HIDE_AFTER = 12;
const SHOW_AFTER = 8;

/**
 * Hides the menu while the visitor scrolls down and brings it back as soon as they scroll up, so on a
 * phone it never covers what they are reading. Only the classes for small screens use the result.
 */
function useHideOnScroll(nav: RefObject<HTMLElement | null>) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let travel = 0;
    let frame = 0;
    let settleUntil = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const focused = document.activeElement;
      // Someone moving through the menu with a keyboard must always see where they are.
      const keyboardInMenu = focused instanceof HTMLElement && nav.current?.contains(focused) && focused.matches(":focus-visible");
      if (y < ALWAYS_SHOWN_UNTIL || keyboardInMenu || performance.now() < settleUntil) {
        setHidden(false);
        lastY = y;
        travel = 0;
        return;
      }
      // iOS bounces past the end of the page; that is not the visitor scrolling back up.
      if (y > document.documentElement.scrollHeight - window.innerHeight) return;
      const step = y - lastY;
      lastY = y;
      if (step === 0) return;
      travel = Math.sign(step) === Math.sign(travel) ? travel + step : step;
      if (travel > HIDE_AFTER) setHidden(true);
      else if (travel < -SHOW_AFTER) setHidden(false);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Back and forward restore the old scroll position: show the menu rather than reading that jump as scrolling.
    const onHistory = () => {
      settleUntil = performance.now() + 500;
      setHidden(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("popstate", onHistory);
    window.addEventListener("pageshow", onHistory);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", onHistory);
      window.removeEventListener("pageshow", onHistory);
      cancelAnimationFrame(frame);
    };
  }, [nav]);

  return [hidden, setHidden] as const;
}

export default function Nav({ logo, items, cta, homeHref = "/", offsetTop = false, chat = null, chatButton = false, phone = null }: NavProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [hidden, setHidden] = useHideOnScroll(navRef);
  const close = () => setOpen(false);

  // The open menu closes with Escape (focus goes back to the menu button) or a tap anywhere outside it.
  // While it is open the page behind it does not scroll: see `html:has(#mobiel-menu)` in globals.css.
  useEffect(() => {
    if (!open) return;
    const dismiss = () => {
      setOpen(false);
      setHidden(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      dismiss();
      buttonRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) dismiss();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, setHidden]);

  const vacancy = vacancyFromPath(pathname);
  const ctaHref = cta?.form && vacancy ? withVacancy(cta.href, vacancy) : cta?.href;
  const chatHref = chat ? chatHrefFor(chat, pathname) : null;
  // An open menu stays put, also after closing it, until the visitor scrolls down again.
  const concealed = hidden && !open;
  const toggle = () => {
    setOpen((v) => !v);
    setHidden(false);
  };
  // Slides out quickly and comes back with a soft deceleration; with reduced motion it only fades in.
  const motion = concealed
    ? `${offsetTop ? "max-md:-translate-y-[calc(100%+2.5rem)]" : "max-md:-translate-y-full"} max-md:opacity-0 duration-200 ease-in`
    : "duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]";

  return (
    <div className={`pointer-events-none fixed inset-x-0 z-50 ${offsetTop ? "top-10" : "top-0"}`}>
      <nav
        ref={navRef}
        aria-label="Hoofdmenu"
        data-concealed={concealed || undefined}
        onFocus={(e) => {
          if (e.target.matches(":focus-visible")) setHidden(false);
        }}
        onBlur={(e) => {
          // Tabbing past the last link leaves the menu: close it, or it would stay open over the page the focus is on.
          if (open && e.relatedTarget instanceof Node && !e.currentTarget.contains(e.relatedTarget)) close();
        }}
        className={`pointer-events-auto border-b border-line bg-ink transition-[translate,opacity] motion-reduce:transition-opacity ${motion}`}
      >
        <div className="mx-auto flex h-16 max-w-site items-center gap-4 px-6 lg:h-18">
          <Link href={homeHref} className="focus-ring -my-1 shrink-0 py-1" aria-label="Naar de homepage">
            {logo}
          </Link>

          <ul className="hidden items-center md:ml-4 md:flex">
            {items.map((item) => {
              const active = pathname === item.href;
              const linkCls = `focus-ring inline-flex min-h-11 items-center px-3 text-[15px] transition-colors duration-150 ${
                active ? "text-paper underline decoration-accent decoration-2 underline-offset-8" : "text-paper/70 hover:text-paper"
              }`;
              return (
                <li key={item.label + item.href} className="group/item relative">
                  <SmartLink href={item.href} external={item.external} className={linkCls} current={active}>
                    {item.label}
                    {item.children.length > 0 && <span aria-hidden="true" className="ml-1 text-xs">▾</span>}
                  </SmartLink>
                  {item.children.length > 0 && (
                    <ul className="invisible absolute left-0 top-full z-10 min-w-56 translate-y-1 rounded-inner border border-line bg-ink-2 p-2 opacity-0 transition-[opacity,translate,visibility] duration-150 group-focus-within/item:visible group-focus-within/item:translate-y-0 group-focus-within/item:opacity-100 group-hover/item:visible group-hover/item:translate-y-0 group-hover/item:opacity-100">
                      {item.children.map((child) => (
                        <li key={child.label + child.href}>
                          <SmartLink
                            href={child.href}
                            external={child.external}
                            className="focus-ring block rounded-control px-3 py-2 text-[15px] text-paper/70 hover:bg-white/[0.06] hover:text-paper"
                          >
                            {child.label}
                          </SmartLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="ml-auto flex items-center gap-2">
            {/* From tablets up, calling and WhatsApp sit in the bar itself; below that width the apply bar has them. */}
            {phone && (
              <a
                href={phone.href}
                className="focus-ring hidden min-h-11 min-w-11 items-center justify-center gap-2 px-2 text-[15px] tabular-nums text-paper/70 transition-colors duration-150 hover:text-paper md:inline-flex"
              >
                <PhoneIcon className="h-5 w-5 lg:h-4 lg:w-4" />
                <span className="max-lg:sr-only">{phone.label}</span>
              </a>
            )}
            {chatHref && chat && chatButton && (
              <a
                href={chatHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${chat.label} via WhatsApp`}
                className="focus-ring hidden h-11 w-11 items-center justify-center text-whatsapp transition-colors duration-150 hover:text-paper md:inline-flex"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </a>
            )}
            {cta && (
              <SmartLink
                href={ctaHref ?? cta.href}
                external={cta.external}
                className="btn-text focus-ring hidden min-h-11 items-center rounded-btn bg-accent px-5 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover sm:inline-flex lg:ml-2"
              >
                {cta.label}
              </SmartLink>
            )}
            <button
              ref={buttonRef}
              type="button"
              onClick={toggle}
              aria-expanded={open}
              aria-controls="mobiel-menu"
              aria-label={open ? "Menu sluiten" : "Menu openen"}
              className="focus-ring -mr-2.5 flex h-11 w-11 items-center justify-center md:hidden"
            >
              <span className="relative block h-3 w-6">
                <span className={`absolute left-0 top-0 h-0.5 w-6 bg-paper transition-transform duration-200 ${open ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`absolute bottom-0 left-0 h-0.5 w-6 bg-paper transition-transform duration-200 ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>

        {open && (
          // The whole screen under the bar: the pages on top, the three ways to get in touch within reach of the thumb.
          <div
            id="mobiel-menu"
            className={`menu-in flex flex-col overflow-y-auto overscroll-contain border-t border-line px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:hidden ${
              offsetTop ? "h-[calc(100dvh-6.5rem)]" : "h-[calc(100dvh-4rem)]"
            }`}
          >
            <ul className="flex flex-col">
              {items.map((item) => (
                <li key={item.label + item.href}>
                  <SmartLink
                    href={item.href}
                    external={item.external}
                    onClick={close}
                    current={pathname === item.href}
                    className="display focus-ring flex min-h-16 items-center border-b border-line text-subtitle text-paper"
                  >
                    {item.label}
                  </SmartLink>
                  {item.children.length > 0 && (
                    <ul className="border-b border-line py-2 pl-4">
                      {item.children.map((child) => (
                        <li key={child.label + child.href}>
                          <SmartLink href={child.href} external={child.external} onClick={close} className="focus-ring flex min-h-11 items-center text-paper/70">
                            {child.label}
                          </SmartLink>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            {cta && (
              <SmartLink
                href={ctaHref ?? cta.href}
                external={cta.external}
                onClick={close}
                className="btn-text focus-ring mt-auto flex min-h-14 shrink-0 items-center justify-center rounded-btn bg-accent px-5 font-semibold text-on-accent active:bg-accent-hover"
              >
                {cta.mobileLabel || cta.label}
              </SmartLink>
            )}
            {chatHref && chat && (
              <a
                href={chatHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="focus-ring mt-3 flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-btn border border-white/30 px-5 font-semibold text-paper active:border-white/80"
              >
                <WhatsAppIcon className="h-5 w-5 text-whatsapp" />
                {chat.label}
              </a>
            )}
            {phone && (
              <a
                href={phone.href}
                onClick={close}
                className="focus-ring mt-3 flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-btn border border-white/30 px-5 font-semibold tabular-nums text-paper active:border-white/80"
              >
                <PhoneIcon className="h-5 w-5" />
                Bel {phone.label}
              </a>
            )}
          </div>
        )}
      </nav>
    </div>
  );
}
