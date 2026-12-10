"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";

const NAME_CHARS = PERSONAL_BRAND.name.split("");

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Z-depth camera push as user scrolls past the Hero
  const haloScale = useTransform(scrollYProgress, [0, 1], [1, 3.2]);
  const haloOpacity = useTransform(scrollYProgress, [0, 0.72], [0.75, 0]);
  const contentScale = useTransform(scrollYProgress, [0, 0.85], [1, 1.3]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const contentFilter = useTransform(
    scrollYProgress,
    [0.3, 0.82],
    ["blur(0px)", "blur(14px)"]
  );

  // 3D pointer tilt on the Core Stack card
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 24 });
  const sy = useSpring(my, { stiffness: 220, damping: 24 });
  const cardRotateX = useTransform(sy, [-0.5, 0.5], [8, -8]);
  const cardRotateY = useTransform(sx, [-0.5, 0.5], [-8, 8]);

  // Magnetic CTA pull
  const bx = useMotionValue(0);
  const by = useMotionValue(0);
  const sbx = useSpring(bx, { stiffness: 300, damping: 20 });
  const sby = useSpring(by, { stiffness: 300, damping: 20 });

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const handleBtnMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    bx.set((e.clientX - (rect.left + rect.width / 2)) * 0.28);
    by.set((e.clientY - (rect.top + rect.height / 2)) * 0.28);
  };

  const handleBtnLeave = () => {
    bx.set(0);
    by.set(0);
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative z-10 border-b border-zinc-200/70 bg-[#fafafa]/25 dark:border-white/10 dark:bg-[#09090b]/25 lg:h-[145vh]"
    >
      <div className="relative flex min-h-[88vh] items-center overflow-hidden py-20 lg:sticky lg:top-0 lg:min-h-screen lg:py-0">
        {/* Triple Counter-Rotating Holographic Rings zooming past the lens */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { scale: haloScale, opacity: haloOpacity }
          }
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border border-emerald-500/25 bg-[radial-gradient(circle,rgba(16,185,129,0.14)_0%,transparent_68%)]"
          />
          <motion.div
            animate={prefersReduced ? undefined : { rotate: -360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-10 rounded-full border border-dashed border-teal-400/30"
          />
          <motion.div
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
            className="absolute inset-20 rounded-full border border-emerald-400/20"
          />
        </motion.div>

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
          <div className="lg:col-span-7">
            <motion.span
              initial={prefersReduced ? false : { opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-600/35 bg-emerald-500/10 px-3.5 py-1 font-mono-label text-xs font-medium text-emerald-700 backdrop-blur-md dark:border-emerald-500/35 dark:text-emerald-400"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              {PERSONAL_BRAND.positioning}
            </motion.span>

            {/* 3D Kinetic Character-by-Character Reveal */}
            <h1
              aria-label={PERSONAL_BRAND.name}
              className="mt-5 flex flex-wrap text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl dark:text-white"
              style={{ perspective: 900 }}
            >
              {NAME_CHARS.map((char, idx) => (
                <motion.span
                  key={idx}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, y: 36, rotateX: -85, scale: 0.85 }
                  }
                  animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.06 + idx * 0.028,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block origin-bottom"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-700 sm:text-lg dark:text-zinc-300"
            >
              Building digital products, scalable SaaS platforms, AI-assisted
              workflows, and growth systems—turning ideas into practical business
              solutions.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.a
                ref={btnRef}
                href="#projects"
                onPointerMove={handleBtnMove}
                onPointerLeave={handleBtnLeave}
                style={prefersReduced ? undefined : { x: sbx, y: sby }}
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(16,185,129,0.5)] transition-colors hover:bg-emerald-500"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />
                <span className="relative">View Projects</span>
                <ArrowRight
                  className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </motion.a>
            </motion.div>
          </div>

          {/* 3D Interactive Floating Stack Card */}
          <motion.div
            initial={
              prefersReduced
                ? false
                : { opacity: 0, scale: 0.88, rotateY: 16, y: 24 }
            }
            animate={{ opacity: 1, scale: 1, rotateY: 0, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
            style={{ perspective: 1100 }}
          >
            <motion.div
              ref={cardRef}
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
              style={
                prefersReduced
                  ? undefined
                  : { rotateX: cardRotateX, rotateY: cardRotateY }
              }
              className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/85 p-6 shadow-xl backdrop-blur-md sm:p-8 dark:border-white/15 dark:bg-[#111113]/85 dark:shadow-[0_20px_60px_rgba(16,185,129,0.12)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-emerald-500/15 blur-2xl"
              />
              <p className="font-mono-label text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Core Engineering &amp; Product Stack
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {PERSONAL_BRAND.primaryStack.map((tech, idx) => (
                  <motion.span
                    key={tech}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 18,
                      delay: 0.4 + idx * 0.05,
                    }}
                    whileHover={prefersReduced ? undefined : { y: -2, scale: 1.05 }}
                    className="rounded-md border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono-label text-xs font-medium text-zinc-800 transition-colors hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200"
                  >
                    {tech}
                  </motion.span>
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
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
