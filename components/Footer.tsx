import React from "react";
import Link from "next/link";
import { PERSONAL_BRAND, PROJECTS } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#050507] py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <Link href="/" className="font-display text-2xl tracking-wide text-[#f6f4ef]">
            {PERSONAL_BRAND.name.toUpperCase()}
          </Link>
          <p className="mt-1 font-mono-label text-[11px] tracking-wider text-[#d4af37]/80">
            {PERSONAL_BRAND.positioning} · Autobiography Edition
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 font-mono-label text-[11px] tracking-wider text-zinc-400">
          {PROJECTS.map((p) => (
            <Link
              key={p.id}
              href={`/projects/${p.slug}`}
              className="transition-colors hover:text-[#dc2626]"
            >
              {p.name.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
