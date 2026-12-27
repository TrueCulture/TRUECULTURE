import Link from "next/link";
import type { ReactNode } from "react";
import type { FooterData } from "@/components/Footer";
import Logo from "@/components/Logo";
import { chatLinks, footerData, navItems, ThemeStyle } from "@/components/site/chrome-data";
import VisitSourceTracker from "@/components/site/VisitSourceTracker";
import type { RenderCtx } from "@/lib/cms/render";
import { MailIcon, WhatsAppIcon } from "@/lib/icons";
import { localPhone, telHref } from "@/lib/whatsapp";
import Dock from "./Dock";
import Menu from "./Menu";
import { buttons, CallIcon, contactWays, SmartLink, textIcon, wrap } from "./ui";

/** Menu, footer and phone buttons in the new look. Takes over from SiteChrome once every page has it. */
export default function PosterChrome({ ctx, children, banner }: { ctx: RenderCtx; children: ReactNode; banner?: ReactNode }) {
  const { settings, theme, navigation } = ctx.bundle;
  const { cta } = navigation;
  const applyHref = cta.visible ? ctx.href(cta.link) : null;
  const logo = <Logo media={ctx.media(theme.brand.logo)} alt={settings.siteName} eager />;
  return (
    <div className="poster text-[1.0625rem]/6.5 lg:text-lg/7">
      <ThemeStyle ctx={ctx} />
      {banner}
      <a href="#inhoud" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-paper focus:px-4 focus:py-3 focus:text-ink">
        Naar inhoud
      </a>
      <Header ctx={ctx} logo={logo} applyHref={applyHref} offsetTop={Boolean(banner)} />
      <main id="inhoud">{children}</main>
      <Footer data={footerData(ctx, logo, "/", chatLinks(ctx))} />
      {applyHref && cta.mobileSticky && (
        <Dock>
          <SmartLink href={applyHref} className={`${buttons.yellow} flex-1`}>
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

function Header({ ctx, logo, applyHref, offsetTop }: { ctx: RenderCtx; logo: ReactNode; applyHref: string | null; offsetTop: boolean }) {
  const { cta } = ctx.bundle.navigation;
  const links = navItems(ctx).flatMap((item) => [item, ...item.children]);
  const ways = contactWays(ctx);
  return (
    <header className={`on-ink relative z-50 pt-[env(safe-area-inset-top)] lg:sticky ${offsetTop ? "lg:top-10" : "lg:top-0"}`}>
      <nav aria-label="Hoofdmenu" className={`${wrap} flex h-16 items-center lg:h-20`}>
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
            <SmartLink href={applyHref} className={`${buttons.yellow} lg:h-12 lg:px-5`}>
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
              <SmartLink href={applyHref} className={`${buttons.yellow} col-span-2`}>
                {cta.mobileLabel || cta.label}
              </SmartLink>
            )}
            {ways.map(({ verb, href, Icon }) => (
              <SmartLink key={verb} href={href} className="flex h-14 items-center justify-center gap-2.5 rounded-sm border-2 border-stone-600 font-bold active:bg-paper active:text-ink">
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

function Footer({ data }: { data: FooterData }) {
  const { contact } = data;
  const call = telHref(contact?.phone);
  return (
    <footer className="on-ink pt-14 pb-28 lg:pt-20 lg:pb-10">
      <div className={wrap}>
        <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href={data.homeHref} aria-label="Naar de homepage" className="inline-flex min-h-11 items-center">
              {data.logo}
            </Link>
            {data.text && <p className="mt-5 max-w-[34ch] text-base/6 text-stone-300">{data.text}</p>}
          </div>
          <nav aria-label="Footer">
            <ul>
              {data.links.map((link) => (
                <li key={link.label + link.href}>
                  <SmartLink href={link.href} className={footerLink}>
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </nav>
          <ul>
            {call && (
              <li>
                <a href={call} className={footerLink}>
                  <CallIcon className={textIcon} />
                  {localPhone(contact?.phone)}
                </a>
              </li>
            )}
            {contact?.whatsapp && (
              <li>
                <SmartLink href={contact.whatsapp.href} className={footerLink}>
                  <WhatsAppIcon className={textIcon} />
                  {contact.whatsapp.label}
                </SmartLink>
              </li>
            )}
            {contact?.email && (
              <li>
                <a href={`mailto:${contact.email}`} className={footerLink}>
                  <MailIcon className={textIcon} />
                  {contact.email}
                </a>
              </li>
            )}
            {data.socials.map((social) => (
              <li key={social.platform + social.url}>
                <SmartLink href={social.url} className={footerLink}>
                  {social.platform}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 border-t border-stone-800 pt-4 text-sm text-stone-400 lg:mt-14">
          <p>{data.copyright}</p>
          <ul className="flex flex-wrap gap-x-6">
            {data.legalLinks.map((link) => (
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
