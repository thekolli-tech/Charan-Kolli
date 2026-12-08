"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const CHAPTERS = [
  { id: "hero", code: "00", label: "COVER" },
  { id: "about", code: "I", label: "THE SPARK" },
  { id: "journey", code: "II", label: "THE ARC" },
  { id: "skills", code: "III", label: "THE CRAFT" },
  { id: "projects", code: "IV", label: "CHRONICLES" },
  { id: "experience", code: "V", label: "LEDGER" },
  { id: "contact", code: "VI", label: "SIGNING" },
];

export default function StoryChapterRail() {
  const [active, setActive] = useState("hero");
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 160, damping: 28 });

  useEffect(() => {
    const els = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      Boolean
    ) as HTMLElement[];
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Book Bookmark Navigation"
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 2xl:flex"
    >
      <div className="relative flex flex-col items-end gap-2.5 rounded-2xl border border-[#d4af37]/25 bg-[#09080b]/85 px-3 py-4 backdrop-blur-md">
        <div className="mb-1 h-16 w-[2px] self-center overflow-hidden rounded-full bg-white/10">
          <motion.div
            style={{ scaleY: smoothProgress }}
            className="h-full w-full origin-top bg-gradient-to-b from-[#d4af37] to-[#b91c1c]"
          />
        </div>
        {CHAPTERS.map((ch) => {
          const isCurrent = active === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="group flex items-center gap-2 focus:outline-none"
            >
              <span
                className={`font-mono-label text-[9px] font-bold tracking-widest transition-all ${
                  isCurrent
                    ? "translate-x-0 text-[#f7f2e7] opacity-100"
                    : "translate-x-1 text-zinc-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full font-mono-label text-[9px] font-bold transition-all ${
                  isCurrent
                    ? "scale-110 bg-[#d4af37] text-[#09080b] shadow-[0_0_16px_rgba(212,175,55,0.6)]"
                    : "border border-white/15 bg-white/5 text-zinc-400 group-hover:border-[#d4af37]/60 group-hover:text-[#d4af37]"
                }`}
              >
                {ch.code}
              </span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
