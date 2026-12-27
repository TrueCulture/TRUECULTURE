type EyebrowProps = {
  children: React.ReactNode;
  tone?: "dark" | "light";
};

/** The quiet line above a heading that says what the section is about. */
export default function Eyebrow({ children, tone = "dark" }: EyebrowProps) {
  return <p className={`text-sm font-medium ${tone === "dark" ? "text-paper/60" : "text-ink/60"}`}>{children}</p>;
}
