"use client";

import React from "react";
import { motion } from "framer-motion";
import { Code2, Sparkles, TrendingUp, Briefcase } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  software: <Code2 className="h-5 w-5 text-[#dc2626]" aria-hidden="true" />,
  ai: <Sparkles className="h-5 w-5 text-[#dc2626]" aria-hidden="true" />,
  growth: <TrendingUp className="h-5 w-5 text-[#dc2626]" aria-hidden="true" />,
  business: <Briefcase className="h-5 w-5 text-[#dc2626]" aria-hidden="true" />,
};

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[#e4e0d8] bg-[#f6f4ef] py-20 text-[#111111] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#dc2626] uppercase">
              CHAPTER III · THE ARSENAL
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-tight text-[#111111] uppercase sm:text-5xl lg:text-6xl">
              SKILLS &amp; TECHNOLOGIES.
            </h2>
          </div>
          <p className="font-editorial max-w-md text-xl italic text-[#52525b]">
            The engineering, intelligence, growth, and strategic disciplines behind
            every product I ship.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-3xl border border-[#e4e0d8] bg-white p-7 shadow-2xs transition-all hover:border-[#111111]/30 hover:shadow-md"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#dc2626]/10">
                  {CATEGORY_ICONS[category.id]}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#111111] uppercase">
                    {category.title}
                  </h3>
                  <p className="text-xs text-[#52525b]">{category.subtitle}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-[#e4e0d8] bg-[#f6f4ef] px-3.5 py-2 font-mono-label text-xs font-semibold text-[#111111]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
