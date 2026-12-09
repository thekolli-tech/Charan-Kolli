"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";
import MagneticButton from "./MagneticButton";
import { CircleOut, PopUp, SlideDown } from "./ScrollAnimations";
import { SudarshanaChakra, UrdhvaPundraMark } from "./VishnuMotifs";

const SACRED_INSTRUMENTS = [
  {
    symbol: "CHAKRA",
    aspect: "Precision & Architecture",
    capability: "Full-Stack Software Engineering",
    detail:
      "React, TypeScript, Node.js, NestJS & PostgreSQL — engineered with cosmic order and zero-compromise structure.",
  },
  {
    symbol: "SHANKHA",
    aspect: "The Primordial Signal",
    capability: "Artificial Intelligence & Automation",
    detail:
      "AI integration, intelligent document workflows, and automated systems that amplify human capability.",
  },
  {
    symbol: "PADMA",
    aspect: "Creation & Clarity",
    capability: "SaaS Product & Brand Craft",
    detail:
      "End-to-end SaaS architecture, payment integration, and user experiences that bloom with simplicity.",
  },
  {
    symbol: "GADA",
    aspect: "Momentum & Sovereign Reach",
    capability: "Digital Growth & Strategy",
    detail:
      "Meta advertising campaigns, SEO, lead generation, and business development that drive real-world impact.",
  },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeArm, setActiveArm] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const firstNameX = useTransform(scrollYProgress, [0, 1], [0, -55]);
  const lastNameX = useTransform(scrollYProgress, [0, 1], [0, 55]);
  const chakraScrollRotate = useTransform(scrollYProgress, [0, 1], [0, 120]);

  const currentArm = SACRED_INSTRUMENTS[activeArm];

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="bg-cosmic-grid relative flex min-h-[94vh] items-center overflow-x-clip border-b border-[#e5b94c]/20 bg-[#050711] py-16 sm:py-22"
    >
      {/* Celestial Neelamegha + Pitambara Aura */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: MOTION_EASE.ambition }}
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[640px] w-[960px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.16)_0%,rgba(229,185,76,0.12)_42%,transparent_72%)] blur-[105px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left: Sovereign Cosmic Identity */}
        <div className="lg:col-span-7">
          <SlideDown>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#e5b94c]/30 bg-[#0b1022]/80 px-4 py-1.5 backdrop-blur-md">
              <UrdhvaPundraMark className="h-5 w-5" />
              <span className="font-mono-label text-[11px] font-bold tracking-[0.22em] text-[#e5b94c] uppercase">
                VAIKUNTHA · {PERSONAL_BRAND.positioning}
              </span>
            </div>
          </SlideDown>

          <h1 className="font-display mt-6 overflow-hidden text-6xl leading-[0.9] tracking-tight uppercase sm:text-7xl lg:text-[6.5rem]">
            <motion.span
              style={prefersReduced ? undefined : { x: firstNameX }}
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: MOTION_EASE.ambition }}
              className="block text-[#f8f5ee]"
            >
              {PERSONAL_BRAND.firstName}
            </motion.span>
            <motion.span
              style={prefersReduced ? undefined : { x: lastNameX }}
              initial={prefersReduced ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: MOTION_EASE.ambition }}
              className="block bg-gradient-to-r from-[#e5b94c] via-[#fde68a] to-[#38bdf8] bg-clip-text text-transparent"
            >
              {PERSONAL_BRAND.lastName}.
            </motion.span>
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: MOTION_EASE.precision }}
            className="font-editorial mt-5 text-2xl italic leading-snug text-[#f8f5ee]/95 sm:text-3xl"
          >
            &ldquo;Order from chaos. Architecting systems that{" "}
            <span className="text-[#e5b94c]">create</span>,{" "}
            <span className="text-[#38bdf8]">preserve</span>, and scale
            meaningful digital worlds.&rdquo;
          </motion.p>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: MOTION_EASE.precision }}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-300/85 sm:text-lg"
          >
            {PERSONAL_BRAND.heroSubheadline}
          </motion.p>

          <PopUp delay={0.22}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-md bg-[#e5b94c] px-6 py-3.5 font-mono-label text-xs font-bold tracking-widest text-[#050711] uppercase shadow-[0_12px_34px_-10px_rgba(229,185,76,0.6)] transition-all hover:bg-[#facc15]"
                >
                  EXPLORE THE FOUR REALMS
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={PERSONAL_BRAND.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-md border border-[#38bdf8]/35 bg-[#0b1022]/80 px-6 py-3.5 font-mono-label text-xs font-bold tracking-widest text-[#f8f5ee] uppercase transition-all hover:border-[#e5b94c] hover:bg-[#0b1022]"
                >
                  <Download className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
                  DOWNLOAD RESUME
                </a>
              </MagneticButton>
            </div>
          </PopUp>
        </div>

        {/* Right: SUDARSHANA CHAKRA & CHATURBHUJA (FOUR SACRED INSTRUMENTS) */}
        <CircleOut delay={0.12} className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-[#e5b94c]/30 bg-[#0b1022]/90 p-6 shadow-[0_30px_90px_-20px_rgba(56,189,248,0.25)] backdrop-blur-xl sm:p-7">
            {/* Rotating Sudarshana Chakra Stage */}
            <div className="relative mx-auto flex h-60 w-60 items-center justify-center sm:h-68 sm:w-68">
              <motion.div
                style={prefersReduced ? undefined : { rotate: chakraScrollRotate }}
                className="animate-chakra-spin h-full w-full"
              >
                <SudarshanaChakra className="h-full w-full" />
              </motion.div>

              {/* Center Sovereign Monogram */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <UrdhvaPundraMark className="h-7 w-7" />
              </div>
            </div>

            {/* Four Sacred Instruments (Chaturbhuja Selector) */}
            <div className="mt-4 grid grid-cols-4 gap-2">
              {SACRED_INSTRUMENTS.map((inst, idx) => {
                const isSelected = idx === activeArm;
                return (
                  <button
                    key={inst.symbol}
                    type="button"
                    onClick={() => setActiveArm(idx)}
                    onMouseEnter={() => setActiveArm(idx)}
                    className={`rounded-xl border py-2 font-mono-label text-[10px] font-bold tracking-wider uppercase transition-all ${
                      isSelected
                        ? "border-[#e5b94c] bg-[#e5b94c] text-[#050711] shadow-[0_0_20px_rgba(229,185,76,0.45)]"
                        : "border-white/10 bg-[#050711]/70 text-slate-300 hover:border-[#38bdf8]/60 hover:text-[#38bdf8]"
                    }`}
                  >
                    {inst.symbol}
                  </button>
                );
              })}
            </div>

            {/* Active Instrument Readout */}
            <div className="mt-4 rounded-2xl border border-white/10 bg-[#050711]/90 p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentArm.symbol}
                  initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[10px] font-bold tracking-[0.2em] text-[#38bdf8] uppercase">
                      {currentArm.symbol} · {currentArm.aspect}
                    </span>
                  </div>
                  <h2 className="font-display mt-1 text-xl text-[#e5b94c] uppercase">
                    {currentArm.capability}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">
                    {currentArm.detail}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </CircleOut>
      </div>
    </section>
  );
}
