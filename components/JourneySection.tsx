"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { JOURNEY_STEPS } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";

export default function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 60%"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="border-b border-white/10 bg-[#09090b] py-20 text-[#f6f4ef] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#c81e24] uppercase">
              CHAPTER II · THE ARC
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-tight text-[#f6f4ef] uppercase sm:text-5xl lg:text-6xl">
              PROFESSIONAL JOURNEY.
            </h2>
          </div>
          <p className="font-editorial max-w-md text-xl italic text-zinc-400">
            How full-stack engineering, digital growth, and product strategy
            converged into an entrepreneurial craft.
          </p>
        </div>

        {/* Precision Scroll-Driven Timeline Spine */}
        <div className="relative mt-12 hidden h-px w-full bg-white/10 lg:block">
          <motion.div
            style={prefersReduced ? { scaleX: 1 } : { scaleX: lineScaleX }}
            className="h-full origin-left bg-gradient-to-r from-[#c81e24] via-[#d6b88d] to-[#c81e24]"
          />
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY_STEPS.map((step, idx) => (
            <motion.article
              key={step.phase}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: MOTION_EASE.builder,
              }}
              className="group relative flex flex-col rounded-2xl border border-white/10 bg-[#111114] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#d6b88d]/45 hover:shadow-[0_20px_40px_-20px_rgba(200,30,36,0.25)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-[11px] font-bold tracking-widest text-[#c81e24]">
                  {step.phase}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#d6b88d]/50 transition-colors group-hover:bg-[#c81e24]" />
              </div>

              <p className="mt-3 font-mono-label text-[10px] font-semibold tracking-[0.18em] text-[#d6b88d]/80 uppercase">
                {step.chapter}
              </p>

              <h3 className="mt-2 text-lg font-bold text-[#f6f4ef]">
                {step.title}
              </h3>

              <p className="mt-1.5 font-mono-label text-[11px] font-medium text-zinc-400">
                {step.focus}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                {step.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
