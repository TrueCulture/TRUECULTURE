import Link from "next/link";
import { applyLabel, createRenderCtx, serviceSlug } from "@/lib/cms/render";
import type { Bundle, BundleService } from "@/lib/cms/types";
import { breadcrumbJsonLd, employmentLabel, jobPostingJsonLd, paragraphsOf, regionsText, vacanciesPage } from "@/lib/cms/vacancy";
import { ClockIcon, EuroIcon, MapPinIcon } from "@/lib/icons";
import { vacancyPlaces } from "@/lib/photo-places";
import Chrome from "./Chrome";
import Clip, { hasVideo } from "./Clip";
import { swipe, swipeItem, VacancyTile } from "./home-blocks";
import JsonLd from "./JsonLd";
import { Points } from "./page-blocks";
import Photo from "./Photo";
import Sections from "./Sections";
import { room } from "./shared";
import { Actions, wrap } from "./ui";

/** A heading with what it is about next to it; on phones it goes below. */
const beside = "md:grid md:grid-cols-[1fr_1.6fr] md:gap-10";

/** A vacancy's own page: everything about the job, its photo and video, and the way to apply. */
export default function VacancyView({ bundle, service }: { bundle: Bundle; service: BundleService }) {
  const ctx = createRenderCtx(bundle, { vacancy: service });
  const listPage = vacanciesPage(bundle);
  const listHref = listPage ? ctx.pagePath(listPage.id) : null;
  const places = vacancyPlaces(serviceSlug(service));
  const facts = [
    { Icon: MapPinIcon, label: "Werkgebied", value: regionsText(service) },
    { Icon: ClockIcon, label: "Uren", value: employmentLabel(service.employmentType) },
    { Icon: EuroIcon, label: "Verdienen", value: service.payText },
  ].filter(({ value }) => value);
  const lists = [
    { title: "Wat je doet", items: service.points },
    { title: "Wat we vragen", items: service.requirements },
  ].filter(({ items }) => items.some((item) => item.trim()));
  const realVideo = hasVideo(ctx, service.video);
  const showsClip = realVideo || ctx.showPlaceholders;

  // The steps, questions and closing call of the homepage also serve every vacancy.
  const homeSections = bundle.pages.find((p) => p.systemKey === "home")?.sections.filter((s) => !s.hidden) ?? [];
  const firstOf = (type: string) => homeSections.filter((s) => s.type === type).slice(0, 1);
  const others = bundle.services.filter((s) => s.id !== service.id);
  const jobPosting = bundle.mode === "live" ? jobPostingJsonLd(bundle, service) : null;

  return (
    <Chrome ctx={ctx}>
      {jobPosting && <JsonLd data={jobPosting} />}
      {bundle.mode === "live" && <JsonLd data={breadcrumbJsonLd(bundle, service)} />}

      <section className={`${wrap} pt-3 lg:pt-8`}>
        {listHref && (
          <nav aria-label="Kruimelpad" className="text-base/6">
            <ol className="flex flex-wrap items-center gap-x-2 md:justify-center">
              <li>
                <Link href={listHref} className="flex min-h-11 items-center underline decoration-accent decoration-2 underline-offset-4">
                  {listPage?.title || "Vacatures"}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-(--soft)">
                {service.title}
              </li>
            </ol>
          </nav>
        )}
        <div className="md:text-center">
          <h1 className="head-1 mt-2 lg:mt-6">{service.title}</h1>
          <p className="lead mt-3 max-w-[38rem] text-(--soft) md:mx-auto lg:mt-6">{service.short}</p>
        </div>
        <dl className="mt-5 grid gap-2.5 md:flex md:justify-center md:gap-7 lg:mt-8 lg:gap-10">
          {facts.map(({ Icon, label, value }) => (
            <div key={label} className="flex gap-2.5">
              <dt>
                <Icon className="h-6.5 w-6.5 stroke-2" />
                <span className="sr-only">{label}</span>
              </dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <Actions ctx={ctx} label={applyLabel(service)} href={ctx.applyHref(service)} className="mt-7 lg:mt-10" />
        <Photo ctx={ctx} image={service.image} place={places.photo} sizes="(min-width: 1312px) 1200px, 100vw" className="mt-9 aspect-[4/3] rounded-photo md:aspect-[2/1] lg:mt-16" eager />
      </section>

      <section className={`${wrap} pt-14 pb-18 lg:pt-24 lg:pb-32`}>
        <div className="mx-auto grid max-w-[64rem] gap-12 lg:gap-20">
          {service.description && (
            <div className={beside}>
              <h2 className="head-2">Over de functie</h2>
              <div className="mt-4 grid gap-5 md:mt-0 lg:text-xl/8">
                {paragraphsOf(service.description).map((p, i) => (
                  <p key={i} className="whitespace-pre-line">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          )}
          {lists.map(({ title, items }) => (
            <div key={title} className={beside}>
              <h2 className="head-2">{title}</h2>
              <Points items={items} className="mt-5 md:mt-2 lg:text-xl/8" />
            </div>
          ))}
        </div>
      </section>

      <section className={`on-ink overflow-x-clip ${room(false)}`}>
        <div className={showsClip ? `${wrap} md:grid md:grid-cols-12 md:items-center md:gap-10` : wrap}>
          <div className={showsClip ? "md:col-span-7" : `mx-auto max-w-[64rem] ${beside}`}>
            <h2 className="head-2">Wat je krijgt</h2>
            <Points items={service.offer} className={`mt-6 text-lg/7 font-semibold lg:text-2xl/9 ${showsClip ? "lg:mt-10" : "md:mt-2"}`} />
          </div>
          {showsClip && (
            <figure className="mx-auto mt-12 w-[68%] max-w-76 md:col-span-4 md:col-start-9 md:mt-0 md:w-full">
              <Clip ctx={ctx} video={service.video} poster={service.videoPoster} place={places.video} about={service.videoCaption} sizes="304px" className="aspect-[9/16] rotate-2 rounded-photo" />
              {realVideo && service.videoCaption && <figcaption className="mt-5 text-center text-(--soft)">{service.videoCaption}</figcaption>}
            </figure>
          )}
        </div>
      </section>

      <Sections sections={[...firstOf("steps"), ...firstOf("faq")]} ctx={ctx} />

      {others.length > 0 && (
        <section className={`overflow-x-clip ${room(true)}`}>
          <div className={wrap}>
            <h2 className="head-2 text-center">Bekijk ook</h2>
          </div>
          <div className={`mx-auto mt-6 max-w-[82rem] ${swipe} md:grid md:grid-cols-3 md:gap-6 lg:mt-14 lg:px-14`}>
            {others.map((s) => (
              <div key={s.id} className={swipeItem}>
                <VacancyTile service={s} ctx={ctx} />
              </div>
            ))}
          </div>
        </section>
      )}

      <Sections sections={firstOf("closingCta")} ctx={ctx} />
    </Chrome>
  );
}
