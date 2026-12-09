"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PERSONAL_BRAND } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";
import { SlideDown } from "./ScrollAnimations";

export default function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative z-10 border-y border-[#e5b94c]/20 bg-[#050711]/72 py-24 backdrop-blur-sm sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SlideDown>
          <p className="font-mono-label text-xs font-bold tracking-[0.28em] text-[#e5b94c] uppercase">
            01 · THE PRESERVER&apos;S MINDSET
          </p>
          <h2 className="font-display mt-3 text-5xl leading-[0.95] text-[#f8f5ee] uppercase sm:text-7xl lg:text-8xl">
            THINK. ARCHITECT.{" "}
            <span className="bg-gradient-to-r from-[#e5b94c] to-[#38bdf8] bg-clip-text text-transparent">
              PRESERVE.
            </span>
          </h2>
        </SlideDown>

        {/* Monumental Editorial Typography — No Boxed Clutter */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            {PERSONAL_BRAND.introParagraphs.map((para, idx) => (
              <motion.p
                key={idx}
                initial={prefersReduced ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.12,
                  ease: MOTION_EASE.ambition,
                }}
                className="font-editorial text-2xl leading-relaxed text-[#f8f5ee]/90 sm:text-3xl"
              >
                {para}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.65, ease: MOTION_EASE.precision }}
            className="flex flex-col justify-between border-l border-[#e5b94c]/30 pl-6 sm:pl-8 lg:col-span-5"
          >
            <div>
              <p className="font-mono-label text-[11px] font-bold tracking-[0.24em] text-[#38bdf8] uppercase">
                CORE ENGINEERING STACK
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {PERSONAL_BRAND.primaryStack.map((tech) => (
                  <span
                    key={tech}
                    className="border-b border-[#e5b94c]/40 pb-1 font-mono-label text-xs font-semibold tracking-wider text-[#f8f5ee]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <p className="font-mono-label text-[11px] font-bold tracking-[0.24em] text-[#e5b94c] uppercase">
                DOMAINS OF EXECUTION
              </p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                {PERSONAL_BRAND.interests.map((interest) => (
                  <span
                    key={interest}
                    className="text-sm font-medium text-slate-300"
                  >
                    · {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
