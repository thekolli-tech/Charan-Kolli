"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Download, Compass } from "lucide-react";
import { PERSONAL_BRAND, PROJECTS } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";
import MagneticButton from "./MagneticButton";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeVentureIdx, setActiveVentureIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Smooth continuous scroll-linked choreography (zero layout jumps)
  const firstNameX = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const lastNameX = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const activeVenture = PROJECTS[activeVentureIdx];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="bg-architectural-grid relative flex min-h-[92vh] items-center overflow-x-clip border-b border-white/10 bg-[#09090b] py-16 sm:py-20"
    >
      {/* Atmospheric Vermilion & Sandalwood Stage Light */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: MOTION_EASE.ambition }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,30,36,0.2)_0%,rgba(214,184,141,0.09)_42%,transparent_72%)] blur-[95px]"
      />

      <motion.div
        style={prefersReduced ? undefined : { opacity: heroOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12"
      >
        {/* Left: Kinetic Typography & Narrative Opening */}
        <div className="lg:col-span-7">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: MOTION_EASE.precision }}
            className="inline-flex items-center gap-2 rounded-full border border-[#d6b88d]/30 bg-white/[0.04] px-3.5 py-1.5"
          >
            <Compass className="h-3.5 w-3.5 text-[#c81e24]" aria-hidden="true" />
            <span className="font-mono-label text-[11px] font-semibold tracking-[0.2em] text-[#d6b88d] uppercase">
              PROLOGUE · {PERSONAL_BRAND.positioning}
            </span>
          </motion.div>

          {/* Split Kinetic Name Reveal with Scroll Parallax */}
          <h1 className="font-display mt-6 text-6xl leading-[0.9] tracking-tight uppercase sm:text-7xl lg:text-[6.5rem]">
            <motion.span
              style={prefersReduced ? undefined : { x: firstNameX }}
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: MOTION_EASE.ambition }}
              className="block text-[#f6f4ef]"
            >
              {PERSONAL_BRAND.firstName}
            </motion.span>
            <motion.span
              style={prefersReduced ? undefined : { x: lastNameX }}
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: MOTION_EASE.ambition }}
              className="block text-[#c81e24]"
            >
              {PERSONAL_BRAND.lastName}.
            </motion.span>
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: MOTION_EASE.precision }}
            className="font-editorial mt-5 text-2xl italic leading-snug text-zinc-200 sm:text-3xl"
          >
            &ldquo;Turning raw ideas into living digital products through{" "}
            <span className="text-[#d6b88d]">engineering</span>,{" "}
            <span className="text-[#f6f4ef] underline decoration-[#c81e24] underline-offset-4">
              experimentation
            </span>
            , and execution.&rdquo;
          </motion.p>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: MOTION_EASE.precision }}
            className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {PERSONAL_BRAND.heroSubheadline}
          </motion.p>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: MOTION_EASE.builder }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-md bg-[#c81e24] px-6 py-3.5 font-mono-label text-xs font-bold tracking-widest text-white uppercase shadow-[0_12px_32px_-10px_rgba(200,30,36,0.65)] transition-all hover:bg-[#a6161b]"
              >
                BEGIN THE STORY
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={PERSONAL_BRAND.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-md border border-[#d6b88d]/30 bg-white/[0.04] px-6 py-3.5 font-mono-label text-xs font-bold tracking-widest text-[#f6f4ef] uppercase transition-all hover:border-[#d6b88d]/60 hover:bg-white/10"
              >
                <Download className="h-4 w-4 text-[#d6b88d]" aria-hidden="true" />
                DOWNLOAD RESUME
              </a>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right: Interactive Architectural Venture Orbit Stage */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.16, ease: MOTION_EASE.builder }}
          className="lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#111114]/90 p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-7">
            {/* Rotating Architectural Ring SVG */}
            <div className="relative mx-auto flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
              <motion.svg
                style={prefersReduced ? undefined : { rotate: orbitRotate }}
                viewBox="0 0 240 240"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
              >
                <circle
                  cx="120"
                  cy="120"
                  r="108"
                  stroke="#d6b88d"
                  strokeOpacity="0.22"
                  strokeDasharray="4 6"
                  strokeWidth="1.2"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="78"
                  stroke="#c81e24"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
                <line x1="120" y1="6" x2="120" y2="234" stroke="white" strokeOpacity="0.07" />
                <line x1="6" y1="120" x2="234" y2="120" stroke="white" strokeOpacity="0.07" />
              </motion.svg>

              {/* Center Monogram */}
              <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#c81e24]/50 bg-[#09090b] text-center shadow-[0_0_32px_rgba(200,30,36,0.28)]">
                <span className="font-display text-3xl text-[#f6f4ef]">
                  {activeVenture.number}
                </span>
                <span className="font-mono-label text-[9px] font-bold tracking-widest text-[#d6b88d]">
                  CHAPTER
                </span>
              </div>

              {/* 4 Interactive Orbiting Venture Nodes */}
              {PROJECTS.map((proj, idx) => {
                const positions = [
                  "top-1 left-1/2 -translate-x-1/2",
                  "top-1/2 right-0 -translate-y-1/2",
                  "bottom-1 left-1/2 -translate-x-1/2",
                  "top-1/2 left-0 -translate-y-1/2",
                ];
                const isSelected = idx === activeVentureIdx;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setActiveVentureIdx(idx)}
                    onMouseEnter={() => setActiveVentureIdx(idx)}
                    aria-label={`Preview ${proj.name}`}
                    className={`absolute z-20 rounded-full px-3 py-1 font-mono-label text-[10px] font-bold tracking-wider uppercase transition-all ${
                      positions[idx]
                    } ${
                      isSelected
                        ? "scale-105 bg-[#c81e24] text-white shadow-[0_0_18px_rgba(200,30,36,0.7)]"
                        : "border border-white/15 bg-[#18181b] text-zinc-300 hover:border-[#d6b88d]/60 hover:text-[#d6b88d]"
                    }`}
                  >
                    {proj.number} · {proj.name.split(" ")[0]}
                  </button>
                );
              })}
            </div>

            {/* Active Venture Story Preview */}
            <div className="mt-5 border-t border-white/10 pt-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeVenture.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[10px] font-bold tracking-[0.18em] text-[#c81e24] uppercase">
                      {activeVenture.chapterLabel}
                    </span>
                    <span className="font-mono-label text-[10px] text-zinc-400">
                      {activeVenture.displayUrl}
                    </span>
                  </div>
                  <h2 className="font-display mt-1 text-2xl text-[#f6f4ef] uppercase">
                    {activeVenture.name}
                  </h2>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                    {activeVenture.shortDescription}
                  </p>
                  <div className="mt-4 flex items-center gap-4">
                    <Link
                      href={`/projects/${activeVenture.slug}`}
                      className="inline-flex items-center gap-1 font-mono-label text-[11px] font-bold tracking-wider text-[#d6b88d] uppercase hover:text-white"
                    >
                      OPEN CHAPTER
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={activeVenture.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-label text-[11px] font-semibold tracking-wider text-zinc-400 uppercase hover:text-white"
                    >
                      LIVE
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
