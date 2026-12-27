import Button from "@/components/Button";
import ContactForm from "@/components/ContactForm";
import Eyebrow from "@/components/Eyebrow";
import FadeIn from "@/components/FadeIn";
import GorillaMark from "@/components/GorillaMark";
import type { CtaValue } from "@/lib/cms/fields";
import { serviceSlug } from "@/lib/cms/render";
import { CheckIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/lib/icons";
import { displayPhone, telHref, whatsappChat } from "@/lib/whatsapp";
import { bgClass, list, PosterTitle, str, Tally, Title, type BlockProps } from "./shared";

export function HeroBlock({ data, ctx }: BlockProps) {
  const primary = data.primaryCta as CtaValue;
  const { contact } = ctx.bundle.settings;
  const chat = whatsappChat(contact);
  const chatLabel = str(data.chatLabel);
  const phone = telHref(contact.phone);
  const callLabel = str(data.callLabel);
  const number = displayPhone(contact.phone);
  const trustPoints = list<string>(data.trustPoints).filter(Boolean);
  const exampleText = str(data.exampleText);
  const exampleResult = str(data.exampleResult);

  return (
    <section className="relative bg-ink text-paper">
      <div className="mx-auto max-w-site px-6 lg:grid lg:min-h-[min(calc(100svh-3rem),52rem)] lg:grid-cols-2">
        {/* The menu covers the top 4.5rem, so the text gets that much extra room above it to sit in the visible middle. */}
        <div className="rise flex flex-col justify-center pb-12 pt-24 lg:pb-16 lg:pr-12 lg:pt-[8.5rem]">
          {str(data.eyebrow) && (
            <p className="flex items-center gap-2 text-sm font-medium text-paper/70">
              <MapPinIcon className="h-4 w-4 shrink-0 text-accent" />
              {str(data.eyebrow)}
            </p>
          )}
          <PosterTitle
            as="h1"
            title={str(data.title)}
            highlight={str(data.highlight)}
            newLine={Boolean(data.highlightNewLine)}
            className="mt-5 max-w-[32rem]"
          />
          {str(data.intro) && <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-paper/70">{str(data.intro)}</p>}

          {/* One block as wide as the headline: applying on top, WhatsApp and the phone side by side below it. */}
          <div className="mt-8 flex max-w-[32rem] flex-col gap-3">
            <Button href={ctx.href(primary?.link)} newTab={ctx.isExternal(primary?.link)} arrow size="xl">
              {primary?.label}
            </Button>
            {((chat && chatLabel) || (phone && callLabel)) && (
              <div className="flex flex-wrap gap-3">
                {chatLabel && (
                  <Button href={chat} newTab variant="outline-light" icon={<WhatsAppIcon className="h-5 w-5 shrink-0 text-whatsapp" />} className="flex-1">
                    {chatLabel}
                  </Button>
                )}
                {callLabel && (
                  <Button
                    href={phone}
                    variant="outline-light"
                    icon={<PhoneIcon className="h-5 w-5 shrink-0" />}
                    className="flex-1 lg:whitespace-nowrap"
                    ariaLabel={`${callLabel}: ${number}`}
                  >
                    {/* A phone can dial straight away; on a computer the number itself is what helps. */}
                    <span className="lg:hidden">{callLabel}</span>
                    <span className="hidden tabular-nums lg:inline">{number}</span>
                  </Button>
                )}
              </div>
            )}
          </div>

          {trustPoints.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/70">
              {trustPoints.map((point, i) => (
                <li key={i} className="flex items-center gap-2">
                  <span aria-hidden="true" className="h-3.5 w-0.5 bg-accent" />
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* The poster half: the gorilla in black on yellow, like a road sign, standing on the line above what a day can bring in. */}
      <div className="bg-accent text-on-accent lg:absolute lg:inset-y-0 lg:left-1/2 lg:right-0">
        <div className="mx-auto flex h-full max-w-site flex-col px-6 pb-8 pt-10 lg:max-w-none lg:px-12 lg:pb-12 lg:pt-28">
          <div className="relative lg:min-h-0 lg:flex-1">
            <GorillaMark watermark position="bottom" className="mx-auto w-[88%] max-w-md lg:absolute lg:inset-0 lg:aspect-auto lg:w-auto lg:max-w-none" />
          </div>
          {exampleText && exampleResult && (
            <div className="border-t-2 border-ink pt-5">
              {str(data.exampleLabel) && <p className="text-sm font-medium">{str(data.exampleLabel)}</p>}
              <p className="mt-3 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
                <span className="flex items-center gap-4">
                  <Tally count={parseInt(exampleText, 10) || 0} />
                  <span className="display text-subtitle">{exampleText}</span>
                </span>
                <span className="display text-[2.25rem] leading-none tabular-nums md:text-[2.75rem]">{exampleResult}</span>
              </p>
              {str(data.exampleNote) && <p className="mt-3 text-sm">{str(data.exampleNote)}</p>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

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
