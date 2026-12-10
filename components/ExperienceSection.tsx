"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { EXPERIENCE_ITEMS } from "@/data/portfolio";
import SpotlightCard from "./SpotlightCard";

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 60%"],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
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

        {/* Scroll-Drawn Timeline Spine */}
        <div className="relative mt-12 pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1.5 w-[2px] bg-white/10"
          >
            <motion.div
              style={prefersReduced ? { scaleY: 1 } : { scaleY: spineScaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-emerald-400 via-teal-400 to-emerald-500"
            />
          </div>

          <div className="space-y-6">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <motion.article
                key={item.role + item.organization}
                initial={prefersReduced ? false : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[25px] h-3 w-3 rounded-full border-2 border-[#09090b] bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)] sm:-left-[41px]"
                />
                <SpotlightCard className="rounded-2xl border border-white/10 bg-[#111113]/90 p-6 backdrop-blur-md sm:p-8">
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
                </SpotlightCard>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
