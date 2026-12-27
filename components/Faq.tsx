import { PlusIcon } from "@/lib/icons";

export type FaqItem = { question: string; answer: string };

export default function Faq({ items }: { items: FaqItem[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div className="border-t-2 border-ink">
      {items.map((f, i) => (
        <details key={i} className="group border-b border-ink/15">
          <summary className="focus-ring flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {f.question}
            <PlusIcon className="h-5 w-5 shrink-0 text-ink transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45" />
          </summary>
          <p className="max-w-2xl whitespace-pre-line pb-6 leading-relaxed text-ink/70">{f.answer}</p>
        </details>
      ))}
      <script
        type="application/ld+json"
        // JSON.stringify output with "<" escaped cannot break out of the script element.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </div>
  );
}
