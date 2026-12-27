"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * The bar with the apply, WhatsApp and call buttons at the bottom of a phone screen. It is there whenever
 * the page's own buttons (`data-actions`) are out of view, so there is always one way to respond on screen.
 * The browser's own bar can slide away or let the page shine through: below its edge the bar stays black, and
 * out of view it is hidden altogether.
 */
export default function Dock({ children }: { children: ReactNode }) {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const inView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) inView.add(target);
        else inView.delete(target);
      }
      setShown(inView.size === 0);
    });
    // The head is never in view. Watching it as well makes the observer report on a page without buttons too.
    for (const target of [document.head, ...document.querySelectorAll("[data-actions]")]) observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Snel contact"
      className={`on-ink fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-stone-800 px-[max(0.75rem,env(safe-area-inset-left),env(safe-area-inset-right))] pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] transition-[translate,visibility] duration-300 after:absolute after:inset-x-0 after:top-full after:h-24 after:bg-ink lg:hidden ${
        shown ? "" : "invisible translate-y-full"
      }`}
    >
      {children}
    </aside>
  );
}
