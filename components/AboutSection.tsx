"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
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
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 25%"],
  });

  // Scroll-driven circle-out iris reveal
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["circle(16% at 50% 50%)", "circle(125% at 50% 50%)"]
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative z-10 border-b border-zinc-200/70 bg-[#fafafa]/30 py-20 sm:py-24 dark:border-white/10 dark:bg-[#09090b]/30"
    >
      <motion.div
        style={prefersReduced ? undefined : { clipPath }}
        className="mx-auto max-w-6xl px-5 sm:px-8"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono-label text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              About Me
            </p>
            <h2
              className="mt-2 flex flex-wrap gap-x-2.5 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white"
              style={{ perspective: 700 }}
            >
              {HEADING_WORDS.map((word, idx) => (
                <span key={word} className="inline-block overflow-hidden">
                  <motion.span
                    initial={
                      prefersReduced
                        ? false
                        : { y: "100%", rotateX: -45, opacity: 0 }
                    }
                    whileInView={{ y: "0%", rotateX: 0, opacity: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block origin-bottom"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
              {PERSONAL_BRAND.introParagraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, y: 18, filter: "blur(4px)" }
                  }
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.5, delay: 0.15 + idx * 0.12 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>
          </div>

          <motion.div
            initial={
              prefersReduced ? false : { opacity: 0, scale: 0.9, rotateY: -12 }
            }
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="rounded-2xl border border-zinc-200/90 bg-white/85 p-6 shadow-md backdrop-blur-md sm:p-7 dark:border-white/10 dark:bg-[#111113]/85 dark:shadow-none">
              <p className="font-mono-label text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Professional Interests
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {PERSONAL_BRAND.interests.map((interest, idx) => (
                  <motion.span
                    key={interest}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.7 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: "some" }}
                    whileHover={
                      prefersReduced ? undefined : { scale: 1.07, y: -2 }
                    }
                    transition={{
                      type: "spring",
                      stiffness: 280,
                      damping: 18,
                      delay: idx * 0.04,
                    }}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-800 transition-colors hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200"
                  >
                    {interest}
                  </motion.span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
