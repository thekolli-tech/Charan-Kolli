"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, Download, Film } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";

const NAV_LINKS = [
  { id: "about", label: "STORY", href: "/#about" },
  { id: "journey", label: "JOURNEY", href: "/#journey" },
  { id: "skills", label: "ARSENAL", href: "/#skills" },
  { id: "projects", label: "WORKS", href: "/#projects" },
  { id: "experience", label: "EXPERIENCE", href: "/#experience" },
  { id: "contact", label: "CONTACT", href: "/#contact" },
];

export default function Navbar({
  onSwitchToPresentation,
}: {
  onSwitchToPresentation?: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e24]"
          aria-label="Charan Teja Kolli Home"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#c81e24] font-display text-lg text-white transition-transform duration-300 group-hover:scale-105">
            C
          </span>
          <span className="font-display text-2xl tracking-wide text-[#f6f4ef]">
            {PERSONAL_BRAND.shortName}
          </span>
        </Link>

        {/* Desktop Nav with Animated Active Indicator */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 font-mono-label text-[11px] font-semibold tracking-[0.18em] transition-colors ${
                  isActive ? "text-[#f6f4ef]" : "text-zinc-400 hover:text-[#d6b88d]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#c81e24]"
                  />
                )}
              </Link>
            );
          })}

          {onSwitchToPresentation && (
            <button
              type="button"
              onClick={onSwitchToPresentation}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 font-mono-label text-[10px] font-bold tracking-wider text-[#d6b88d] uppercase transition-colors hover:border-[#c81e24] hover:text-white"
            >
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              REEL
            </button>
          )}
          <MagneticButton strength={0.18}>
            <a
              href={PERSONAL_BRAND.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d6b88d]/30 bg-white/5 px-4 py-2 font-mono-label text-[11px] font-semibold tracking-wider text-[#f6f4ef] transition-all hover:border-[#c81e24] hover:bg-[#c81e24] hover:text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              RESUME
            </a>
          </MagneticButton>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-white/15 p-2 text-[#f6f4ef] md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#09090b] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`font-mono-label py-1.5 text-xs font-semibold tracking-widest ${
                  activeId === item.id ? "text-[#c81e24]" : "text-zinc-300 hover:text-[#d6b88d]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={PERSONAL_BRAND.resumeUrl}
              download
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#c81e24] px-4 py-2 font-mono-label text-xs font-semibold tracking-wider text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              DOWNLOAD RESUME
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
