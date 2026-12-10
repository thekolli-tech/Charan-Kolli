"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EXPERIENCE_ITEMS } from "@/data/portfolio";

export default function ExperienceSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative z-10 border-b border-white/10 bg-[#09090b]/75 py-20 backdrop-blur-xs sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-label text-xs font-semibold tracking-wider text-emerald-400 uppercase">
            Experience
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Applied product &amp; growth work
          </h2>
        </div>

        <div className="mt-10 space-y-5">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <motion.article
              key={item.role + item.organization}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl border border-white/10 bg-[#111113] p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-lg font-bold text-white">{item.role}</h3>
                  <p className="mt-0.5 text-sm font-medium text-emerald-400">
                    {item.organization}
                  </p>
                </div>
                <span className="w-fit rounded-md border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-label text-[11px] text-zinc-300">
                  {item.scope}
                </span>
              </div>

              <ul className="mt-5 space-y-2 text-sm leading-relaxed text-zinc-300">
                {item.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500"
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
