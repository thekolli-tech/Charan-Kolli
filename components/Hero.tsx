"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";
import SpydyHeroVisual from "./SpydyHeroVisual";
import { CornerWebTopLeft, CornerWebBottomRight, GitHubIcon, LinkedInIcon } from "./SpiderIllustrations";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[#e4e2dc] bg-[#f8f7f4] py-14 sm:py-20 lg:py-24"
    >
      {/* Corner Spiderweb Accents (matching reference video) */}
      <CornerWebTopLeft className="pointer-events-none absolute -top-2 -left-2 h-44 w-44 sm:h-64 sm:w-64" />
      <CornerWebBottomRight className="pointer-events-none absolute -right-2 -bottom-2 h-44 w-44 sm:h-64 sm:w-64" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <p className="font-mono-label mb-3 text-xs font-semibold tracking-[0.22em] text-[#111111]/70 uppercase">
            {PERSONAL_BRAND.eyebrow}
          </p>

          <h1 className="font-display text-6xl leading-[0.94] tracking-tight text-[#c81e24] uppercase sm:text-7xl lg:text-[6.2rem]">
            {PERSONAL_BRAND.firstName}
            <br />
            <span className="text-[#c81e24]">{PERSONAL_BRAND.lastName}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#52525b] sm:text-lg">
            Building digital products, SaaS platforms, AI-assisted workflows, and
            growth systems—turning ideas into practical business solutions.
          </p>

          {/* Primary CTAs matching reference video */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-[#c81e24] px-6 py-3.5 font-mono-label text-xs font-bold tracking-widest text-white uppercase shadow-sm transition-all hover:bg-[#a6161b] hover:shadow-md"
            >
              EXPLORE PROJECTS
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_BRAND.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-md bg-[#111111] px-6 py-3.5 font-mono-label text-xs font-bold tracking-widest text-white uppercase shadow-sm transition-all hover:bg-[#27272a]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              DOWNLOAD RESUME
            </a>
          </div>

          {/* Social & Interest Quick Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-[#e4e2dc] pt-6">
            <a
              href={PERSONAL_BRAND.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono-label text-xs font-semibold tracking-wider text-[#111111] transition-colors hover:text-[#c81e24]"
            >
              <LinkedInIcon className="h-4 w-4" />
              LINKEDIN
            </a>
            <a
              href={PERSONAL_BRAND.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono-label text-xs font-semibold tracking-wider text-[#111111] transition-colors hover:text-[#c81e24]"
            >
              <GitHubIcon className="h-4 w-4" />
              GITHUB
            </a>
            <span className="hidden h-4 w-px bg-[#e4e2dc] sm:inline-block" />
            <span className="font-mono-label text-[11px] tracking-wider text-[#52525b]">
              4 FEATURED PRODUCTS & VENTURES
            </span>
          </div>
        </motion.div>

        {/* Right Column: Hover-to-Reveal Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <SpydyHeroVisual />
        </motion.div>
      </div>
    </section>
  );
}
