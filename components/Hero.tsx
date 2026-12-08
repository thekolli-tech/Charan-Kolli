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
import { BookOpen, Download, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { PERSONAL_BRAND, PROJECTS } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";
import MagneticButton from "./MagneticButton";
import { CircleOut, PopUp, SlideDown } from "./ScrollAnimations";

const CAPABILITIES = [
  "Full-Stack Engineering (React, TypeScript, Node.js, NestJS, PostgreSQL)",
  "AI Integration & Automated Product Workflows",
  "End-to-End SaaS Architecture & Payment Systems",
  "Digital Growth, Meta Ads & Brand Strategy",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // 3D book-cover opening swing as reader scrolls into Chapter I
  const coverRotateY = useTransform(scrollYProgress, [0, 1], [0, -68]);
  const coverScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const auraRotate = useTransform(scrollYProgress, [0, 1], [0, 45]);

  const activeVenture = PROJECTS[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="bg-sacred-grid relative flex min-h-[94vh] items-center overflow-x-clip border-b border-[#d4af37]/20 bg-[#09080b] py-14 sm:py-20"
    >
      {/* Divine Aureole Halo & Sacred Geometry */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: MOTION_EASE.ambition }}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[620px] w-[920px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.16)_0%,rgba(185,28,28,0.12)_42%,transparent_72%)] blur-[100px]"
      />

      <motion.svg
        style={prefersReduced ? undefined : { rotate: auraRotate }}
        viewBox="0 0 500 500"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-20 sm:h-[680px] sm:w-[680px]"
      >
        <circle cx="250" cy="250" r="230" stroke="#d4af37" strokeDasharray="4 8" strokeWidth="1" />
        <circle cx="250" cy="250" r="185" stroke="#d4af37" strokeWidth="0.8" />
        <polygon points="250,35 436,358 64,358" stroke="#d4af37" strokeOpacity="0.5" strokeWidth="0.8" />
        <polygon points="250,465 436,142 64,142" stroke="#b91c1c" strokeOpacity="0.6" strokeWidth="0.8" />
      </motion.svg>

      <div
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12"
        style={{ perspective: 1200 }}
      >
        {/* Left: THE HARDCOVER AUTOBIOGRAPHY BOOK COVER */}
        <motion.div
          style={
            prefersReduced
              ? undefined
              : { rotateY: coverRotateY, scale: coverScale, transformOrigin: "left center" }
          }
          className="lg:col-span-7"
        >
          <div className="relative flex overflow-hidden rounded-r-3xl rounded-l-lg border border-[#d4af37]/40 bg-gradient-to-br from-[#16131a] via-[#100e13] to-[#09080b] shadow-[0_35px_90px_-20px_rgba(0,0,0,0.95),0_0_50px_-15px_rgba(212,175,55,0.22)]">
            {/* Hardcover Book Spine */}
            <div className="hidden w-10 shrink-0 flex-col items-center justify-between border-r border-[#d4af37]/30 bg-gradient-to-b from-[#1f1916] via-[#141013] to-[#1f1916] py-6 sm:flex">
              <span className="h-3 w-3 rounded-full border border-[#d4af37]/60" />
              <span className="font-mono-label -rotate-90 whitespace-nowrap text-[9px] font-bold tracking-[0.28em] text-[#d4af37]/80 uppercase">
                AUTOBIOGRAPHY · EDITION I
              </span>
              <span className="h-3 w-3 rounded-full border border-[#d4af37]/60" />
            </div>

            {/* Embossed Gold-Foil Cover Face */}
            <div className="relative flex-1 p-7 sm:p-10">
              {/* Inner gold hairline frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3.5 rounded-2xl border border-[#d4af37]/25"
              />

              <div className="relative z-10">
                <SlideDown>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-mono-label text-[10px] font-bold tracking-[0.24em] text-[#d4af37] uppercase">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      THE AUTOBIOGRAPHY OF
                    </span>
                    <span className="rounded-full border border-[#b91c1c]/50 bg-[#b91c1c]/15 px-3 py-0.5 font-mono-label text-[10px] font-bold tracking-widest text-[#f7f2e7] uppercase">
                      FOLIO I · COVER
                    </span>
                  </div>
                </SlideDown>

                {/* Name & Designation on Book Cover */}
                <h1 className="font-display mt-5 overflow-hidden text-5xl leading-[0.92] tracking-tight uppercase sm:text-7xl">
                  <span className="block text-[#f7f2e7]">{PERSONAL_BRAND.firstName}</span>
                  <span className="block text-[#d4af37]">{PERSONAL_BRAND.lastName}.</span>
                </h1>

                <p className="font-editorial mt-3 text-2xl font-semibold italic text-[#f7f2e7] sm:text-3xl">
                  {PERSONAL_BRAND.positioning}
                </p>

                <div className="my-5 h-px w-24 bg-gradient-to-r from-[#d4af37] to-transparent" />

                {/* What I am capable of */}
                <p className="font-mono-label text-[10px] font-bold tracking-[0.22em] text-[#d4af37]/90 uppercase">
                  CAPABILITIES &amp; CRAFT
                </p>
                <ul className="mt-3 space-y-2">
                  {CAPABILITIES.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#d4af37]"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>

                {/* Cover CTAs */}
                <PopUp delay={0.18}>
                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <MagneticButton>
                      <a
                        href="#about"
                        className="inline-flex items-center gap-2 rounded-md bg-[#b91c1c] px-5 py-3 font-mono-label text-xs font-bold tracking-widest text-white uppercase shadow-[0_12px_30px_-10px_rgba(185,28,28,0.75)] transition-all hover:bg-[#991b1b]"
                      >
                        <BookOpen className="h-4 w-4" aria-hidden="true" />
                        OPEN THE BOOK
                      </a>
                    </MagneticButton>

                    <MagneticButton>
                      <a
                        href={PERSONAL_BRAND.resumeUrl}
                        download
                        className="inline-flex items-center gap-2 rounded-md border border-[#d4af37]/40 bg-[#d4af37]/10 px-5 py-3 font-mono-label text-xs font-bold tracking-widest text-[#f7f2e7] uppercase transition-all hover:border-[#d4af37] hover:bg-[#d4af37]/20"
                      >
                        <Download className="h-4 w-4 text-[#d4af37]" aria-hidden="true" />
                        RESUME EDITION
                      </a>
                    </MagneticButton>
                  </div>
                </PopUp>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: INSIDE FLAP — TABLE OF CONTENTS & CHRONICLE PREVIEW */}
        <CircleOut delay={0.12} className="lg:col-span-5">
          <div className="rounded-3xl border border-[#d4af37]/25 bg-[#121015]/95 p-6 shadow-2xl backdrop-blur-xl sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono-label text-[10px] font-bold tracking-[0.22em] text-[#d4af37] uppercase">
                  TABLE OF CONTENTS
                </p>
                <p className="font-editorial mt-0.5 text-lg italic text-[#f7f2e7]">
                  The Four Chronicles
                </p>
              </div>
              <span className="font-mono-label text-[10px] text-zinc-400">
                CHAPTER IV
              </span>
            </div>

            {/* Interactive Chapter Index */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              {PROJECTS.map((proj, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-all ${
                      isSelected
                        ? "border-[#d4af37] bg-[#d4af37]/15 text-[#f7f2e7]"
                        : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-[#d4af37]/40 hover:text-zinc-200"
                    }`}
                  >
                    <span className="font-mono-label block text-[9px] font-bold text-[#d4af37]">
                      FOLIO {proj.number}
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-bold">
                      {proj.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Selected Folio Preview */}
            <div className="mt-5 rounded-2xl border border-white/10 bg-[#09080b] p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeVenture.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[10px] font-bold tracking-wider text-[#b91c1c] uppercase">
                      {activeVenture.chapterLabel}
                    </span>
                    <span className="font-mono-label text-[10px] text-zinc-500">
                      {activeVenture.displayUrl}
                    </span>
                  </div>
                  <h2 className="font-display mt-1.5 text-2xl text-[#f7f2e7] uppercase">
                    {activeVenture.name}
                  </h2>
                  <p className="font-editorial mt-2 text-base italic leading-snug text-zinc-300">
                    {activeVenture.storyNarrative}
                  </p>
                  <div className="mt-4 flex items-center gap-4">
                    <Link
                      href={`/projects/${activeVenture.slug}`}
                      className="inline-flex items-center gap-1 font-mono-label text-[11px] font-bold tracking-wider text-[#d4af37] uppercase hover:text-white"
                    >
                      READ FOLIO
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <a
                      href={activeVenture.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono-label text-[11px] font-semibold tracking-wider text-zinc-400 uppercase hover:text-white"
                    >
                      VISIT LIVE
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </CircleOut>
      </div>
    </section>
  );
}
