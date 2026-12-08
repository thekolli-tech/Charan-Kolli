"use client";

import React from "react";
import { motion } from "framer-motion";
import { EXPERIENCE_ITEMS } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-[#e4e2dc] bg-[#f8f7f4] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-label text-xs font-bold tracking-[0.2em] text-[#c81e24] uppercase">
            EXECUTION & IMPACT
          </p>
          <h2 className="font-display mt-2 text-4xl tracking-tight text-[#111111] uppercase sm:text-5xl">
            EXPERIENCE.
          </h2>
        </div>

        <div className="mt-10 space-y-5">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.role + item.organization}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="rounded-2xl border border-[#e4e2dc] bg-white p-6 shadow-2xs sm:p-8"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-bold text-[#111111]">
                    {item.role}
                  </h3>
                  <p className="font-mono-label mt-1 text-xs font-semibold tracking-wider text-[#c81e24] uppercase">
                    {item.organization}
                  </p>
                </div>
                <span className="w-fit rounded-full border border-[#e4e2dc] bg-[#f8f7f4] px-3.5 py-1 font-mono-label text-[11px] font-medium text-[#52525b]">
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
      </div>
    </section>
  );
}
