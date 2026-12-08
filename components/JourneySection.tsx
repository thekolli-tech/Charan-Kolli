"use client";

import React from "react";
import { motion } from "framer-motion";
import { JOURNEY_STEPS } from "@/data/portfolio";

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="border-b border-white/10 bg-[#09090b] py-20 text-[#f6f4ef] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#dc2626] uppercase">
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

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY_STEPS.map((step, idx) => (
            <motion.article
              key={step.phase}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group relative flex flex-col rounded-2xl border border-white/10 bg-[#111114] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#dc2626]/60 hover:shadow-[0_20px_40px_-20px_rgba(220,38,38,0.3)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-[11px] font-bold tracking-widest text-[#dc2626]">
                  {step.phase}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#dc2626]/60 transition-colors group-hover:bg-[#dc2626]" />
              </div>

              <p className="mt-3 font-mono-label text-[10px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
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
