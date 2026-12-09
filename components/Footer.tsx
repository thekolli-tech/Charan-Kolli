import React from "react";
import Link from "next/link";
import { PERSONAL_BRAND, PROJECTS } from "@/data/portfolio";
import { UrdhvaPundraMark } from "./VishnuMotifs";

export default function Footer() {
  return (
    <footer className="border-t border-[#e5b94c]/20 bg-[#04050c] py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div className="flex items-center gap-3">
          <UrdhvaPundraMark className="h-7 w-7" />
          <div>
            <Link href="/" className="font-display text-2xl tracking-wide text-[#f8f5ee]">
              {PERSONAL_BRAND.name.toUpperCase()}
            </Link>
            <p className="mt-0.5 font-mono-label text-[11px] tracking-wider text-[#e5b94c]">
              {PERSONAL_BRAND.positioning}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono-label text-[11px] tracking-wider text-slate-400">
          {PROJECTS.map((p) => (
            <Link
              key={p.id}
              href={`/projects/${p.slug}`}
              className="transition-colors hover:text-[#e5b94c]"
            >
              {p.name.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
