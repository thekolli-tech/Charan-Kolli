import React from "react";
import Link from "next/link";
import { PERSONAL_BRAND, PROJECTS } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090b] py-10 text-white">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <Link href="/" className="text-base font-bold text-white">
            {PERSONAL_BRAND.name}
          </Link>
          <p className="mt-1 text-xs text-zinc-400">
            {PERSONAL_BRAND.positioning}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400">
          {PROJECTS.map((p) => (
            <Link
              key={p.id}
              href={`/projects/${p.slug}`}
              className="transition-colors hover:text-white"
            >
              {p.name}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
