"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PERSONAL_BRAND } from "@/data/portfolio";
import { BookPageSpread, SlideDown } from "./ScrollAnimations";

const STORY_BEATS = [
  {
    code: "PAGE 01",
    heading: "The Entrepreneurial Spark",
    quote: "Ideas only matter when they survive contact with the real world.",
    body: PERSONAL_BRAND.introParagraphs[0],
    tags: ["Entrepreneurship", "Product Vision", "Execution"],
  },
  {
    code: "PAGE 02",
    heading: "Engineering Meets Strategy",
    quote: "Code is the medium; solving a real business problem is the goal.",
    body: PERSONAL_BRAND.introParagraphs[1],
    tags: ["Software Development", "Artificial Intelligence", "SaaS Product Development"],
  },
  {
    code: "PAGE 03",
    heading: "Distribution & Brand Craft",
    quote: "A great product without positioning and growth remains invisible.",
    body: "Combining product engineering with Meta advertising, digital marketing, brand strategy, and client communication ensures every solution reaches and resonates with its audience.",
    tags: ["Digital Marketing", "Business Development", "Brand Strategy"],
  },
  {
    code: "PAGE 04",
    heading: "Core Technical Foundation",
    quote: "Grounded in fundamentals, curious about modern possibilities.",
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
      className="relative overflow-x-clip border-b border-[#d4af37]/30 bg-[#f7f2e7] py-20 text-[#161311] sm:py-28"
    >
      {/* Subtle Book Spine Gutter on Desktop */}
      <div
        aria-hidden="true"
        className="book-gutter pointer-events-none absolute inset-y-0 left-1/2 hidden w-20 -translate-x-1/2 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Page (Sticky): Illuminated Drop-Cap & Chapter Summary */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <SlideDown>
              <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#b91c1c] uppercase">
                CHAPTER I · THE SPARK &amp; MINDSET
              </p>
              <h2 className="font-display mt-2 text-5xl tracking-tight text-[#161311] uppercase sm:text-6xl">
                {PERSONAL_BRAND.name.toUpperCase()}.
              </h2>
            </SlideDown>

            {/* Illuminated Drop-Cap Paragraph */}
            <div className="mt-6 rounded-2xl border border-[#d4af37]/40 bg-[#efe6d5]/70 p-6 shadow-xs">
              <p className="font-editorial text-2xl italic leading-snug text-[#161311] sm:text-3xl">
                <span className="font-display float-left mr-3 mt-1 inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[#d4af37] bg-[#161311] text-3xl not-italic text-[#d4af37]">
                  &ldquo;
                </span>
                {STORY_BEATS[activeBeat].quote}&rdquo;
              </p>
            </div>

            {/* Chapter Page Index */}
            <div className="mt-7 space-y-2 border-t border-[#d4af37]/30 pt-5">
              {STORY_BEATS.map((beat, idx) => (
                <button
                  key={beat.code}
                  type="button"
                  onClick={() => setActiveBeat(idx)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-all ${
                    activeBeat === idx
                      ? "bg-[#161311] text-[#f7f2e7]"
                      : "text-[#52525b] hover:bg-[#efe6d5] hover:text-[#161311]"
                  }`}
                >
                  <span className="font-mono-label text-[11px] font-bold tracking-wider uppercase">
                    {beat.code} · {beat.heading}
                  </span>
                  <span
                    className={`h-2 w-2 rotate-45 ${
                      activeBeat === idx ? "bg-[#d4af37]" : "bg-[#b91c1c]/40"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Page: Scrolling Autobiography Pages with 3D BookPageSpread Turn */}
          <div className="space-y-6 lg:col-span-7">
            {STORY_BEATS.map((beat, idx) => (
              <BookPageSpread key={beat.code}>
                <motion.article
                  initial={prefersReduced ? false : { opacity: 0.7 }}
                  whileInView={{ opacity: 1 }}
                  onViewportEnter={() => setActiveBeat(idx)}
                  viewport={{ once: false, amount: 0.45 }}
                  onMouseEnter={() => setActiveBeat(idx)}
                  className={`rounded-3xl border p-7 transition-all duration-300 sm:p-8 ${
                    activeBeat === idx
                      ? "border-[#d4af37] bg-white shadow-[0_24px_50px_-24px_rgba(185,28,28,0.18)]"
                      : "border-[#d4af37]/30 bg-white/80"
                  }`}
                >
                <div className="flex items-center justify-between border-b border-[#efe6d5] pb-3">
                  <span className="font-mono-label text-[11px] font-bold tracking-[0.2em] text-[#b91c1c] uppercase">
                    {beat.code}
                  </span>
                  <span className="font-mono-label text-[10px] text-[#78716c]">
                    FOLIO 0{idx + 1} / 0{STORY_BEATS.length}
                  </span>
                </div>

                <h3 className="font-editorial mt-4 text-3xl font-bold text-[#161311]">
                  {beat.heading}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#3f3f46]">
                  {beat.body}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {beat.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#d4af37]/40 bg-[#f7f2e7] px-3 py-1 font-mono-label text-[11px] font-semibold text-[#161311]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                </motion.article>
              </BookPageSpread>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
