"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, Download, Compass, Layers, Sparkles, TrendingUp, Cpu } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";
import { MOTION_EASE, SPRING_CONFIG } from "@/lib/motion";
import MagneticButton from "./MagneticButton";

const PILLARS = [
  {
    code: "01",
    title: "Software Engineering",
    detail: "React, TypeScript, Node.js, NestJS & PostgreSQL",
    icon: Cpu,
  },
  {
    code: "02",
    title: "AI & Automation",
    detail: "AI integration & AI-assisted product workflows",
    icon: Sparkles,
  },
  {
    code: "03",
    title: "Digital Growth",
    detail: "Meta Ads, SEO, brand creative & lead generation",
    icon: TrendingUp,
  },
  {
    code: "04",
    title: "Product & Business",
    detail: "SaaS architecture, strategy & end-to-end execution",
    icon: Layers,
  },
];

// Restrained ambient dust motes (lightweight CSS/Motion transforms)
const AURA_MOTES = [
  { top: "18%", left: "12%", size: 4, delay: 0 },
  { top: "32%", left: "44%", size: 3, delay: 1.2 },
  { top: "70%", left: "20%", size: 3, delay: 0.6 },
  { top: "22%", left: "82%", size: 4, delay: 1.8 },
  { top: "64%", left: "76%", size: 3, delay: 0.9 },
  { top: "82%", left: "52%", size: 4, delay: 1.5 },
];

export default function Hero() {
  const [activePillar, setActivePillar] = useState(0);
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothTiltX = useSpring(tiltX, SPRING_CONFIG.tilt);
  const smoothTiltY = useSpring(tiltY, SPRING_CONFIG.tilt);
  const rotateX = useTransform(smoothTiltY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(smoothTiltX, [-0.5, 0.5], [-4, 4]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    tiltX.set((e.clientX - rect.left) / rect.width - 0.5);
    tiltY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardPointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <section
      id="hero"
      className="bg-architectural-grid relative overflow-hidden border-b border-white/10 bg-[#09090b] py-16 sm:py-24 lg:py-28"
    >
      {/* 1. Subtle Atmospheric Reveal: Deep vermilion + warm sandalwood lighting */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: MOTION_EASE.ambition }}
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,30,36,0.18)_0%,rgba(214,184,141,0.08)_45%,transparent_72%)] blur-[90px]"
      />

      {/* Restrained fine aura particles */}
      {!prefersReduced &&
        AURA_MOTES.map((mote, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.15, 0.5, 0.15],
              y: [0, -10, 0],
            }}
            transition={{
              duration: 5 + i * 0.6,
              repeat: Infinity,
              delay: mote.delay,
              ease: "easeInOut",
            }}
            style={{
              top: mote.top,
              left: mote.left,
              width: mote.size,
              height: mote.size,
            }}
            className="pointer-events-none absolute rounded-full bg-[#d6b88d]"
          />
        ))}

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left Storytelling Prologue */}
        <div className="lg:col-span-7">
          {/* 3. Professional Identity */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: MOTION_EASE.precision }}
            className="inline-flex items-center gap-2 rounded-full border border-[#d6b88d]/25 bg-white/[0.04] px-3.5 py-1.5"
          >
            <Compass className="h-3.5 w-3.5 text-[#c81e24]" aria-hidden="true" />
            <span className="font-mono-label text-[11px] font-semibold tracking-[0.2em] text-[#d6b88d] uppercase">
              PROLOGUE · {PERSONAL_BRAND.positioning}
            </span>
          </motion.div>

          {/* 2. Kinetic Typography Name Reveal */}
          <div className="mt-6 overflow-hidden">
            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.04, ease: MOTION_EASE.ambition }}
              className="font-display text-6xl leading-[0.92] tracking-tight text-[#f6f4ef] uppercase sm:text-7xl lg:text-[6.25rem]"
            >
              {PERSONAL_BRAND.firstName}{" "}
              <span className="text-[#c81e24]">{PERSONAL_BRAND.lastName}.</span>
            </motion.h1>
          </div>

          {/* 4. Timed Introduction & Pull Quote */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: MOTION_EASE.precision }}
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
            transition={{ duration: 0.5, delay: 0.22, ease: MOTION_EASE.precision }}
            className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            {PERSONAL_BRAND.heroSubheadline}
          </motion.p>

          {/* 6. Magnetic CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: MOTION_EASE.builder }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md bg-[#c81e24] px-6 py-3.5 font-mono-label text-xs font-bold tracking-widest text-white uppercase shadow-[0_12px_32px_-10px_rgba(200,30,36,0.65)] transition-all hover:bg-[#a6161b]"
              >
                EXPLORE THE FOUR WORKS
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

          {/* Narrative Index Strip */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center gap-5 border-t border-white/10 pt-6 font-mono-label text-[11px] tracking-widest text-zinc-400 uppercase"
          >
            <span>01 · GENEMAX IT SOLUTIONS</span>
            <span className="text-[#c81e24]">/</span>
            <span>02 · GSIGN</span>
            <span className="text-[#c81e24]">/</span>
            <span>03 · PAPERPUFF</span>
            <span className="text-[#c81e24]">/</span>
            <span>04 · PROPERTY STUDIO</span>
          </motion.div>
        </div>

        {/* 5. Interactive Builder Manifesto Compass with Restrained Depth */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: MOTION_EASE.builder }}
          className="lg:col-span-5"
          style={{ perspective: 900 }}
        >
          <motion.div
            ref={cardRef}
            onPointerMove={handleCardPointerMove}
            onPointerLeave={handleCardPointerLeave}
            style={prefersReduced ? undefined : { rotateX, rotateY }}
            className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#111114]/90 p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono-label text-[10px] font-bold tracking-[0.22em] text-[#c81e24] uppercase">
                  BUILDER MANIFESTO
                </p>
                <p className="mt-1 text-sm font-semibold text-[#f6f4ef]">
                  Think · Build · Execute
                </p>
              </div>
              <span className="rounded-full border border-[#d6b88d]/25 bg-[#d6b88d]/10 px-3 py-1 font-mono-label text-[10px] text-[#d6b88d]">
                4 DISCIPLINES
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                const isActive = activePillar === idx;
                return (
                  <button
                    key={pillar.code}
                    type="button"
                    onMouseEnter={() => setActivePillar(idx)}
                    onClick={() => setActivePillar(idx)}
                    className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[#c81e24]/65 bg-[#c81e24]/10 shadow-[0_0_24px_-8px_rgba(200,30,36,0.45)]"
                        : "border-white/10 bg-white/[0.02] hover:border-[#d6b88d]/30"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? "border-[#c81e24] bg-[#c81e24] text-white"
                          : "border-white/10 bg-white/5 text-zinc-400"
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#f6f4ef]">
                          {pillar.title}
                        </span>
                        <span className="font-mono-label text-[10px] font-bold text-[#d6b88d]">
                          {pillar.code}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                        {pillar.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
