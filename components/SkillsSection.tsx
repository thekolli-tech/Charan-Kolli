"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import SpotlightCard from "./SpotlightCard";

const ORBITAL_NODES = [
  "React",
  "TypeScript",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "AI Workflows",
  "Meta Ads",
  "Product Strategy",
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-driven orbital dial rotation (-270deg across section scroll)
  const dialRotate = useTransform(scrollYProgress, [0, 1], [0, -270]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative z-10 border-b border-zinc-200 bg-[#fafafa]/80 py-20 backdrop-blur-xs sm:py-24 dark:border-white/10 dark:bg-[#09090b]/80"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="font-mono-label text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              Skills &amp; Technologies
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              Technical &amp; strategic capabilities
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((category, idx) => (
                <motion.div
                  key={category.id}
                  initial={prefersReduced ? false : { opacity: 0, scale: 0.92, y: 18 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                >
                  <SpotlightCard className="h-full rounded-2xl border border-zinc-200 bg-white/95 p-6 shadow-xs dark:border-white/10 dark:bg-[#111113]/90 dark:shadow-none">
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{category.subtitle}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono-label text-xs font-medium text-zinc-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Scroll-Driven 8-Node Orbital Dial */}
          <div className="flex justify-center lg:col-span-4">
            <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
              <motion.div
                style={prefersReduced ? undefined : { rotate: dialRotate }}
                className="relative h-full w-full rounded-full border border-emerald-500/25"
              >
                <div className="absolute inset-6 rounded-full border border-dashed border-teal-400/25" />
                {ORBITAL_NODES.map((node, i) => {
                  const angle = (i / ORBITAL_NODES.length) * Math.PI * 2;
                  const r = 46; // percentage radius
                  const left = `${50 + r * Math.cos(angle)}%`;
                  const top = `${50 + r * Math.sin(angle)}%`;
                  return (
                    <div
                      key={node}
                      style={{ left, top }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <span className="block h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.85)]" />
                    </div>
                  );
                })}
              </motion.div>

              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono-label text-[10px] font-semibold tracking-widest text-emerald-600 uppercase dark:text-emerald-400">
                  8-NODE CORE
                </span>
                <span className="mt-1 text-sm font-bold text-zinc-900 dark:text-white">
                  Full-Stack &amp; AI
                </span>
                <span className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  + Digital Growth
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
