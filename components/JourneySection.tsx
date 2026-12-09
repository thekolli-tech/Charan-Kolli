"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { JOURNEY_STEPS } from "@/data/portfolio";
import { CurtainWipe } from "./ScrollAnimations";

export default function JourneySection() {
  const trackRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Vertical scroll drives smooth horizontal cinema pan on desktop
  const horizontalX = useTransform(scrollYProgress, [0, 1], ["0%", "-64%"]);

  return (
    <section
      ref={trackRef}
      id="journey"
      className="relative z-10 border-b border-[#e5b94c]/20 bg-[#050711]/85 lg:h-[260vh]"
    >
      <div className="overflow-hidden py-20 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <CurtainWipe className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-label text-xs font-bold tracking-[0.28em] text-[#38bdf8] uppercase">
                02 · COSMIC EVOLUTION
              </p>
              <h2 className="font-display mt-2 text-5xl text-[#f8f5ee] uppercase sm:text-6xl lg:text-7xl">
                PROFESSIONAL JOURNEY.
              </h2>
            </div>
            <p className="font-mono-label text-[11px] tracking-[0.2em] text-[#e5b94c] uppercase">
              SCROLL TO TRAVERSE THE ARC →
            </p>
          </CurtainWipe>
        </div>

        {/* Desktop Horizontal Scroll Cinema Track */}
        <div className="mt-12 hidden overflow-hidden lg:block">
          <motion.div
            style={prefersReduced ? undefined : { x: horizontalX }}
            className="flex w-max gap-10 px-12"
          >
            {JOURNEY_STEPS.map((step, idx) => (
              <article
                key={step.phase}
                className="relative flex w-[560px] shrink-0 flex-col justify-between border-t border-l border-[#e5b94c]/35 bg-gradient-to-br from-[#0b1022]/90 to-[#050711]/95 p-10 backdrop-blur-md"
              >
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none absolute top-4 right-6 text-8xl text-[#e5b94c]/10"
                >
                  0{idx + 1}
                </span>
                <div>
                  <span className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#e5b94c] uppercase">
                    {step.chapter}
                  </span>
                  <h3 className="font-display mt-3 text-4xl text-[#f8f5ee] uppercase">
                    {step.title}
                  </h3>
                  <p className="mt-2 font-mono-label text-xs text-[#38bdf8]">
                    {step.focus}
                  </p>
                </div>
                <p className="font-editorial mt-8 text-2xl italic leading-relaxed text-slate-200">
                  {step.description}
                </p>
              </article>
            ))}
          </motion.div>
        </div>

        {/* Mobile / Tablet Clean Vertical Stack */}
        <div className="mx-auto mt-10 grid max-w-7xl gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:hidden">
          {JOURNEY_STEPS.map((step, idx) => (
            <article
              key={step.phase}
              className="border-t border-l border-[#e5b94c]/35 bg-[#0b1022]/85 p-6 backdrop-blur-md"
            >
              <span className="font-mono-label text-[10px] font-bold tracking-widest text-[#e5b94c]">
                0{idx + 1} · {step.chapter}
              </span>
              <h3 className="font-display mt-2 text-2xl text-[#f8f5ee] uppercase">
                {step.title}
              </h3>
              <p className="mt-1 font-mono-label text-[11px] text-[#38bdf8]">
                {step.focus}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
