import Link from "next/link";
import type { ReactNode } from "react";
import type { LinkValue } from "@/lib/cms/fields";
import type { RenderCtx } from "@/lib/cms/render";
import { themeToCss } from "@/lib/cms/theme-css";
import { MailIcon } from "@/lib/icons";
import { buttons, textIcon } from "./buttons";
import Dock from "./Dock";
import Logo from "./Logo";
import Menu from "./Menu";
import { contactWays, SmartLink, wrap } from "./ui";
import VisitSourceTracker from "./VisitSourceTracker";

/** Menu, footer and phone buttons. Every page brings its own, so they can name the vacancy it is about. */
export default function Chrome({ ctx, children, dock = true }: { ctx: RenderCtx; children: ReactNode; dock?: boolean }) {
  const { settings, theme, navigation } = ctx.bundle;
  const { cta } = navigation;
  const applyHref = cta.visible ? ctx.href(cta.link) : null;
  const logo = <Logo media={ctx.media(theme.brand.logo)} alt={settings.siteName} />;
  return (
    <div className="site text-[1.0625rem]/6.5 lg:text-lg/7">
      <style dangerouslySetInnerHTML={{ __html: themeToCss(theme) }} />
      <a href="#inhoud" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-paper focus:px-4 focus:py-3 focus:text-ink">
        Naar inhoud
      </a>
      <Header ctx={ctx} logo={logo} applyHref={applyHref} />
      <main id="inhoud">{children}</main>
      <Footer ctx={ctx} logo={logo} dock={dock} />
      {dock && applyHref && cta.mobileSticky && (
        <Dock>
          <SmartLink href={applyHref} className={`${buttons.go} flex-1`}>
            {cta.mobileLabel || cta.label}
          </SmartLink>
          {contactWays(ctx).map(({ verb, href, Icon }) => (
            <SmartLink key={verb} href={href} aria-label={`${verb} ons`} className="flex w-15 flex-col items-center justify-center gap-0.5 text-[0.8125rem]/4 font-semibold active:text-accent">
              <Icon className="h-7 w-7" />
              {verb}
            </SmartLink>
          ))}
        </Dock>
      )}
      <VisitSourceTracker />
    </div>
  );
}

/** The links that are switched on and lead somewhere. */
function visibleLinks(ctx: RenderCtx, links: { label: string; link: LinkValue; visible: boolean }[]) {
  return links.flatMap(({ label, link, visible }) => {
    const href = visible && label ? ctx.href(link) : null;
    return href ? [{ label, href }] : [];
  });
}

function Header({ ctx, logo, applyHref }: { ctx: RenderCtx; logo: ReactNode; applyHref: string | null }) {
  const { cta, items } = ctx.bundle.navigation;
  const links = visibleLinks(
    ctx,
    items.flatMap((item) => (item.visible ? [item, ...(item.children ?? [])] : [])),
  );
  const ways = contactWays(ctx);
  return (
    // In the preview, --banner makes room for the bar above the menu.
    <header className="on-ink relative z-50 pt-[env(safe-area-inset-top)] lg:sticky lg:top-(--banner,0px)">
      <nav aria-label="Hoofdmenu" className={`${wrap} flex h-14 items-center lg:h-20`}>
        <Link href="/" aria-label="Naar de homepage" className="flex min-h-11 shrink-0 items-center">
          {logo}
        </Link>
        <ul className="ml-10 hidden gap-7 text-[1.0625rem] font-medium lg:flex xl:ml-14 xl:gap-8">
          {links.map((link) => (
            <li key={link.label + link.href}>
              <SmartLink href={link.href} className="flex min-h-11 items-center decoration-accent decoration-[3px] underline-offset-8 hover:underline">
                {link.label}
              </SmartLink>
            </li>
          ))}
        </ul>
        <div className="ml-auto hidden items-center gap-6 text-[1.0625rem] font-medium lg:flex xl:gap-7">
          {ways.map(({ verb, href, number, Icon }) => (
            <SmartLink key={verb} href={href} className="flex min-h-11 items-center gap-2 whitespace-nowrap transition-colors duration-150 hover:text-accent">
              <Icon className="h-5 w-5" />
              {verb === "Bel" ? number : "App ons"}
            </SmartLink>
          ))}
          {applyHref && (
            <SmartLink href={applyHref} className={`${buttons.go} lg:h-12 lg:px-5`}>
              {cta.label}
            </SmartLink>
          )}
        </div>
        <Menu>
          <ul>
            {links.map((link) => (
              <li key={link.label + link.href} className="border-b border-stone-800">
                <SmartLink href={link.href} className="head-3 flex min-h-15 items-center active:text-accent">
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-2">
            {applyHref && (
              <SmartLink href={applyHref} className={`${buttons.go} col-span-2`}>
                {cta.mobileLabel || cta.label}
              </SmartLink>
            )}
            {ways.map(({ verb, href, Icon }) => (
              <SmartLink key={verb} href={href} className={buttons.line}>
                <Icon className={textIcon} />
                {verb} ons
              </SmartLink>
            ))}
          </div>
        </Menu>
      </nav>
    </header>
  );
}

const footerLink = "inline-flex min-h-11 items-center gap-2.5 decoration-accent decoration-2 underline-offset-4 hover:underline";

function Footer({ ctx, logo, dock }: { ctx: RenderCtx; logo: ReactNode; dock: boolean }) {
  const { footer, settings } = ctx.bundle;
  const { email, whatsappLabel } = settings.contact;
  return (
    // On phones the bar with buttons covers the end of the page, so there is room for it below.
    <footer className={`on-ink pt-14 lg:pt-20 lg:pb-10 ${dock ? "pb-28" : "pb-10"}`}>
      <div className={wrap}>
        <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label="Naar de homepage" className="inline-flex min-h-11 items-center">
              {logo}
            </Link>
            {footer.text && <p className="mt-5 max-w-[34ch] text-base/6 text-stone-300">{footer.text}</p>}
          </div>
          <nav aria-label="Footer">
            <ul>
              {visibleLinks(ctx, footer.links).map((link) => (
                <li key={link.label + link.href}>
                  <SmartLink href={link.href} className={footerLink}>
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
          <ul>
            {footer.showContact &&
              contactWays(ctx)
                .toReversed()
                .map(({ verb, href, number, Icon }) => (
                  <li key={verb}>
                    <SmartLink href={href} className={footerLink}>
                      <Icon className={textIcon} />
                      {verb === "Bel" ? number : whatsappLabel.trim() || "App ons"}
                    </SmartLink>
                  </li>
                ))}
            {footer.showContact && email && (
              <li>
                <a href={`mailto:${email}`} className={footerLink}>
                  <MailIcon className={textIcon} />
                  {email}
                </a>
              </li>
            )}
            {footer.showSocials &&
              settings.socials
                .filter((social) => social.url)
                .map((social) => (
                  <li key={social.platform + social.url}>
                    <SmartLink href={social.url} className={footerLink}>
                      {social.platform}
                    </SmartLink>
                  </li>
                ))}
          </ul>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 border-t border-stone-800 pt-4 text-sm text-stone-400 lg:mt-14">
          <p>{footer.copyright.replaceAll("{jaar}", String(new Date().getFullYear()))}</p>
          <ul className="flex flex-wrap gap-x-6">
            {visibleLinks(ctx, footer.legalLinks).map((link) => (
              <li key={link.label + link.href}>
                <SmartLink href={link.href} className={footerLink}>
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
