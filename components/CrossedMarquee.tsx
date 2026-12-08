import React from "react";
import { MARQUEE_ITEMS } from "@/data/portfolio";

export default function CrossedMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative -my-2 overflow-hidden bg-[#09080b] py-10 sm:py-12"
    >
      {/* Gold-foil ribbon */}
      <div className="relative z-10 -mx-8 rotate-[2deg] border-y border-[#d4af37]/40 bg-[#141118] py-3.5 text-[#f7f2e7] shadow-md">
        <div className="flex w-max animate-marquee-left items-center gap-8 whitespace-nowrap">
          {repeated.map((item, idx) => (
            <span
              key={`gold-${idx}`}
              className="font-display flex items-center gap-8 text-lg tracking-wider uppercase sm:text-xl"
            >
              <span>{item}</span>
              <span className="text-[#d4af37]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Vermilion wax-seal ribbon */}
      <div className="relative z-20 -mx-8 -mt-4 -rotate-[1.8deg] bg-[#b91c1c] py-3.5 text-[#f7f2e7] shadow-xl">
        <div className="flex w-max animate-marquee-right items-center gap-8 whitespace-nowrap">
          {repeated.map((item, idx) => (
            <span
              key={`red-${idx}`}
              className="font-display flex items-center gap-8 text-lg tracking-wider uppercase sm:text-xl"
            >
              <span>{item}</span>
              <span className="text-[#d4af37]">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
