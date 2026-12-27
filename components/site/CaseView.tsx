import { notFound } from "next/navigation";
import { createRenderCtx } from "@/lib/cms/render";
import type { Bundle } from "@/lib/cms/types";
import Chrome from "./Chrome";
import Photo from "./Photo";
import Sections from "./Sections";
import { RichText } from "./shared";
import { SmartLink, textLink, wrap } from "./ui";

export default function CaseView({ bundle, slug }: { bundle: Bundle; slug: string }) {
  const item = bundle.cases.find((c) => c.slug === slug);
  if (!item) notFound();
  const ctx = createRenderCtx(bundle);
  const closing = bundle.pages
    .find((p) => p.systemKey === "home")
    ?.sections.filter((s) => s.type === "closingCta" && !s.hidden)
    .slice(0, 1);

  return (
    <Chrome ctx={ctx}>
      <article className={`${wrap} pt-12 pb-18 lg:pt-22 lg:pb-32`}>
        <div className="text-center">
          {item.client && <p className="font-semibold">{item.client}</p>}
          <h1 className="head-1 mx-auto mt-2 max-w-[56rem]">{item.title}</h1>
          {item.summary && <p className="lead mx-auto mt-5 max-w-[38rem] text-(--soft) lg:mt-8">{item.summary}</p>}
        </div>
        {item.results.length > 0 && (
          <dl className="mt-9 grid gap-6 sm:grid-cols-3 lg:mt-14">
            {item.results.map((r, i) => (
              <div key={i} className="flex flex-col-reverse border-t-3 border-(--text) pt-4">
                <dt className="text-(--soft)">{r.label}</dt>
                <dd className="head-2">{r.value}</dd>
              </div>
            ))}
          </dl>
        )}
        {item.coverImage && <Photo ctx={ctx} image={item.coverImage} place="" sizes="(min-width: 1312px) 1200px, 100vw" className="mt-9 aspect-[4/3] rounded-photo md:aspect-[16/9] lg:mt-16" eager />}
        <div className="mx-auto mt-10 max-w-[42.5rem] lg:mt-20">
          <RichText html={item.body} />
        </div>
        {item.gallery.length > 0 && (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:gap-6">
            {item.gallery.map((id) => (
              <Photo key={id} ctx={ctx} image={id} place="" sizes="(min-width: 640px) 50vw, 100vw" className="aspect-[4/3] rounded-photo" />
            ))}
          </div>
        )}
        <p className="mt-12 text-center">
          <SmartLink href="/" className={textLink}>
            Terug naar de homepage
          </SmartLink>
        </p>
      </article>
      {closing && <Sections sections={closing} ctx={ctx} />}
    </Chrome>
  );
}
