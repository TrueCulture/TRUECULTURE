"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const stripe = "h-[5px] rounded-[1px] bg-accent transition-[transform,opacity] duration-200";

/** The menu on phones, behind a button with the three stripes of the E in the logo. */
export default function Menu({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="ml-auto lg:hidden">
      <button
        ref={button}
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobiel-menu"
        aria-label={open ? "Menu sluiten" : "Menu openen"}
        className="-mr-2.5 grid h-12 w-12 content-center gap-[5px] px-2.5"
      >
        <span className={`${stripe} ${open ? "translate-y-2.5 rotate-45" : ""}`} />
        <span className={`${stripe} ${open ? "opacity-0" : ""}`} />
        <span className={`${stripe} ${open ? "-translate-y-2.5 -rotate-45" : ""}`} />
      </button>
      {/* The panel's ::before covers the rest of the page, so a tap next to the menu only closes it. */}
      {open && (
        <div
          id="mobiel-menu"
          onClick={() => setOpen(false)}
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-stone-800 bg-ink px-(--edge) pt-3 pb-6 before:fixed before:inset-0 before:-z-10 before:bg-ink/75"
        >
          {children}
        </div>
      )}
    </div>
  );
}
