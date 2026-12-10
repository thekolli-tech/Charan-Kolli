"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PERSONAL_BRAND } from "@/data/portfolio";
import SpotlightCard from "./SpotlightCard";

const HEADING_WORDS = [
  "Product-minded",
  "engineering",
  "with",
  "business",
  "execution",
];

export default function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative z-10 border-b border-white/10 bg-[#09090b]/75 py-20 backdrop-blur-xs sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono-label text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              About Me
            </p>
            <h2 className="mt-2 flex flex-wrap gap-x-2.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {HEADING_WORDS.map((word, idx) => (
                <span key={word} className="inline-block overflow-hidden">
                  <motion.span
                    initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
                    whileInView={{ y: "0%", opacity: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-300">
              {PERSONAL_BRAND.introParagraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: 0.15 + idx * 0.1 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <SpotlightCard className="rounded-2xl border border-white/10 bg-[#111113]/90 p-6 backdrop-blur-md sm:p-7">
              <p className="font-mono-label text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                Professional Interests
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {PERSONAL_BRAND.interests.map((interest, idx) => (
                  <motion.span
                    key={interest}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                      delay: idx * 0.04,
                    }}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-500/40"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
