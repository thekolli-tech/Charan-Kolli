"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { JOURNEY_STEPS } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";
import { BookPageSpread, CurtainWipe, PerspectiveFold } from "./ScrollAnimations";

function BlueprintDiagram({ activeIdx }: { activeIdx: number }) {
  if (activeIdx === 0) {
    return (
      <svg viewBox="0 0 360 220" fill="none" className="h-full w-full" aria-hidden="true">
        <rect x="24" y="34" width="94" height="54" rx="10" stroke="#d6b88d" strokeWidth="1.5" fill="#18181b" />
        <text x="71" y="65" textAnchor="middle" fill="#f6f4ef" fontSize="11" fontFamily="monospace">REACT / TS</text>
        <rect x="133" y="84" width="94" height="54" rx="10" stroke="#c81e24" strokeWidth="1.8" fill="#18181b" />
        <text x="180" y="115" textAnchor="middle" fill="#f6f4ef" fontSize="11" fontFamily="monospace">NODE / NESTJS</text>
        <rect x="242" y="134" width="94" height="54" rx="10" stroke="#d6b88d" strokeWidth="1.5" fill="#18181b" />
        <text x="289" y="165" textAnchor="middle" fill="#f6f4ef" fontSize="11" fontFamily="monospace">POSTGRESQL</text>
        <path d="M118 61 L180 61 L180 84" stroke="#c81e24" strokeWidth="1.6" strokeDasharray="4 4" />
        <path d="M227 111 L289 111 L289 134" stroke="#d6b88d" strokeWidth="1.6" strokeDasharray="4 4" />
      </svg>
    );
  }
  if (activeIdx === 1) {
    return (
      <svg viewBox="0 0 360 220" fill="none" className="h-full w-full" aria-hidden="true">
        <polygon points="40,36 320,36 250,94 110,94" stroke="#d6b88d" strokeWidth="1.5" fill="#18181b" />
        <text x="180" y="70" textAnchor="middle" fill="#f6f4ef" fontSize="11" fontFamily="monospace">META ADS &amp; BRAND REACH</text>
        <polygon points="110,104 250,104 220,148 140,148" stroke="#c81e24" strokeWidth="1.8" fill="#18181b" />
        <text x="180" y="130" textAnchor="middle" fill="#f6f4ef" fontSize="11" fontFamily="monospace">POSITIONING</text>
        <rect x="132" y="158" width="96" height="36" rx="8" stroke="#d6b88d" strokeWidth="1.5" fill="#c81e24" fillOpacity="0.2" />
        <text x="180" y="180" textAnchor="middle" fill="#f6f4ef" fontSize="11" fontFamily="monospace">LEAD CAPTURE</text>
      </svg>
    );
  }
  if (activeIdx === 2) {
    return (
      <svg viewBox="0 0 360 220" fill="none" className="h-full w-full" aria-hidden="true">
        <circle cx="180" cy="110" r="68" stroke="#c81e24" strokeWidth="1.8" strokeDasharray="5 5" />
        <circle cx="180" cy="110" r="36" fill="#c81e24" fillOpacity="0.18" stroke="#c81e24" strokeWidth="1.8" />
        <text x="180" y="114" textAnchor="middle" fill="#f6f4ef" fontSize="11" fontFamily="monospace">AI + SAAS</text>
        <rect x="24" y="92" width="76" height="36" rx="8" stroke="#d6b88d" strokeWidth="1.4" fill="#18181b" />
        <text x="62" y="114" textAnchor="middle" fill="#d6b88d" fontSize="10" fontFamily="monospace">UX FLOW</text>
        <rect x="260" y="92" width="76" height="36" rx="8" stroke="#d6b88d" strokeWidth="1.4" fill="#18181b" />
        <text x="298" y="114" textAnchor="middle" fill="#d6b88d" fontSize="10" fontFamily="monospace">PAYMENTS</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 220" fill="none" className="h-full w-full" aria-hidden="true">
      <circle cx="90" cy="110" r="34" stroke="#d6b88d" strokeWidth="1.5" fill="#18181b" />
      <text x="90" y="114" textAnchor="middle" fill="#f6f4ef" fontSize="10" fontFamily="monospace">THINK</text>
      <circle cx="180" cy="110" r="38" stroke="#c81e24" strokeWidth="2" fill="#c81e24" fillOpacity="0.2" />
      <text x="180" y="114" textAnchor="middle" fill="#f6f4ef" fontSize="11" fontFamily="monospace">BUILD</text>
      <circle cx="270" cy="110" r="34" stroke="#d6b88d" strokeWidth="1.5" fill="#18181b" />
      <text x="270" y="114" textAnchor="middle" fill="#f6f4ef" fontSize="10" fontFamily="monospace">EXECUTE</text>
      <path d="M124 110 L142 110 M218 110 L236 110" stroke="#c81e24" strokeWidth="2" />
    </svg>
  );
}

export default function JourneySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeStep = JOURNEY_STEPS[activeIdx];

  return (
    <section
      id="journey"
      className="border-b border-white/10 bg-[#09090b] py-20 text-[#f6f4ef] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <CurtainWipe className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#c81e24] uppercase">
              CHAPTER II · THE ARC
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-tight text-[#f6f4ef] uppercase sm:text-5xl lg:text-6xl">
              PROFESSIONAL JOURNEY.
            </h2>
          </div>
          <p className="font-editorial max-w-md text-xl italic text-zinc-400">
            Select a chapter to inspect the architectural evolution from code to
            entrepreneurial execution.
          </p>
        </CurtainWipe>

        <BookPageSpread>
          <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Interactive Chapter Timeline with Left-Slide Entrance */}
          <div className="space-y-3 lg:col-span-6">
            {JOURNEY_STEPS.map((step, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <motion.button
                  key={step.phase}
                  type="button"
                  initial={prefersReduced ? false : { opacity: 0, x: -36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: MOTION_EASE.precision }}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isSelected
                      ? "border-[#c81e24] bg-[#111114] shadow-[0_14px_34px_-16px_rgba(200,30,36,0.45)]"
                      : "border-white/10 bg-[#111114]/50 hover:border-[#d6b88d]/40"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono-label text-xs font-bold ${
                      isSelected
                        ? "bg-[#c81e24] text-white"
                        : "border border-white/15 bg-white/5 text-zinc-400"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-label text-[10px] font-bold tracking-widest text-[#d6b88d] uppercase">
                        {step.chapter}
                      </span>
                      <span className="font-mono-label text-[10px] text-zinc-500">
                        {step.phase}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-bold text-[#f6f4ef]">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-mono-label text-[11px] text-zinc-400">
                      {step.focus}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Live Architectural Blueprint Stage with 3D PerspectiveFold */}
          <PerspectiveFold className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-white/15 bg-[#111114] p-7 shadow-2xl sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="font-mono-label text-[10px] font-bold tracking-[0.2em] text-[#c81e24] uppercase">
                  {activeStep.phase} · BLUEPRINT
                </span>
                <span className="font-mono-label text-[10px] text-[#d6b88d]">
                  {activeStep.chapter}
                </span>
              </div>

              <div className="my-6 h-52 w-full rounded-2xl border border-white/10 bg-[#09090b] p-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIdx}
                    initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.28, ease: MOTION_EASE.precision }}
                    className="h-full w-full"
                  >
                    <BlueprintDiagram activeIdx={activeIdx} />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div>
                <h3 className="font-display text-2xl text-[#f6f4ef] uppercase">
                  {activeStep.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {activeStep.description}
                </p>
              </div>
            </div>
          </PerspectiveFold>
          </div>
        </BookPageSpread>
      </div>
    </section>
  );
}
