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
      className="relative z-10 border-b border-zinc-200/70 bg-white/30 py-20 transition-colors duration-300 dark:border-white/10 dark:bg-[#09090b]/30 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-label text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
            Experience
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Applied product &amp; growth work
          </h2>
        </div>

        {/* Scroll-Drawn Laser Timeline Spine */}
        <div className="relative mt-12 pl-6 sm:pl-10" style={{ perspective: 1000 }}>
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-1.5 w-[2px] bg-zinc-200 dark:bg-white/10"
          >
            <motion.div
              style={prefersReduced ? { scaleY: 1 } : { scaleY: spineScaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-emerald-500 via-teal-400 to-emerald-500 shadow-[0_0_16px_rgba(16,185,129,0.75)] dark:from-emerald-400"
            />
          </div>

          <div className="space-y-6">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <motion.article
                key={item.role + item.organization}
                initial={
                  prefersReduced
                    ? false
                    : { opacity: 0, x: 42, rotateY: 10, scale: 0.96 }
                }
                whileInView={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-7 -left-[25px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#fafafa] bg-emerald-500 shadow-[0_0_16px_rgba(16,185,129,0.85)] dark:border-[#09090b] dark:bg-emerald-400 sm:-left-[41px]"
                >
                  <span className="h-full w-full animate-ping rounded-full bg-emerald-400/50" />
                </span>
                <SpotlightCard className="rounded-2xl border border-zinc-200/90 bg-white/85 p-6 shadow-md backdrop-blur-md transition-colors dark:border-white/10 dark:bg-[#111113]/85 dark:shadow-none sm:p-8">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-emerald-600 dark:text-emerald-400">
                        {item.organization}
                      </p>
                    </div>
                    <span className="w-fit rounded-md border border-zinc-200 bg-zinc-100 px-3 py-1 font-mono-label text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                      {item.scope}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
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
