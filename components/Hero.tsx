"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Z-depth camera push as user scrolls past the Hero
  const haloScale = useTransform(scrollYProgress, [0, 1], [1, 2.6]);
  const haloOpacity = useTransform(scrollYProgress, [0, 0.75], [0.55, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.85], [1, 1.16]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);
  const contentFilter = useTransform(
    scrollYProgress,
    [0.35, 0.85],
    ["blur(0px)", "blur(10px)"]
  );

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative z-10 border-b border-zinc-200 bg-[#fafafa]/70 dark:border-white/10 dark:bg-[#09090b]/70 lg:h-[145vh]"
    >
      <div className="relative flex min-h-[88vh] items-center overflow-hidden py-20 lg:sticky lg:top-0 lg:min-h-screen lg:py-0">
        {/* Z-Depth Halo Ring zooming past the lens */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { scale: haloScale, opacity: haloOpacity }
          }
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-500/20 bg-[radial-gradient(circle,rgba(16,185,129,0.12)_0%,transparent_70%)]"
        />

        <motion.div
          style={
            prefersReduced
              ? undefined
              : {
                  scale: contentScale,
                  opacity: contentOpacity,
                  filter: contentFilter,
                }
          }
          className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center rounded-full border border-emerald-600/30 bg-emerald-500/10 px-3.5 py-1 font-mono-label text-xs font-medium text-emerald-700 dark:border-emerald-500/30 dark:text-emerald-400">
              {PERSONAL_BRAND.positioning}
            </span>

            <h1 className="mt-5 text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl dark:text-white">
              {PERSONAL_BRAND.name}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-300">
              Building digital products, scalable SaaS platforms, AI-assisted
              workflows, and growth systems—turning ideas into practical business
              solutions.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(16,185,129,0.45)] transition-colors hover:bg-emerald-500"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-zinc-200 bg-white/85 p-6 shadow-sm backdrop-blur-md sm:p-8 dark:border-white/10 dark:bg-[#111113]/85 dark:shadow-none">
              <p className="font-mono-label text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Core Engineering &amp; Product Stack
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {PERSONAL_BRAND.primaryStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono-label text-xs font-medium text-zinc-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-white/10">
                <p className="font-mono-label text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                  Focus Areas
                </p>
                <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  <li>• Full-Stack Web &amp; SaaS Architecture</li>
                  <li>• AI Integration &amp; Workflow Automation</li>
                  <li>• Digital Marketing, Meta Ads &amp; Brand Strategy</li>
                  <li>• Product Management &amp; Business Execution</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
