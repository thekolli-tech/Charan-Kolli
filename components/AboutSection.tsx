"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PERSONAL_BRAND } from "@/data/portfolio";
import { SlideDown } from "./ScrollAnimations";
import { UrdhvaPundraMark } from "./VishnuMotifs";

const PHILOSOPHY_BEATS = [
  {
    code: "01 · ORIGIN",
    heading: "The Entrepreneurial Spark",
    quote: "Ideas only matter when they survive contact with the real world.",
    body: PERSONAL_BRAND.introParagraphs[0],
    tags: ["Entrepreneurship", "Product Vision", "Execution"],
  },
  {
    code: "02 · ARCHITECTURE",
    heading: "Engineering Meets Intelligence",
    quote: "Code is the medium; preserving order and solving real problems is the goal.",
    body: PERSONAL_BRAND.introParagraphs[1],
    tags: ["Software Development", "Artificial Intelligence", "SaaS Product Development"],
  },
  {
    code: "03 · REACH",
    heading: "Distribution & Brand Strategy",
    quote: "Even cosmic creation needs a voice that resonates across the market.",
    body: "Combining product engineering with Meta advertising, digital marketing, brand strategy, and client communication ensures every solution reaches and resonates with its audience.",
    tags: ["Digital Marketing", "Business Development", "Brand Strategy"],
  },
  {
    code: "04 · CORE",
    heading: "Technical Foundation",
    quote: "Grounded in timeless fundamentals, built for modern scale.",
    body: "Built around a reliable full-stack core and practical AI workflows—moving cleanly from concept and architecture to launch.",
    tags: PERSONAL_BRAND.primaryStack,
  },
];

export default function AboutSection() {
  const [activeBeat, setActiveBeat] = useState(0);
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-x-clip border-b border-[#e5b94c]/25 bg-[#f8f5ee] py-20 text-[#090d1a] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-[#e5b94c]/20 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Sticky Left Sovereign Manifesto */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <SlideDown>
              <div className="flex items-center gap-2">
                <UrdhvaPundraMark className="h-5 w-5" />
                <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#b91c1c] uppercase">
                  CHAPTER I · THE PRESERVER&apos;S MINDSET
                </p>
              </div>
              <h2 className="font-display mt-2 text-5xl tracking-tight text-[#090d1a] uppercase sm:text-6xl">
                {PERSONAL_BRAND.name.toUpperCase()}.
              </h2>
            </SlideDown>

            <div className="mt-6 rounded-2xl border border-[#e5b94c]/40 bg-white p-6 shadow-xs">
              <p className="font-editorial text-2xl italic leading-snug text-[#090d1a] sm:text-3xl">
                &ldquo;{PHILOSOPHY_BEATS[activeBeat].quote}&rdquo;
              </p>
            </div>

            <div className="mt-7 space-y-2 border-t border-[#e5b94c]/30 pt-5">
              {PHILOSOPHY_BEATS.map((beat, idx) => (
                <button
                  key={beat.code}
                  type="button"
                  onClick={() => setActiveBeat(idx)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-all ${
                    activeBeat === idx
                      ? "bg-[#050711] text-[#f8f5ee]"
                      : "text-slate-600 hover:bg-[#e5b94c]/15 hover:text-[#090d1a]"
                  }`}
                >
                  <span className="font-mono-label text-[11px] font-bold tracking-wider uppercase">
                    {beat.code} · {beat.heading}
                  </span>
                  <span
                    className={`h-2 w-2 rotate-45 ${
                      activeBeat === idx ? "bg-[#e5b94c]" : "bg-[#38bdf8]/50"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Scrolling Right Philosophy Pillars (PopUp) */}
          <div className="space-y-6 lg:col-span-7">
            {PHILOSOPHY_BEATS.map((beat, idx) => (
              <motion.article
                key={beat.code}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.88, y: 34 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                onViewportEnter={() => setActiveBeat(idx)}
                viewport={{ once: false, amount: 0.45 }}
                transition={{ type: "spring", stiffness: 240, damping: 22 }}
                onMouseEnter={() => setActiveBeat(idx)}
                className={`rounded-3xl border p-7 transition-all duration-300 sm:p-8 ${
                  activeBeat === idx
                    ? "border-[#e5b94c] bg-white shadow-[0_24px_50px_-24px_rgba(14,165,233,0.22)]"
                    : "border-slate-200 bg-white/80"
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="font-mono-label text-[11px] font-bold tracking-[0.2em] text-[#b91c1c] uppercase">
                    {beat.code}
                  </span>
                  <span className="font-mono-label text-[10px] text-slate-500">
                    0{idx + 1} / 0{PHILOSOPHY_BEATS.length}
                  </span>
                </div>

                <h3 className="font-editorial mt-4 text-3xl font-bold text-[#090d1a]">
                  {beat.heading}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-slate-700">
                  {beat.body}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {beat.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#e5b94c]/40 bg-[#f8f5ee] px-3 py-1 font-mono-label text-[11px] font-semibold text-[#090d1a]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
