"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PERSONAL_BRAND } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";
import { SlideDown } from "./ScrollAnimations";

const STORY_BEATS = [
  {
    code: "BEAT 01",
    heading: "The Entrepreneurial Spark",
    quote: "Ideas only matter when they survive contact with the real world.",
    body: PERSONAL_BRAND.introParagraphs[0],
    tags: ["Entrepreneurship", "Product Vision", "Execution"],
  },
  {
    code: "BEAT 02",
    heading: "Engineering Meets Strategy",
    quote: "Code is the medium; solving a real business problem is the goal.",
    body: PERSONAL_BRAND.introParagraphs[1],
    tags: ["Software Development", "Artificial Intelligence", "SaaS Product Development"],
  },
  {
    code: "BEAT 03",
    heading: "Distribution & Brand Craft",
    quote: "A great product without positioning and growth remains invisible.",
    body: "Combining product engineering with Meta advertising, digital marketing, brand strategy, and client communication ensures every solution reaches and resonates with its audience.",
    tags: ["Digital Marketing", "Business Development", "Brand Strategy"],
  },
  {
    code: "BEAT 04",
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
      className="relative overflow-x-clip border-b border-[#e4e0d8] bg-[#f6f4ef] py-20 text-[#111111] sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-[#d6b88d]/25 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Sticky Left Narrative Stage */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <SlideDown>
              <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#c81e24] uppercase">
                CHAPTER I · THE STORY
              </p>
              <h2 className="font-display mt-2 text-5xl tracking-tight text-[#111111] uppercase sm:text-6xl">
                {PERSONAL_BRAND.name.toUpperCase()}.
              </h2>
            </SlideDown>

            <p className="font-editorial mt-5 text-2xl italic leading-snug text-[#27272a] sm:text-3xl">
              &ldquo;{STORY_BEATS[activeBeat].quote}&rdquo;
            </p>

            {/* Beat Progress Pills */}
            <div className="mt-8 space-y-2 border-t border-[#e4e0d8] pt-6">
              {STORY_BEATS.map((beat, idx) => (
                <button
                  key={beat.code}
                  type="button"
                  onClick={() => setActiveBeat(idx)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-all ${
                    activeBeat === idx
                      ? "bg-[#111111] text-[#f6f4ef]"
                      : "text-[#52525b] hover:bg-[#e4e0d8]/50 hover:text-[#111111]"
                  }`}
                >
                  <span className="font-mono-label text-[11px] font-bold tracking-wider uppercase">
                    {beat.code} · {beat.heading}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      activeBeat === idx ? "bg-[#c81e24]" : "bg-[#d6b88d]"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Scrolling Right Visual Story Beats */}
          <div className="space-y-6 lg:col-span-7">
            {STORY_BEATS.map((beat, idx) => (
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
                    ? "border-[#c81e24]/50 bg-white shadow-[0_24px_50px_-24px_rgba(200,30,36,0.2)]"
                    : "border-[#e4e0d8] bg-white/75"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-[11px] font-bold tracking-[0.2em] text-[#c81e24] uppercase">
                    {beat.code}
                  </span>
                  <span className="font-mono-label text-[10px] text-[#52525b]">
                    0{idx + 1} / 0{STORY_BEATS.length}
                  </span>
                </div>

                <h3 className="mt-3 text-2xl font-bold text-[#111111]">
                  {beat.heading}
                </h3>

                <p className="mt-3 text-base leading-relaxed text-[#3f3f46]">
                  {beat.body}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {beat.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#e4e0d8] bg-[#f6f4ef] px-3 py-1 font-mono-label text-[11px] font-semibold text-[#111111]"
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
