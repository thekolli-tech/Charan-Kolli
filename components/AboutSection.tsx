"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { PERSONAL_BRAND } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const cardParallaxY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden border-b border-[#e4e0d8] bg-[#f6f4ef] py-20 text-[#111111] sm:py-28"
    >
      {/* Subtle warm sandalwood atmospheric undertone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-[#d6b88d]/25 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Left Progressive Narrative */}
          <div className="lg:col-span-7">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, ease: MOTION_EASE.precision }}
              className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#c81e24] uppercase"
            >
              CHAPTER I · THE STORY
            </motion.p>

            <motion.h2
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: 0.05, ease: MOTION_EASE.ambition }}
              className="font-display mt-2 text-4xl tracking-tight text-[#111111] uppercase sm:text-5xl lg:text-6xl"
            >
              {PERSONAL_BRAND.name.toUpperCase()}.
            </motion.h2>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: 0.12, ease: MOTION_EASE.precision }}
              className="font-editorial mt-5 text-2xl italic leading-snug text-[#27272a] sm:text-3xl"
            >
              &ldquo;I believe in turning ideas into meaningful products through
              experimentation, technology and execution.&rdquo;
            </motion.p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#3f3f46] sm:text-lg">
              {PERSONAL_BRAND.introParagraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.45,
                    delay: 0.16 + idx * 0.08,
                    ease: MOTION_EASE.precision,
                  }}
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </div>

          {/* Right Editorial Spec Card with Subtle Parallax */}
          <motion.div
            style={prefersReduced ? undefined : { y: cardParallaxY }}
            className="lg:col-span-5"
          >
            <div className="rounded-3xl border border-[#e4e0d8] bg-white p-7 shadow-[0_24px_50px_-24px_rgba(17,17,17,0.14)] sm:p-8">
              <div className="flex items-center justify-between border-b border-[#e4e0d8] pb-4">
                <span className="font-display text-3xl text-[#111111]">
                  {PERSONAL_BRAND.monogram}
                </span>
                <span className="rounded-full border border-[#d6b88d]/45 bg-[#d6b88d]/15 px-3 py-1 font-mono-label text-[10px] font-bold tracking-[0.2em] text-[#855e28] uppercase">
                  CORE ARCHITECTURE
                </span>
              </div>

              <div className="mt-6">
                <p className="font-mono-label text-[11px] font-bold tracking-[0.18em] text-[#52525b] uppercase">
                  PRIMARY TECH STACK
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PERSONAL_BRAND.primaryStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#e4e0d8] bg-[#f6f4ef] px-3 py-1.5 font-mono-label text-xs font-semibold text-[#111111] transition-colors hover:border-[#c81e24]/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <p className="font-mono-label text-[11px] font-bold tracking-[0.18em] text-[#52525b] uppercase">
                  EXPERIENCE &amp; INTERESTS
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PERSONAL_BRAND.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-[#111111]/15 bg-[#111111]/[0.03] px-3 py-1 text-xs font-medium text-[#27272a]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
