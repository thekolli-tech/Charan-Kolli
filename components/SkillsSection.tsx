"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";

const INSTRUMENT_LABELS: Record<string, { code: string; name: string }> = {
  software: { code: "I", name: "CHAKRA · ENGINEERING" },
  ai: { code: "II", name: "SHANKHA · INTELLIGENCE" },
  growth: { code: "III", name: "GADA · GROWTH FORCE" },
  business: { code: "IV", name: "PADMA · STRATEGY" },
};

export default function SkillsSection() {
  const [activeId, setActiveId] = useState<string>("software");
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative z-10 border-b border-[#e5b94c]/20 bg-[#050711]/75 py-24 backdrop-blur-sm sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.28em] text-[#e5b94c] uppercase">
              03 · CHATURBHUJA — FOUR ARMS OF EXECUTION
            </p>
            <h2 className="font-display mt-2 text-5xl text-[#f8f5ee] uppercase sm:text-6xl lg:text-7xl">
              SKILLS &amp; CAPABILITIES.
            </h2>
          </div>
          <p className="font-editorial max-w-md text-xl italic text-slate-300">
            Hover or select a cosmic pillar to illuminate its discipline.
          </p>
        </div>

        {/* 4 Monumental Light-Beam Pillars (Zero generic boxed grids, zero percentage bars) */}
        <div className="mt-16 grid border-y border-white/15 md:grid-cols-2 lg:grid-cols-4">
          {SKILL_CATEGORIES.map((cat, idx) => {
            const isActive = cat.id === activeId;
            const badge = INSTRUMENT_LABELS[cat.id];
            return (
              <motion.button
                key={cat.id}
                type="button"
                onClick={() => setActiveId(cat.id)}
                onMouseEnter={() => setActiveId(cat.id)}
                initial={prefersReduced ? false : { opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: MOTION_EASE.precision,
                }}
                className={`group relative flex flex-col justify-between border-b border-white/10 p-8 text-left transition-all duration-500 md:border-r md:border-b-0 last:md:border-r-0 ${
                  isActive
                    ? "bg-gradient-to-b from-[#e5b94c]/15 via-[#38bdf8]/5 to-transparent"
                    : "bg-transparent hover:bg-white/[0.02]"
                }`}
              >
                {/* Top Luminous Beam Indicator */}
                <span
                  aria-hidden="true"
                  className={`absolute top-0 right-0 left-0 h-[3px] transition-all duration-500 ${
                    isActive
                      ? "bg-gradient-to-r from-[#e5b94c] via-[#38bdf8] to-[#e5b94c] opacity-100"
                      : "opacity-0"
                  }`}
                />

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[10px] font-bold tracking-[0.22em] text-[#38bdf8] uppercase">
                      {badge.name}
                    </span>
                    <span className="font-display text-3xl text-[#e5b94c]/40 group-hover:text-[#e5b94c]">
                      {badge.code}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-3xl text-[#f8f5ee] uppercase">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-400">
                    {cat.subtitle}
                  </p>
                </div>

                <ul className="mt-8 space-y-2.5 border-t border-white/10 pt-6">
                  {cat.items.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2.5 font-mono-label text-xs font-semibold tracking-wider text-[#f8f5ee]"
                    >
                      <span
                        className={`h-1.5 w-1.5 rotate-45 transition-colors ${
                          isActive ? "bg-[#e5b94c]" : "bg-slate-500"
                        }`}
                      />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
