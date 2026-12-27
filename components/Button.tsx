import Link from "next/link";
import { ArrowRightIcon } from "@/lib/icons";

type Variant = "primary" | "dark" | "light" | "outline-light" | "outline-dark";

type ButtonProps = {
  href: string | null;
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "lg" | "xl";
  arrow?: boolean;
  /** An icon in front of the text, e.g. the WhatsApp logo. */
  icon?: React.ReactNode;
  newTab?: boolean;
  className?: string;
  ariaLabel?: string;
};

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-hover active:bg-accent-hover",
  // Black sits on yellow and on light: a white ring with a black one around it shows on both.
  dark: "bg-ink text-paper hover:bg-ink-3 active:bg-ink-3 [--focus-inner:var(--color-paper)] [--focus-outer:var(--color-ink)]",
  light: "bg-paper text-ink hover:bg-mist active:bg-mist",
  "outline-light": "border border-white/30 text-paper hover:border-white/80 active:border-white/80",
  "outline-dark": "border border-ink/40 text-ink hover:border-ink active:border-ink",
};

// Tall enough for a thumb: 44px at the least, 56px for the main call to action.
const sizes = {
  md: "min-h-11 px-4 py-2 text-sm",
  lg: "min-h-12 px-6 py-3 text-base",
  xl: "min-h-14 px-6 py-3 text-base",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "lg",
  arrow = false,
  icon,
  newTab = false,
  className = "",
  ariaLabel,
}: ButtonProps) {
  if (!href || !children) return null;
  const classes = `group btn-text focus-ring inline-flex items-center justify-center gap-2 rounded-btn text-center font-semibold transition-[color,background-color,border-color,scale] duration-150 motion-safe:active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${className}`;
  const content = (
    <>
      {icon}
      {children}
      {arrow && <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />}
    </>
  );

  if (newTab || /^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}
