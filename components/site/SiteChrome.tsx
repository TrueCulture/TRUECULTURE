import Footer from "@/components/Footer";
import Logo from "@/components/Logo";
import Nav from "@/components/Nav";
import type { RenderCtx } from "@/lib/cms/render";
import { telHref } from "@/lib/whatsapp";
import { chatLinks, footerData, navItems, ThemeStyle } from "./chrome-data";
import FloatingActions from "./FloatingActions";
import VisitSourceTracker from "./VisitSourceTracker";

export default function SiteChrome({ ctx, children, banner }: { ctx: RenderCtx; children: React.ReactNode; banner?: React.ReactNode }) {
  const logoMedia = ctx.media(ctx.bundle.theme.brand.logo);
  const home = ctx.bundle.pages.find((p) => p.systemKey === "home");
  const homeHref = home ? "/" : "/";
  const { cta } = ctx.bundle.navigation;
  const ctaHref = cta.visible ? ctx.href(cta.link) : null;
  const sticky = Boolean(ctaHref && cta.mobileSticky && (cta.mobileLabel || cta.label));
  const chat = chatLinks(ctx);
  const floatingChat = Boolean(chat && ctx.bundle.settings.contact.whatsappButton);
  // Pages with the application form, where nothing needs to float over the form.
  const formPaths = ctx.bundle.pages
    .filter((p) => p.sections.some((s) => s.type === "contactHero" && !s.hidden))
    .map((p) => ctx.pagePath(p.id))
    .filter((path): path is string => Boolean(path));
  const logo = <Logo media={logoMedia} alt={ctx.bundle.settings.siteName} eager />;
  const footerLogo = <Logo media={logoMedia} alt={ctx.bundle.settings.siteName} size="sm" />;

  return (
    <>
      <ThemeStyle ctx={ctx} />
      {banner}
      <a
        href="#inhoud"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-24 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Naar inhoud
      </a>
      <Nav
        logo={logo}
        items={navItems(ctx)}
        cta={
          ctaHref && cta.label
            ? { label: cta.label, mobileLabel: cta.mobileLabel, href: ctaHref, external: ctx.isExternal(cta.link), form: ctx.isFormLink(cta.link) }
            : null
        }
        variant={ctx.bundle.theme.layout.navStyle === "bar" ? "bar" : "floating"}
        homeHref={homeHref}
        offsetTop={Boolean(banner)}
        chat={chat}
      />
      <main id="inhoud">{children}</main>
      <Footer data={footerData(ctx, footerLogo, homeHref, chat)} />
      {(sticky || floatingChat) && (
        // Keeps the end of the footer reachable above the fixed buttons.
        <div className={`h-24 bg-ink ${floatingChat ? "md:h-20" : "md:hidden"}`} aria-hidden="true" />
      )}
      <FloatingActions
        apply={
          sticky && ctaHref
            ? { label: cta.mobileLabel || cta.label, href: ctaHref, external: ctx.isExternal(cta.link), form: ctx.isFormLink(cta.link) }
            : null
        }
        chat={chat}
        phone={telHref(ctx.bundle.settings.contact.phone)}
        floatingChat={floatingChat}
        formPaths={formPaths}
      />
      <VisitSourceTracker />
    </>
  );
}
