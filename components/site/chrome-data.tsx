import type { FooterData } from "@/components/Footer";
import type { NavLink } from "@/components/Nav";
import { serviceSlug, type RenderCtx } from "@/lib/cms/render";
import { themeToCss } from "@/lib/cms/theme-css";
import { whatsappChat } from "@/lib/whatsapp";
import type { ChatLinks } from "./FloatingActions";

// What both looks need for their menu and footer. Kept apart from SiteChrome, so the homepage does not
// also download the old menu and floating buttons.

export function ThemeStyle({ ctx }: { ctx: RenderCtx }) {
  return <style dangerouslySetInnerHTML={{ __html: themeToCss(ctx.bundle.theme) }} />;
}

export function navItems(ctx: RenderCtx): NavLink[] {
  return ctx.bundle.navigation.items
    .filter((item) => item.visible)
    .map((item) => ({
      label: item.label,
      href: ctx.href(item.link),
      external: ctx.isExternal(item.link),
      children: (item.children ?? [])
        .filter((c) => c.visible)
        .map((c) => ({ label: c.label, href: ctx.href(c.link), external: ctx.isExternal(c.link) }))
        .filter((c): c is { label: string; href: string; external: boolean } => Boolean(c.href && c.label)),
    }))
    .filter((item): item is NavLink => Boolean(item.href && item.label));
}

/** WhatsApp chat links with the standard message, and per vacancy page a message that names the vacancy. */
export function chatLinks(ctx: RenderCtx): ChatLinks | null {
  const { contact } = ctx.bundle.settings;
  const href = whatsappChat(contact);
  if (!href) return null;
  const byVacancy = Object.fromEntries(ctx.bundle.services.map((s) => [serviceSlug(s), whatsappChat(contact, s.title) ?? href]));
  return { href, byVacancy, label: contact.whatsappLabel.trim() || "Chat met ons" };
}

export function footerData(ctx: RenderCtx, logo: React.ReactNode, homeHref: string, chat: ChatLinks | null): FooterData {
  const { footer, settings } = ctx.bundle;
  const resolve = (links: typeof footer.links) =>
    links
      .filter((l) => l.visible)
      .map((l) => ({ label: l.label, href: ctx.href(l.link), external: ctx.isExternal(l.link) }))
      .filter((l): l is { label: string; href: string; external: boolean } => Boolean(l.href && l.label));
  const { email, phone } = settings.contact;
  const contact = footer.showContact && (email || phone || chat) ? { email, phone, whatsapp: chat ? { href: chat.href, label: chat.label } : null } : null;
  return {
    logo,
    homeHref,
    text: footer.text,
    links: resolve(footer.links),
    legalLinks: resolve(footer.legalLinks),
    contact,
    socials: footer.showSocials ? settings.socials.filter((s) => s.url) : [],
    copyright: footer.copyright.replaceAll("{jaar}", String(new Date().getFullYear())),
  };
}
