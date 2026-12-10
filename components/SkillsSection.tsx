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
  "AI",
  "Meta Ads",
  "Strategy",
];

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-driven orbital dial rotation (-315deg across section scroll)
  const dialRotate = useTransform(scrollYProgress, [0, 1], [0, -315]);
  const counterRotate = useTransform(scrollYProgress, [0, 1], [0, 315]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative z-10 border-b border-zinc-200/70 bg-[#fafafa]/30 py-20 sm:py-24 dark:border-white/10 dark:bg-[#09090b]/30"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono-label text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              Skills &amp; Technologies
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              Technical &amp; strategic capabilities
            </h2>

            <div
              className="mt-10 grid gap-5 sm:grid-cols-2"
              style={{ perspective: 1000 }}
            >
              {SKILL_CATEGORIES.map((category, idx) => (
                <motion.div
                  key={category.id}
                  initial={
                    prefersReduced
                      ? false
                      : { opacity: 0, rotateY: -20, scale: 0.9, y: 20 }
                  }
                  whileInView={{ opacity: 1, rotateY: 0, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <SpotlightCard className="h-full rounded-2xl border border-zinc-200/90 bg-white/85 p-6 shadow-md backdrop-blur-md dark:border-white/10 dark:bg-[#111113]/85 dark:shadow-none">
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      {category.subtitle}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <motion.span
                          key={skill}
                          whileHover={
                            prefersReduced ? undefined : { scale: 1.07, y: -2 }
                          }
                          className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono-label text-xs font-medium text-zinc-800 transition-colors hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-200"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 3D Gyroscopic Telemetry Core */}
          <div className="flex justify-center lg:col-span-5">
            <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
              {/* Outer Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.18)_0%,transparent_70%)] blur-xl"
              />

              {/* Scroll-driven Orbital Ring with Labeled Nodes */}
              <motion.div
                style={prefersReduced ? undefined : { rotate: dialRotate }}
                className="relative h-full w-full rounded-full border border-emerald-500/35"
              >
                <motion.div
                  animate={prefersReduced ? undefined : { rotate: 360 }}
                  transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-7 rounded-full border border-dashed border-teal-400/35"
                />
                <motion.div
                  animate={prefersReduced ? undefined : { rotate: -360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-14 rounded-full border border-emerald-400/25"
                />

                {ORBITAL_NODES.map((node, i) => {
                  const angle = (i / ORBITAL_NODES.length) * Math.PI * 2;
                  const r = 48;
                  const left = `${50 + r * Math.cos(angle)}%`;
                  const top = `${50 + r * Math.sin(angle)}%`;
                  return (
                    <div
                      key={node}
                      style={{ left, top }}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <motion.div
                        style={
                          prefersReduced ? undefined : { rotate: counterRotate }
                        }
                        className="flex flex-col items-center gap-1"
                      >
                        <span className="block h-3 w-3 rounded-full bg-emerald-500 shadow-[0_0_16px_rgba(16,185,129,0.95)]" />
                        <span className="rounded bg-white/90 px-1.5 py-0.5 font-mono-label text-[9px] font-semibold text-zinc-800 shadow-xs backdrop-blur-xs dark:bg-[#09090b]/90 dark:text-emerald-300">
                          {node}
                        </span>
                      </motion.div>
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
