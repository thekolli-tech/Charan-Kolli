"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { JOURNEY_STEPS } from "@/data/portfolio";

export default function JourneySection() {
  const trackRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Scroll-driven horizontal camera pan across journey cards on desktop
  const panX = useTransform(scrollYProgress, [0, 1], ["0%", "-52%"]);

  return (
    <section
      ref={trackRef}
      id="journey"
      className="relative z-10 border-b border-white/10 bg-[#111113]/75 backdrop-blur-xs lg:h-[220vh]"
    >
      <div className="overflow-hidden py-20 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-label text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                Professional Journey
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                From engineering foundations to product leadership
              </h2>
            </div>
            <p className="hidden font-mono-label text-xs text-zinc-400 lg:block">
              SCROLL TO PAN →
            </p>
          </div>
        </div>

        {/* Desktop Horizontal Camera Pan Track */}
        <div className="mt-12 hidden overflow-hidden lg:block">
          <motion.div
            style={prefersReduced ? undefined : { x: panX }}
            className="flex w-max gap-8 px-12"
          >
            {JOURNEY_STEPS.map((step, idx) => (
              <article
                key={step.phase}
                className="w-[460px] shrink-0 rounded-2xl border border-white/10 bg-[#09090b]/90 p-8 backdrop-blur-md"
              >
                <span className="font-mono-label text-xs font-semibold text-emerald-400">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-1.5 font-mono-label text-xs text-zinc-400">
                  {step.focus}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {step.description}
                </p>
              </article>
            ))}
          </motion.div>
        </div>

        {/* Mobile / Tablet Vertical Stack */}
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:hidden">
          {JOURNEY_STEPS.map((step, idx) => (
            <article
              key={step.phase}
              className="rounded-2xl border border-white/10 bg-[#09090b]/90 p-6"
            >
              <span className="font-mono-label text-xs font-semibold text-blue-400">
                0{idx + 1}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-1 font-mono-label text-[11px] text-zinc-400">
                {step.focus}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
