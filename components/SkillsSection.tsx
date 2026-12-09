"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Code2, Sparkles, TrendingUp, Briefcase } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  software: <Code2 className="h-5 w-5 text-[#e5b94c]" aria-hidden="true" />,
  ai: <Sparkles className="h-5 w-5 text-[#38bdf8]" aria-hidden="true" />,
  growth: <TrendingUp className="h-5 w-5 text-[#e11d48]" aria-hidden="true" />,
  business: <Briefcase className="h-5 w-5 text-[#e5b94c]" aria-hidden="true" />,
};

const INSTRUMENT_BADGES: Record<string, string> = {
  software: "CHAKRA · ENGINEERING",
  ai: "SHANKHA · INTELLIGENCE",
  growth: "GADA · GROWTH FORCE",
  business: "PADMA · STRATEGY",
};

const CATEGORY_EXECUTION_NOTES: Record<string, string> = {
  software:
    "Architecting responsive frontends, typed APIs, and relational PostgreSQL schemas built for real-world SaaS workloads.",
  ai:
    "Embedding AI-assisted drafting, smart document workflows, and practical automation directly into user-facing products.",
  growth:
    "Driving measurable acquisition through Meta advertising campaigns, SEO, creative direction, and conversion-focused funnels.",
  business:
    "Aligning product architecture, brand positioning, and project execution with clear commercial outcomes.",
};

export default function SkillsSection() {
  const [selectedId, setSelectedId] = useState<string>(SKILL_CATEGORIES[0].id);
  const prefersReduced = useReducedMotion();

  const selectedCategory =
    SKILL_CATEGORIES.find((c) => c.id === selectedId) ?? SKILL_CATEGORIES[0];

  return (
    <section
      id="skills"
      className="border-b border-[#e5b94c]/25 bg-[#f8f5ee] py-20 text-[#090d1a] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: MOTION_EASE.precision }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#b91c1c] uppercase">
              CHAPTER III · CHATURBHUJA ARSENAL
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-tight text-[#090d1a] uppercase sm:text-5xl lg:text-6xl">
              SKILLS &amp; CAPABILITIES.
            </h2>
          </div>
          <p className="font-editorial max-w-md text-xl italic text-slate-600">
            Four instruments of execution—select a discipline to inspect its
            applied architecture.
          </p>
        </motion.div>

        {/* Radial Fan-Out Cards + Celestial Inspector */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {SKILL_CATEGORIES.map((category, idx) => {
              const isSelected = category.id === selectedId;
              return (
                <motion.button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedId(category.id)}
                  onMouseEnter={() => setSelectedId(category.id)}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, scale: 0.82, rotate: idx % 2 === 0 ? -2.5 : 2.5 }
                  }
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.07,
                    ease: MOTION_EASE.builder,
                  }}
                  className={`rounded-3xl border p-6 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#e5b94c] bg-white shadow-[0_18px_40px_-20px_rgba(229,185,76,0.45)]"
                      : "border-slate-200 bg-white/80 hover:border-[#090d1a]/30"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#050711]">
                        {CATEGORY_ICONS[category.id]}
                      </div>
                      <div>
                        <span className="font-mono-label block text-[9px] font-bold tracking-widest text-[#b91c1c] uppercase">
                          {INSTRUMENT_BADGES[category.id]}
                        </span>
                        <h3 className="text-base font-bold text-[#090d1a] uppercase">
                          {category.title}
                        </h3>
                      </div>
                    </div>
                    <span
                      className={`h-2.5 w-2.5 rotate-45 transition-colors ${
                        isSelected ? "bg-[#e5b94c]" : "bg-slate-300"
                      }`}
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-lg border px-3 py-1.5 font-mono-label text-xs font-semibold transition-colors ${
                          isSelected
                            ? "border-[#e5b94c]/50 bg-[#f8f5ee] text-[#090d1a]"
                            : "border-slate-200 bg-[#f8f5ee]/70 text-slate-700"
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Cosmic Codex Inspector */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 52 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, ease: MOTION_EASE.ambition }}
            className="lg:col-span-4"
          >
            <div className="sticky top-24 flex h-full flex-col justify-between rounded-3xl border border-[#e5b94c]/35 bg-[#050711] p-7 text-[#f8f5ee] shadow-xl">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-mono-label text-[10px] font-bold tracking-[0.2em] text-[#e5b94c] uppercase">
                    {INSTRUMENT_BADGES[selectedCategory.id]}
                  </span>
                  <span className="font-mono-label text-[10px] text-[#38bdf8]">
                    {selectedCategory.items.length} NODES
                  </span>
                </div>

                <h3 className="font-display mt-5 text-3xl text-[#f8f5ee] uppercase">
                  {selectedCategory.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {CATEGORY_EXECUTION_NOTES[selectedCategory.id]}
                </p>

                <div className="mt-6 space-y-2">
                  {selectedCategory.items.map((item, i) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-[#0b1022] px-3.5 py-2.5"
                    >
                      <span className="font-mono-label text-xs font-semibold text-[#f8f5ee]">
                        {item}
                      </span>
                      <span className="font-mono-label text-[10px] text-[#e5b94c]">
                        0{i + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-6 border-t border-white/10 pt-4 font-mono-label text-[10px] tracking-widest text-slate-400 uppercase">
                APPLIED IN PRODUCTION REALMS
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
