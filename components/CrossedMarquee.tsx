import React from "react";
import { MARQUEE_ITEMS } from "@/data/portfolio";

export default function CrossedMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="relative -my-2 overflow-hidden bg-[#050711] py-10 sm:py-12"
    >
      {/* Celestial Neelamegha sapphire ribbon */}
      <div className="relative z-10 -mx-8 rotate-[2deg] border-y border-[#38bdf8]/30 bg-[#0b1022] py-3.5 text-[#f8f5ee] shadow-md">
        <div className="flex w-max animate-marquee-left items-center gap-8 whitespace-nowrap">
          {repeated.map((item, idx) => (
            <span
              key={`cyan-${idx}`}
              className="font-display flex items-center gap-8 text-lg tracking-wider uppercase sm:text-xl"
            >
              <span>{item}</span>
              <span className="text-[#38bdf8]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Pitambara Sacred Gold ribbon */}
      <div className="relative z-20 -mx-8 -mt-4 -rotate-[1.8deg] bg-[#e5b94c] py-3.5 text-[#050711] shadow-xl">
        <div className="flex w-max animate-marquee-right items-center gap-8 whitespace-nowrap">
          {repeated.map((item, idx) => (
            <span
              key={`gold-${idx}`}
              className="font-display flex items-center gap-8 text-lg tracking-wider uppercase sm:text-xl"
            >
              <span>{item}</span>
              <span className="text-[#e11d48]">•</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
