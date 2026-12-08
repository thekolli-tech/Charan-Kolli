"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Sparkles, TrendingUp, Briefcase } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { HangingHeroIllustration } from "./SpiderIllustrations";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  software: <Code2 className="h-5 w-5 text-[#c81e24]" aria-hidden="true" />,
  ai: <Sparkles className="h-5 w-5 text-[#c81e24]" aria-hidden="true" />,
  growth: <TrendingUp className="h-5 w-5 text-[#c81e24]" aria-hidden="true" />,
  business: <Briefcase className="h-5 w-5 text-[#c81e24]" aria-hidden="true" />,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-b border-[#e4e2dc] bg-[#f8f7f4] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Header + Categories */}
          <div className="lg:col-span-9">
            <div className="max-w-2xl">
              <p className="font-mono-label text-xs font-bold tracking-[0.2em] text-[#c81e24] uppercase">
                ARSENAL & CAPABILITIES
              </p>
              <h2 className="font-display mt-2 text-4xl tracking-tight text-[#111111] uppercase sm:text-5xl lg:text-6xl">
                TECHNICAL SKILLS.
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((category, idx) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="rounded-2xl border border-[#e4e2dc] bg-white p-6 shadow-2xs transition-colors hover:border-[#111111]/30"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#c81e24]/10">
                      {CATEGORY_ICONS[category.id]}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#111111] uppercase">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#52525b]">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-[#e4e2dc] bg-[#f8f7f4] px-3 py-1.5 font-mono-label text-xs font-medium text-[#111111]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Hanging Hero Illustration (matching reference video 00:14-00:16) */}
          <div className="hidden justify-center lg:col-span-3 lg:flex">
            <motion.div
              initial={{ y: -24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="sticky top-24"
            >
              <HangingHeroIllustration className="h-72 w-48" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
