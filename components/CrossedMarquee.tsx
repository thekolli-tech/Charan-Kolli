import React from "react";
import { MARQUEE_ITEMS } from "@/data/portfolio";

export default function CrossedMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative -my-2 overflow-hidden bg-[#09090b] py-10 sm:py-12"
    >
      {/* Ivory-ink ribbon */}
      <div className="relative z-10 -mx-8 rotate-[2deg] border-y border-white/15 bg-[#16161a] py-3.5 text-[#f6f4ef] shadow-md">
        <div className="flex w-max animate-marquee-left items-center gap-8 whitespace-nowrap">
          {repeated.map((item, idx) => (
            <span
              key={`dark-${idx}`}
              className="font-display flex items-center gap-8 text-lg tracking-wider uppercase sm:text-xl"
            >
              <span>{item}</span>
              <span className="text-[#dc2626]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Crimson diagonal ribbon */}
      <div className="relative z-20 -mx-8 -mt-4 -rotate-[1.8deg] bg-[#dc2626] py-3.5 text-white shadow-xl">
        <div className="flex w-max animate-marquee-right items-center gap-8 whitespace-nowrap">
          {repeated.map((item, idx) => (
            <span
              key={`red-${idx}`}
              className="font-display flex items-center gap-8 text-lg tracking-wider uppercase sm:text-xl"
            >
              <span>{item}</span>
              <span className="text-white/75">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
