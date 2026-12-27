import { organizationJsonLd } from "@/lib/cms/metadata";
import { createRenderCtx, hasForm } from "@/lib/cms/render";
import type { Bundle } from "@/lib/cms/types";
import Chrome from "./Chrome";
import JsonLd from "./JsonLd";
import Sections from "./Sections";

/** A page from the CMS. The one with the application form has no bar with buttons that would cover it. */
export default function PageView({ bundle, page }: { bundle: Bundle; page: Bundle["pages"][number] }) {
  const ctx = createRenderCtx(bundle);
  return (
    <Chrome ctx={ctx} dock={!hasForm(page)}>
      {page.systemKey === "home" && bundle.mode === "live" && <JsonLd data={organizationJsonLd(bundle)} />}
      <Sections sections={page.sections} ctx={ctx} />
    </Chrome>
  );
}
