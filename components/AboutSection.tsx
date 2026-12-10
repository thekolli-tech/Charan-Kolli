"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { PERSONAL_BRAND } from "@/data/portfolio";

export default function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="about"
      className="relative z-10 border-b border-white/10 bg-[#09090b]/75 py-20 backdrop-blur-xs sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="grid gap-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <p className="font-mono-label text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              About Me
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Product-minded engineering with business execution
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-300">
              {PERSONAL_BRAND.introParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#111113] p-6 sm:p-7">
              <p className="font-mono-label text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                Professional Interests
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {PERSONAL_BRAND.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
