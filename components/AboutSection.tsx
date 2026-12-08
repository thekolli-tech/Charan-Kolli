"use client";

import React from "react";
import { motion } from "framer-motion";
import { PERSONAL_BRAND } from "@/data/portfolio";
import { CornerWebTopLeft } from "./SpiderIllustrations";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-[#e4e2dc] bg-[#f8f7f4] py-16 sm:py-24"
    >
      <CornerWebTopLeft className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 -rotate-90 opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="grid items-center gap-12 lg:grid-cols-12"
        >
          {/* Left Content */}
          <div className="lg:col-span-7">
            <p className="font-mono-label text-xs font-bold tracking-[0.2em] text-[#c81e24] uppercase">
              — BEHIND THE MASK
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-tight text-[#111111] uppercase sm:text-5xl lg:text-6xl">
              {PERSONAL_BRAND.name.toUpperCase()}.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#3f3f46] sm:text-lg">
              {PERSONAL_BRAND.introParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Primary Tech Stack */}
            <div className="mt-8">
              <p className="font-mono-label text-[11px] font-bold tracking-[0.2em] text-[#52525b] uppercase">
                — PRIMARY TECH STACK
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {PERSONAL_BRAND.primaryStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#e4e2dc] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111111] shadow-2xs"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Professional Interests */}
            <div className="mt-7">
              <p className="font-mono-label text-[11px] font-bold tracking-[0.2em] text-[#52525b] uppercase">
                — AREAS OF INTEREST & EXECUTION
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PERSONAL_BRAND.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-[#111111]/15 bg-[#111111]/[0.03] px-3 py-1 text-xs font-medium text-[#27272a]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Circular Emblem Card (matching reference video's circular frame) */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative flex h-72 w-72 items-center justify-center rounded-full border-4 border-[#c81e24] bg-white p-6 shadow-[0_20px_50px_-15px_rgba(200,30,36,0.22)] sm:h-80 sm:w-80">
              <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-dashed border-[#e4e2dc] bg-[#f8f7f4] p-6 text-center">
                <span className="font-display text-6xl text-[#111111]">
                  CTK
                </span>
                <span className="mt-2 font-mono-label text-[10px] font-bold tracking-[0.22em] text-[#c81e24] uppercase">
                  ENTREPRENEUR
                </span>
                <span className="mt-1 text-xs font-medium text-[#52525b]">
                  Product · AI · Growth · SaaS
                </span>
                <div className="mt-4 h-0.5 w-12 bg-[#c81e24]" />
                <span className="mt-3 font-mono-label text-[10px] tracking-wider text-[#52525b]">
                  THINK · BUILD · EXECUTE
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
