"use client";

import React from "react";
import { motion } from "framer-motion";
import { PERSONAL_BRAND } from "@/data/portfolio";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-[#e4e0d8] bg-[#f6f4ef] py-20 text-[#111111] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="grid items-start gap-12 lg:grid-cols-12"
        >
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#dc2626] uppercase">
              CHAPTER I · THE STORY
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-tight text-[#111111] uppercase sm:text-5xl lg:text-6xl">
              {PERSONAL_BRAND.name.toUpperCase()}.
            </h2>

            <p className="font-editorial mt-5 text-2xl italic leading-snug text-[#27272a] sm:text-3xl">
              &ldquo;I believe in turning ideas into meaningful products through
              experimentation, technology and execution.&rdquo;
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#3f3f46] sm:text-lg">
              {PERSONAL_BRAND.introParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          {/* Right Editorial Spec Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#e4e0d8] bg-white p-7 shadow-[0_24px_50px_-24px_rgba(17,17,17,0.12)] sm:p-8">
              <div className="flex items-center justify-between border-b border-[#e4e0d8] pb-4">
                <span className="font-display text-3xl text-[#111111]">
                  {PERSONAL_BRAND.monogram}
                </span>
                <span className="font-mono-label text-[10px] font-bold tracking-[0.2em] text-[#dc2626] uppercase">
                  CORE ARCHITECTURE
                </span>
              </div>

              <div className="mt-6">
                <p className="font-mono-label text-[11px] font-bold tracking-[0.18em] text-[#52525b] uppercase">
                  PRIMARY TECH STACK
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PERSONAL_BRAND.primaryStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#e4e0d8] bg-[#f6f4ef] px-3 py-1.5 font-mono-label text-xs font-semibold text-[#111111]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7">
                <p className="font-mono-label text-[11px] font-bold tracking-[0.18em] text-[#52525b] uppercase">
                  EXPERIENCE & INTERESTS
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
