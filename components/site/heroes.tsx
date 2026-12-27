import ContactForm from "@/components/ContactForm";
import Eyebrow from "@/components/Eyebrow";
import FadeIn from "@/components/FadeIn";
import GorillaMark from "@/components/GorillaMark";
import { serviceSlug } from "@/lib/cms/render";
import { CheckIcon, WhatsAppIcon } from "@/lib/icons";
import { telHref, whatsappChat } from "@/lib/whatsapp";
import { bgClass, list, str, Title, type BlockProps } from "./shared";

export function PageHeroBlock({ data, layout }: BlockProps) {
  const Heading = layout.index === 0 ? "h1" : "h2";
  return (
    <section className="grain clip bg-ink">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--tc-accent)_7%,transparent),transparent_60%)]" />
      {Boolean(data.showWatermark) && (
        <GorillaMark watermark className="absolute -right-[8%] bottom-0 w-[80%] text-white/[0.055] md:-right-24 md:w-[680px] md:text-white/[0.045]" />
      )}
      <div className="relative mx-auto max-w-site px-6 pb-20 pt-40 md:pb-28 md:pt-48">
        {str(data.eyebrow) && (
          <FadeIn immediate>
            <Eyebrow>{str(data.eyebrow)}</Eyebrow>
          </FadeIn>
        )}
        <FadeIn immediate delay={80}>
          <Heading className="display mt-7 max-w-5xl text-fluid-6xl text-paper sm:text-7xl md:text-[calc(6.5rem*var(--tc-heading-scale))]">
            <Title title={str(data.title)} highlight={str(data.highlight)} />
          </Heading>
        </FadeIn>
        {str(data.intro) && (
          <FadeIn immediate delay={160}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/65">{str(data.intro)}</p>
          </FadeIn>
        )}
      </div>
    </section>
  );
}

export function ContactHeroBlock({ data, ctx, layout }: BlockProps) {
  const Heading = layout.index === 0 ? "h1" : "h2";
  const whatsapp = whatsappChat(ctx.bundle.settings.contact);
  const whatsappLabel = str(data.whatsappLabel);
  const phone = telHref(ctx.bundle.settings.contact.phone);
  return (
    <div className={layout.nextBg ? bgClass[layout.nextBg] : "bg-ink"}>
      <section className="grain clip rounded-b-panel bg-ink md:rounded-b-hero-lg">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top_left,color-mix(in_srgb,var(--tc-accent)_8%,transparent),transparent_55%)]" />
        <GorillaMark
          watermark
          className="absolute -right-[10%] top-24 w-[78%] max-w-[560px] text-white/[0.05] lg:-left-40 lg:bottom-0 lg:right-auto lg:top-auto lg:w-[760px] lg:max-w-none lg:text-white/[0.035]"
        />

        <div className="relative mx-auto grid max-w-site gap-14 px-6 pb-20 pt-36 md:pb-24 md:pt-44 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            {str(data.eyebrow) && (
              <FadeIn immediate>
                <Eyebrow>{str(data.eyebrow)}</Eyebrow>
              </FadeIn>
            )}
            <FadeIn immediate delay={80}>
              <Heading className="display mt-7 text-fluid-6xl text-paper sm:text-7xl md:text-8xl">
                <Title title={str(data.title)} highlight={str(data.highlight)} />
              </Heading>
            </FadeIn>
            {str(data.intro) && (
              <FadeIn immediate delay={160}>
                <p className="mt-7 max-w-md text-lg leading-relaxed text-paper/65">{str(data.intro)}</p>
              </FadeIn>
            )}
            {list<string>(data.bullets).length > 0 && (
              <FadeIn immediate delay={220}>
                <ul className="mt-10 space-y-4">
                  {list<string>(data.bullets).map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-paper/85">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            )}
            {whatsapp && whatsappLabel && (
              <FadeIn immediate delay={260}>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-9 inline-flex items-center gap-2.5 rounded-btn border border-white/15 px-5 py-3 text-sm font-semibold text-paper transition-colors hover:border-white/40"
                >
                  <WhatsAppIcon className="h-5 w-5 text-whatsapp" />
                  {whatsappLabel}
                </a>
              </FadeIn>
            )}
            {phone && (
              <FadeIn immediate delay={300}>
                <p className="mt-5 text-sm text-paper/65">
                  Liever meteen bellen?{" "}
                  <a href={phone} className="inline-block py-2 font-semibold text-paper underline decoration-accent decoration-2 underline-offset-4">
                    {ctx.bundle.settings.contact.phone}
                  </a>
                </p>
              </FadeIn>
            )}
          </div>

          <FadeIn immediate delay={120}>
            <div className="rounded-box bg-white p-7 shadow-card sm:p-10">
              {str(data.formTitle) && <h2 className="text-2xl font-semibold text-ink">{str(data.formTitle)}</h2>}
              {str(data.formIntro) && <p className="mt-2 text-ink/60">{str(data.formIntro)}</p>}
              <div className="mt-8">
                <ContactForm
                  config={ctx.bundle.forms}
                  formStyle={ctx.bundle.theme.layout.formStyle}
                  whatsapp={whatsapp && whatsappLabel ? { href: whatsapp, label: whatsappLabel } : null}
                  contact={ctx.bundle.settings.contact}
                  vacancies={ctx.bundle.services.map((s) => ({ slug: serviceSlug(s), title: s.title }))}
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
