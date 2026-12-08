"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Compass, Layers, Sparkles, TrendingUp, Cpu } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";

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

export default function Hero() {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <section
      id="hero"
      className="bg-architectural-grid relative overflow-hidden border-b border-white/10 bg-[#09090b] py-16 sm:py-24 lg:py-28"
    >
      {/* Ambient crimson & warm editorial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[#dc2626]/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left Storytelling Prologue */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5">
            <Compass className="h-3.5 w-3.5 text-[#dc2626]" aria-hidden="true" />
            <span className="font-mono-label text-[11px] font-semibold tracking-[0.2em] text-zinc-300 uppercase">
              PROLOGUE · {PERSONAL_BRAND.positioning}
            </span>
          </div>

          <h1 className="font-display mt-6 text-6xl leading-[0.92] tracking-tight text-[#f6f4ef] uppercase sm:text-7xl lg:text-[6.25rem]">
            {PERSONAL_BRAND.firstName}{" "}
            <span className="text-[#dc2626]">{PERSONAL_BRAND.lastName}.</span>
          </h1>

          <p className="font-editorial mt-5 text-2xl italic leading-snug text-zinc-200 sm:text-3xl">
            &ldquo;Turning raw ideas into living digital products through{" "}
            <span className="text-[#f97316]">engineering</span>,{" "}
            <span className="text-[#f6f4ef] underline decoration-[#dc2626] underline-offset-4">
              experimentation
            </span>
            , and execution.&rdquo;
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {PERSONAL_BRAND.heroSubheadline}
          </p>

          {/* CTAs */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[#dc2626] px-6 py-3.5 font-mono-label text-xs font-bold tracking-widest text-white uppercase shadow-[0_12px_32px_-10px_rgba(220,38,38,0.65)] transition-all hover:bg-[#b91c1c]"
            >
              EXPLORE THE FOUR WORKS
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_BRAND.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.05] px-6 py-3.5 font-mono-label text-xs font-bold tracking-widest text-[#f6f4ef] uppercase transition-all hover:border-white/35 hover:bg-white/10"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              DOWNLOAD RESUME
            </a>
          </div>

          {/* Narrative Index Strip */}
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6 font-mono-label text-[11px] tracking-widest text-zinc-400 uppercase">
            <span>01 · GENEMAX IT SOLUTIONS</span>
            <span className="text-[#dc2626]">/</span>
            <span>02 · GSIGN</span>
            <span className="text-[#dc2626]">/</span>
            <span>03 · PAPERPUFF</span>
            <span className="text-[#dc2626]">/</span>
            <span>04 · PROPERTY STUDIO</span>
          </div>
        </motion.div>

        {/* Right Column: Interactive Builder Compass Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#111114]/90 p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="font-mono-label text-[10px] font-bold tracking-[0.22em] text-[#dc2626] uppercase">
                  BUILDER MANIFESTO
                </p>
                <p className="mt-1 text-sm font-semibold text-[#f6f4ef]">
                  Think · Build · Execute
                </p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono-label text-[10px] text-zinc-300">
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
                    className={`flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all ${
                      isActive
                        ? "border-[#dc2626]/60 bg-[#dc2626]/10 shadow-[0_0_24px_-8px_rgba(220,38,38,0.45)]"
                        : "border-white/10 bg-white/[0.02] hover:border-white/20"
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                        isActive
                          ? "border-[#dc2626] bg-[#dc2626] text-white"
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
                        <span className="font-mono-label text-[10px] font-bold text-[#dc2626]">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
