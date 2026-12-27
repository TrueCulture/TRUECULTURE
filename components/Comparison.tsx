export type ComparisonRow = { label: string; self: string; us: string };

type ComparisonProps = {
  rows: ComparisonRow[];
  selfLabel: string;
  usAccent: string;
  usLabel: string;
};

const COLUMNS = "md:grid md:grid-cols-[0.8fr_1fr_1.25fr]";

/**
 * Two choices side by side, on a dark background. One table for every screen: on a computer three
 * columns, on a phone each row stacks and names its two answers.
 */
export default function Comparison({ rows, selfLabel, usAccent, usLabel }: ComparisonProps) {
  const usTitle = [usAccent, usLabel].filter(Boolean).join(" ");

  return (
    <div role="table" aria-label={`${selfLabel} vergeleken met ${usTitle}`} className="border-b border-line">
      {/* On phones the column titles are only read out; each answer shows its own. */}
      <div role="row" className={`sr-only md:not-sr-only ${COLUMNS}`}>
        <div role="columnheader">
          <span className="sr-only">Onderdeel</span>
        </div>
        <div role="columnheader" className="px-6 pb-4 pt-6 text-sm font-medium text-paper/60">
          {selfLabel}
        </div>
        <div role="columnheader" className="border-t-2 border-accent bg-ink-2 px-6 pb-4 pt-6">
          <span className="wordmark text-base text-paper">
            {usAccent && <span className="text-accent">{usAccent}</span>}
            {usAccent && usLabel ? " " : ""}
            {usLabel}
          </span>
        </div>
      </div>
      {rows.map((row, i) => (
        <div key={i} role="row" className={`border-t border-line py-6 md:py-0 ${COLUMNS}`}>
          <div role="rowheader" className="font-semibold text-paper md:py-6 md:pr-6">
            {row.label}
          </div>
          <div role="cell" className="mt-3 text-paper/60 md:mt-0 md:px-6 md:py-6">
            <span aria-hidden="true" className="block text-sm text-paper/50 md:hidden">
              {selfLabel}
            </span>
            {row.self}
          </div>
          <div role="cell" className="mt-4 border-l-2 border-accent pl-4 text-paper md:mt-0 md:border-l-0 md:bg-ink-2 md:px-6 md:py-6">
            <span aria-hidden="true" className="block text-sm text-paper/50 md:hidden">
              {usTitle}
            </span>
            {row.us}
          </div>
        </div>
      ))}
    </div>
  );
}
