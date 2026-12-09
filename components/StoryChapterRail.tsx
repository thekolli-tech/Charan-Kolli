"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const CHAPTERS = [
  { id: "hero", code: "ॐ", label: "VAIKUNTHA" },
  { id: "about", code: "01", label: "PRESERVER" },
  { id: "journey", code: "02", label: "EVOLUTION" },
  { id: "skills", code: "03", label: "CHATURBHUJA" },
  { id: "projects", code: "04", label: "REALMS" },
  { id: "experience", code: "05", label: "DHARMA" },
  { id: "contact", code: "06", label: "PORTAL" },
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
      aria-label="Cosmic Realm Navigation"
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 2xl:flex"
    >
      <div className="relative flex flex-col items-end gap-2.5 rounded-2xl border border-[#e5b94c]/25 bg-[#050711]/85 px-3 py-4 backdrop-blur-md">
        <div className="mb-1 h-16 w-[2px] self-center overflow-hidden rounded-full bg-white/10">
          <motion.div
            style={{ scaleY: smoothProgress }}
            className="h-full w-full origin-top bg-gradient-to-b from-[#e5b94c] to-[#38bdf8]"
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
                    ? "translate-x-0 text-[#f8f5ee] opacity-100"
                    : "translate-x-1 text-slate-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-full font-mono-label text-[9px] font-bold transition-all ${
                  isCurrent
                    ? "scale-110 bg-[#e5b94c] text-[#050711] shadow-[0_0_16px_rgba(229,185,76,0.65)]"
                    : "border border-white/15 bg-white/5 text-slate-400 group-hover:border-[#38bdf8]/60 group-hover:text-[#38bdf8]"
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
