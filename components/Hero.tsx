"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";

export default function Hero() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="hero"
      className="bg-subtle-grid relative border-b border-white/10 bg-[#09090b] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7"
        >
          <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 font-mono-label text-xs font-medium text-blue-400">
            {PERSONAL_BRAND.positioning}
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {PERSONAL_BRAND.name}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            Building digital products, scalable SaaS platforms, AI-assisted
            workflows, and growth systems—turning ideas into practical business
            solutions.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              View Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_BRAND.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl border border-white/10 bg-[#111113] p-6 sm:p-8">
            <p className="font-mono-label text-xs font-semibold tracking-wider text-zinc-400 uppercase">
              Core Engineering &amp; Product Stack
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {PERSONAL_BRAND.primaryStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono-label text-xs font-medium text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="font-mono-label text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                Focus Areas
              </p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                <li>• Full-Stack Web &amp; SaaS Architecture</li>
                <li>• AI Integration &amp; Workflow Automation</li>
                <li>• Digital Marketing, Meta Ads &amp; Brand Strategy</li>
                <li>• Product Management &amp; Business Execution</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
