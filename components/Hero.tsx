"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDown, Download } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";
import MagneticButton from "./MagneticButton";
import { UrdhvaPundraMark } from "./VishnuMotifs";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const firstNameX = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const lastNameX = useTransform(scrollYProgress, [0, 1], [0, 70]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-x-clip px-5 py-24 text-center sm:px-8"
    >
      {/* Monumental Centerpiece floating directly over the 3D WebGL Sudarshana Chakra */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { scale: titleScale, opacity: titleOpacity }
        }
        className="relative z-10 mx-auto max-w-6xl"
      >
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: MOTION_EASE.precision }}
          className="mx-auto inline-flex items-center gap-3 rounded-full border border-[#e5b94c]/40 bg-[#050711]/70 px-5 py-2 backdrop-blur-md"
        >
          <UrdhvaPundraMark className="h-5 w-5" />
          <span className="font-mono-label text-[11px] font-bold tracking-[0.28em] text-[#e5b94c] uppercase">
            {PERSONAL_BRAND.positioning}
          </span>
        </motion.div>

        <h1 className="font-display mt-8 overflow-hidden text-[15vw] leading-[0.86] tracking-tight uppercase sm:text-[11.5vw] lg:text-[9.5rem]">
          <motion.span
            style={prefersReduced ? undefined : { x: firstNameX }}
            initial={prefersReduced ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: MOTION_EASE.ambition }}
            className="block text-[#f8f5ee] drop-shadow-[0_10px_40px_rgba(5,7,17,0.9)]"
          >
            {PERSONAL_BRAND.firstName}
          </motion.span>
          <motion.span
            style={prefersReduced ? undefined : { x: lastNameX }}
            initial={prefersReduced ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: MOTION_EASE.ambition }}
            className="block bg-gradient-to-r from-[#e5b94c] via-[#fde68a] to-[#38bdf8] bg-clip-text text-transparent drop-shadow-[0_10px_40px_rgba(229,185,76,0.25)]"
          >
            {PERSONAL_BRAND.lastName}.
          </motion.span>
        </h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: MOTION_EASE.precision }}
          className="font-editorial mx-auto mt-6 max-w-3xl text-2xl italic leading-snug text-[#f8f5ee]/90 sm:text-4xl"
        >
          &ldquo;Order from chaos. Architecting systems that{" "}
          <span className="text-[#e5b94c]">create</span>,{" "}
          <span className="text-[#38bdf8]">preserve</span>, and scale
          meaningful digital worlds.&rdquo;
        </motion.p>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.36, ease: MOTION_EASE.builder }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton>
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#e5b94c] px-8 py-4 font-mono-label text-xs font-bold tracking-[0.2em] text-[#050711] uppercase shadow-[0_0_40px_rgba(229,185,76,0.45)] transition-all hover:bg-[#fde68a]"
            >
              ENTER THE REALMS
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </MagneticButton>

          <MagneticButton>
            <a
              href={PERSONAL_BRAND.resumeUrl}
              download
              className="inline-flex items-center gap-2.5 rounded-full border border-[#38bdf8]/40 bg-[#050711]/75 px-8 py-4 font-mono-label text-xs font-bold tracking-[0.2em] text-[#f8f5ee] uppercase backdrop-blur-md transition-all hover:border-[#e5b94c]"
            >
              <Download className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
              RESUME
            </a>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* Bottom Scroll Cue */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 font-mono-label text-[10px] font-semibold tracking-[0.28em] text-[#e5b94c]/80 uppercase hover:text-[#f8f5ee]"
        >
          <span>SCROLL TO AWAKEN</span>
          <span className="h-8 w-px bg-gradient-to-b from-[#e5b94c] to-transparent" />
        </a>
      </motion.div>
    </section>
  );
}
