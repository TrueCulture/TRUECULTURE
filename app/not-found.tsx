import { buttons } from "@/components/site/buttons";
import Chrome from "@/components/site/Chrome";
import { Heading, Lookout, SmartLink, wrap } from "@/components/site/ui";
import { createRenderCtx } from "@/lib/cms/render";
import { getLiveBundle } from "@/lib/cms/repo";
import { vacanciesPage } from "@/lib/cms/vacancy";

export default async function NotFound() {
  const bundle = await getLiveBundle();
  const ctx = createRenderCtx(bundle);
  const vacancies = vacanciesPage(bundle);
  const vacanciesHref = vacancies && ctx.pagePath(vacancies.id);
  return (
    <Chrome ctx={ctx}>
      <section className="on-accent pt-14 text-center lg:pt-24">
        <div className={wrap}>
          <Heading as="h1" title="Deze pagina" highlight="bestaat niet" className="head-1" />
          <p className="lead mx-auto mt-4 max-w-[30rem] lg:mt-7">De pagina die je zoekt is verplaatst of bestaat niet meer.</p>
          <div className="mt-7 flex flex-col gap-2 md:flex-row md:justify-center md:gap-3 lg:mt-10">
            <SmartLink href="/" className={buttons.go}>
              Terug naar home
            </SmartLink>
            {vacanciesHref && (
              <SmartLink href={vacanciesHref} className={buttons.line}>
                Bekijk de vacatures
              </SmartLink>
            )}
          </div>
        </div>
        <Lookout />
      </section>
    </Chrome>
  );
}
