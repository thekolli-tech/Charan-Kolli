"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EXPERIENCE_ITEMS } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";
import { SkewRise } from "./ScrollAnimations";

export default function ExperienceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative z-10 border-b border-[#e5b94c]/20 bg-[#050711]/75 py-24 backdrop-blur-sm sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SkewRise className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.28em] text-[#38bdf8] uppercase">
              05 · DHARMA OF EXECUTION
            </p>
            <h2 className="font-display mt-2 text-5xl text-[#f8f5ee] uppercase sm:text-6xl lg:text-7xl">
              EXPERIENCE.
            </h2>
          </div>
          <p className="font-editorial max-w-md text-xl italic text-slate-300">
            Applied ownership across SaaS engineering, digital marketing, and
            independent product launches.
          </p>
        </SkewRise>

        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.role + item.organization}
              initial={prefersReduced ? false : { opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: MOTION_EASE.precision,
              }}
              className="grid gap-6 py-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <span className="font-mono-label text-[10px] font-bold tracking-[0.22em] text-[#e5b94c] uppercase">
                  0{idx + 1} · {item.scope}
                </span>
                <h3 className="font-display mt-2 text-3xl text-[#f8f5ee] uppercase">
                  {item.role}
                </h3>
                <p className="font-mono-label mt-1 text-xs font-semibold text-[#38bdf8]">
                  {item.organization}
                </p>
              </div>

              <ul className="space-y-3 text-sm leading-relaxed text-slate-300 lg:col-span-7">
                {item.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#e5b94c]"
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
