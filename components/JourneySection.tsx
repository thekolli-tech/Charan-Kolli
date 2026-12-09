"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { JOURNEY_STEPS } from "@/data/portfolio";

export default function JourneySection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="journey"
      className="border-b border-white/10 bg-[#111113] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-label text-xs font-semibold tracking-wider text-blue-400 uppercase">
            Professional Journey
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From engineering foundations to product leadership
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {JOURNEY_STEPS.map((step, idx) => (
            <motion.article
              key={step.phase}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl border border-white/10 bg-[#09090b] p-6"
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
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
