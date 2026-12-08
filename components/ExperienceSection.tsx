"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EXPERIENCE_ITEMS } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";
import { BookPageSpread, SkewRise } from "./ScrollAnimations";

export default function ExperienceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="border-b border-[#d4af37]/30 bg-[#f7f2e7] py-20 text-[#161311] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SkewRise className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#b91c1c] uppercase">
              CHAPTER V · THE LEDGER
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-tight text-[#161311] uppercase sm:text-5xl lg:text-6xl">
              EXPERIENCE.
            </h2>
          </div>
          <p className="font-editorial max-w-md text-xl italic text-[#52525b]">
            Applied ownership across SaaS engineering, digital marketing, and
            independent web product launches.
          </p>
        </SkewRise>

        {/* Structured Precision Timeline with 3D BookPageSpread */}
        <BookPageSpread>
          <div className="relative mt-12 space-y-6 border-l-2 border-[#e4e0d8] pl-6 sm:pl-8">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.role + item.organization}
              initial={prefersReduced ? false : { opacity: 0, x: 48 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: MOTION_EASE.precision,
              }}
              className="relative rounded-3xl border border-[#e4e0d8] bg-white p-6 shadow-2xs transition-all hover:border-[#c81e24]/40 sm:p-8"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute top-8 -left-[33px] h-3.5 w-3.5 rounded-full border-2 border-[#d4af37] bg-[#b91c1c] sm:-left-[41px]"
              />

              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-bold text-[#111111]">
                    {item.role}
                  </h3>
                  <p className="font-mono-label mt-1 text-xs font-semibold tracking-wider text-[#c81e24] uppercase">
                    {item.organization}
                  </p>
                </div>
                <span className="w-fit rounded-full border border-[#d6b88d]/45 bg-[#d6b88d]/15 px-3.5 py-1 font-mono-label text-[11px] font-medium text-[#704e1e]">
                  {item.scope}
                </span>
              </div>

              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#3f3f46]">
                {item.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c81e24]"
                      aria-hidden="true"
                    />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
          </div>
        </BookPageSpread>
      </div>
    </section>
  );
}
