"use client";

import React from "react";
import { motion } from "framer-motion";
import { JOURNEY_STEPS } from "@/data/portfolio";

export default function JourneySection() {
  return (
    <section
      id="journey"
      className="border-b border-[#e4e2dc] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-label text-xs font-bold tracking-[0.2em] text-[#c81e24] uppercase">
            PROGRESSION & DIRECTION
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-tight text-[#111111] uppercase sm:text-5xl">
            PROFESSIONAL JOURNEY.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#52525b] sm:text-base">
            From writing full-stack software to driving digital growth and
            shipping complete SaaS and e-commerce products.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY_STEPS.map((step, idx) => (
            <motion.article
              key={step.phase}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group relative flex flex-col rounded-2xl border border-[#e4e2dc] bg-[#f8f7f4] p-6 transition-all hover:-translate-y-1 hover:border-[#c81e24]/50 hover:shadow-md"
            >
              <span className="font-mono-label text-xs font-bold tracking-widest text-[#c81e24]">
                {step.phase}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#111111]">
                {step.title}
              </h3>
              <p className="mt-1 font-mono-label text-[11px] font-medium text-[#52525b]">
                {step.focus}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#3f3f46]">
                {step.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
