import Link from "next/link";
import type { ReactNode } from "react";
import GorillaMark from "@/components/GorillaMark";
import { WhatsAppIcon } from "@/lib/icons";
import { displayPhone, telHref } from "@/lib/whatsapp";

export type FooterData = {
  logo: ReactNode;
  homeHref: string;
  text: string;
  links: { label: string; href: string; external: boolean }[];
  legalLinks: { label: string; href: string; external: boolean }[];
  contact: { email: string; phone: string; whatsapp: { href: string; label: string } | null } | null;
  socials: { platform: string; url: string }[];
  copyright: string;
};

// Every link is at least 44px tall, so it is easy to hit with a thumb.
const quietLink = "focus-ring inline-flex min-h-11 items-center gap-2 transition-colors duration-150 hover:text-paper";
const linkClass = `${quietLink} text-paper/70`;

function FooterLink({ href, external, className, children }: { href: string; external: boolean; className: string; children: ReactNode }) {
  return external ? (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export default function Footer({ data }: { data: FooterData }) {
  const phone = telHref(data.contact?.phone);
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-site px-6">
        <div className="grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-12 md:py-16">
          <div>
            <Link href={data.homeHref} className="focus-ring -my-1 inline-block py-1" aria-label="Naar de homepage">
              {data.logo}
            </Link>
            {data.text && <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/60">{data.text}</p>}
            {data.socials.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-x-6">
                {data.socials.map((s) => (
                  <li key={s.platform + s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className={`${linkClass} text-sm`}>
                      {s.platform}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {data.contact && (
            <div>
              <h2 className="text-sm font-medium text-paper/60">Contact</h2>
              <ul className="mt-2">
                {phone && (
                  <li>
                    <a href={phone} className={`${linkClass} tabular-nums`}>
                      {displayPhone(data.contact.phone)}
                    </a>
                  </li>
                )}
                {data.contact.whatsapp && (
                  <li>
                    <a href={data.contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
                      {data.contact.whatsapp.label}
                    </a>
                  </li>
                )}
                {data.contact.email && (
                  <li>
                    <a href={`mailto:${data.contact.email}`} className={linkClass}>
                      {data.contact.email}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          )}

          {data.links.length > 0 && (
            <nav aria-label="Footer">
              <h2 className="text-sm font-medium text-paper/60">Menu</h2>
              <ul className="mt-2">
                {data.links.map((link) => (
                  <li key={link.label + link.href}>
                    <FooterLink href={link.href} external={link.external} className={linkClass}>
                      {link.label}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-line py-6 text-sm text-paper/60">
          <p>{data.copyright}</p>
          {data.legalLinks.length > 0 && (
            <ul className="flex flex-wrap gap-x-6">
              {data.legalLinks.map((link) => (
                <li key={link.label + link.href}>
                  <FooterLink href={link.href} external={link.external} className={quietLink}>
                    {link.label}
                  </FooterLink>
                </li>
              ))}
            </ul>
          )}
          <GorillaMark watermark className="ml-auto h-8 text-accent max-sm:hidden" />
        </div>
      </div>
    </footer>
  );
}
