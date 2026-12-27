import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Voorbeeld", robots: { index: false, follow: false, nocache: true } };
export const dynamic = "force-dynamic";

export default async function PreviewLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    // The menu stays below the bar (see --banner in components/site/Chrome.tsx).
    <div className="pt-10" style={{ "--banner": "2.5rem" } as CSSProperties}>
      <div className="fixed inset-x-0 top-0 z-[60] flex h-10 items-center justify-center gap-4 bg-[#fece00] px-4 text-sm font-semibold text-[#050505]">
        <span>Voorbeeldweergave · niet-gepubliceerde wijzigingen zijn zichtbaar</span>
        <Link href="/admin" className="rounded-md bg-[#050505] px-3 py-1 text-xs text-white">
          Terug naar beheer
        </Link>
      </div>
      {children}
    </div>
  );
}
