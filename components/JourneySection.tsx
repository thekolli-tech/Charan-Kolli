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
  const trackSkew = useTransform(scrollYProgress, [0, 0.5, 1], [-1.5, 0, 1.5]);

  return (
    <section
      ref={trackRef}
      id="journey"
      className="relative z-10 border-b border-zinc-200/70 bg-zinc-50/30 transition-colors duration-300 dark:border-white/10 dark:bg-[#111113]/30 lg:h-[220vh]"
    >
      <div className="overflow-hidden py-20 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-center lg:py-0">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono-label text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
                Professional Journey
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
                From engineering foundations to product leadership
              </h2>
            </div>
            <div className="hidden items-center gap-3 lg:flex">
              <span className="font-mono-label text-xs text-zinc-500 dark:text-zinc-400">
                SCROLL TO PAN →
              </span>
              <div className="h-1.5 w-24 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                <motion.div
                  style={
                    prefersReduced
                      ? { scaleX: 1 }
                      : { scaleX: scrollYProgress }
                  }
                  className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 to-teal-400"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Horizontal Camera Pan Track */}
        <div
          className="mt-12 hidden overflow-hidden lg:block"
          style={{ perspective: 1200 }}
        >
          <motion.div
            style={
              prefersReduced ? undefined : { x: panX, skewY: trackSkew }
            }
            className="flex w-max gap-8 px-12"
          >
            {JOURNEY_STEPS.map((step, idx) => (
              <motion.article
                key={step.phase}
                whileHover={
                  prefersReduced
                    ? undefined
                    : { y: -8, scale: 1.02, rotateY: -3 }
                }
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group relative w-[460px] shrink-0 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 p-8 shadow-lg backdrop-blur-md transition-colors hover:border-emerald-500/50 dark:border-white/10 dark:bg-[#09090b]/85 dark:shadow-none"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-emerald-500/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="font-mono-label text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-xl font-semibold text-zinc-900 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-1.5 font-mono-label text-xs text-zinc-500 dark:text-zinc-400">
                  {step.focus}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  {step.description}
                </p>
              </motion.article>
            ))}
          </motion.div>
        </div>

        {/* Mobile / Tablet Vertical Stack */}
        <div className="mx-auto mt-10 grid max-w-6xl gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:hidden">
          {JOURNEY_STEPS.map((step, idx) => (
            <motion.article
              key={step.phase}
              initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-2xl border border-zinc-200/90 bg-white/85 p-6 shadow-xs backdrop-blur-md transition-colors dark:border-white/10 dark:bg-[#09090b]/85 dark:shadow-none"
            >
              <span className="font-mono-label text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                0{idx + 1}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-zinc-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-1 font-mono-label text-[11px] text-zinc-500 dark:text-zinc-400">
                {step.focus}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {step.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
