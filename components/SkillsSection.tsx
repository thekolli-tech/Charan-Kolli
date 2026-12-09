"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";

export default function SkillsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="skills"
      className="border-b border-white/10 bg-[#09090b] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-label text-xs font-semibold tracking-wider text-blue-400 uppercase">
            Skills &amp; Technologies
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Technical &amp; strategic capabilities
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {SKILL_CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="rounded-2xl border border-white/10 bg-[#111113] p-6 sm:p-7"
            >
              <h3 className="text-lg font-semibold text-white">
                {category.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">{category.subtitle}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono-label text-xs font-medium text-zinc-200"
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
