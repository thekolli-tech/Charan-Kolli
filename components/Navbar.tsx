"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, Download, BookOpen } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";

const NAV_LINKS = [
  { id: "about", label: "CH. I · STORY", href: "/#about" },
  { id: "journey", label: "CH. II · ARC", href: "/#journey" },
  { id: "skills", label: "CH. III · CRAFT", href: "/#skills" },
  { id: "projects", label: "CH. IV · CHRONICLES", href: "/#projects" },
  { id: "experience", label: "CH. V · LEDGER", href: "/#experience" },
  { id: "contact", label: "SIGNING", href: "/#contact" },
];

export default function Navbar() {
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
    <header className="sticky top-0 z-50 border-b border-[#d4af37]/20 bg-[#09080b]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
          aria-label="Charan Teja Kolli Autobiography Home"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#d4af37]/50 bg-[#b91c1c] text-[#f7f2e7] transition-transform duration-300 group-hover:scale-105">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="leading-none">
            <span className="font-display block text-xl tracking-wide text-[#f7f2e7]">
              {PERSONAL_BRAND.shortName}
            </span>
            <span className="font-mono-label block text-[8px] tracking-[0.22em] text-[#d4af37] uppercase">
              AUTOBIOGRAPHY
            </span>
          </div>
        </Link>

        {/* Desktop Ribbon Nav */}
        <nav aria-label="Book Chapters Navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 font-mono-label text-[10px] font-semibold tracking-[0.16em] transition-colors ${
                  isActive ? "text-[#f7f2e7]" : "text-zinc-400 hover:text-[#d4af37]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#d4af37]"
                  />
                )}
              </Link>
            );
          })}

          <MagneticButton strength={0.18}>
            <a
              href={PERSONAL_BRAND.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 py-1.5 font-mono-label text-[10px] font-bold tracking-wider text-[#f7f2e7] transition-all hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-[#09080b]"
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
          className="inline-flex items-center justify-center rounded-md border border-[#d4af37]/30 p-2 text-[#f7f2e7] lg:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Chapters Navigation"
          className="border-t border-[#d4af37]/20 bg-[#09080b] px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`font-mono-label py-1.5 text-xs font-semibold tracking-widest ${
                  activeId === item.id ? "text-[#d4af37]" : "text-zinc-300 hover:text-[#d4af37]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={PERSONAL_BRAND.resumeUrl}
              download
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#b91c1c] px-4 py-2 font-mono-label text-xs font-semibold tracking-wider text-white"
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
