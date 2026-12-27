/** An icon next to text. Bigger on phones, where it is also what people aim for. */
export const textIcon = "h-6 w-6 shrink-0 md:h-5 md:w-5";

const button =
  "inline-flex h-14 items-center justify-center gap-2.5 rounded-xl px-6 text-[1.0625rem] font-bold whitespace-nowrap transition-colors duration-150";

// The colours come from the ground a button is on (see site.css): applying is yellow, and black on yellow.
export const buttons = {
  go: `${button} bg-(--go) text-(--go-text) hover:bg-(--go-hover) active:bg-(--go-hover)`,
  line: `${button} border-2 border-(--text) text-(--text) hover:bg-(--text) hover:text-(--ground) active:bg-(--text) active:text-(--ground)`,
};
