import React from "react";
import { MARQUEE_ITEMS } from "@/data/portfolio";

export default function CrossedMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative -my-2 overflow-hidden bg-[#f8f7f4] py-10 sm:py-12"
    >
      {/* Black diagonal ribbon */}
      <div className="relative z-10 -mx-8 rotate-[2.2deg] bg-[#111111] py-3.5 text-white shadow-md">
        <div className="flex w-max animate-marquee-left items-center gap-8 whitespace-nowrap">
          {repeated.map((item, idx) => (
            <span
              key={`black-${idx}`}
              className="font-display flex items-center gap-8 text-lg tracking-wider uppercase sm:text-xl"
            >
              <span>{item}</span>
              <span className="text-[#c81e24]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Red diagonal ribbon */}
      <div className="relative z-20 -mx-8 -mt-4 -rotate-[2deg] bg-[#c81e24] py-3.5 text-white shadow-lg">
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
