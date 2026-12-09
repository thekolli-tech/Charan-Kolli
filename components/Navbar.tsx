"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";
import { UrdhvaPundraMark } from "./VishnuMotifs";

const NAV_LINKS = [
  { id: "about", label: "PRESERVER", href: "/#about" },
  { id: "journey", label: "EVOLUTION", href: "/#journey" },
  { id: "skills", label: "CHATURBHUJA", href: "/#skills" },
  { id: "projects", label: "REALMS", href: "/#projects" },
  { id: "experience", label: "DHARMA", href: "/#experience" },
  { id: "contact", label: "PORTAL", href: "/#contact" },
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
    <header className="sticky top-0 z-50 border-b border-[#e5b94c]/20 bg-[#050711]/88 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5b94c]"
          aria-label="Charan Teja Kolli Home"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#e5b94c]/40 bg-[#0b1022] transition-transform duration-300 group-hover:scale-105">
            <UrdhvaPundraMark className="h-6 w-6" />
          </span>
          <div className="leading-none">
            <span className="font-display block text-xl tracking-wide text-[#f8f5ee]">
              {PERSONAL_BRAND.shortName}
            </span>
            <span className="font-mono-label block text-[8px] tracking-[0.2em] text-[#38bdf8] uppercase">
              FULL-STACK AI ENGINEER
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 font-mono-label text-[10px] font-semibold tracking-[0.16em] transition-colors ${
                  isActive ? "text-[#f8f5ee]" : "text-slate-400 hover:text-[#e5b94c]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-gradient-to-r from-[#e5b94c] to-[#38bdf8]"
                  />
                )}
              </Link>
            );
          })}

          <MagneticButton strength={0.18}>
            <a
              href={PERSONAL_BRAND.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e5b94c]/45 bg-[#e5b94c]/10 px-4 py-1.5 font-mono-label text-[10px] font-bold tracking-wider text-[#f8f5ee] transition-all hover:bg-[#e5b94c] hover:text-[#050711]"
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
          className="inline-flex items-center justify-center rounded-md border border-[#e5b94c]/30 p-2 text-[#f8f5ee] lg:hidden"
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
          className="border-t border-[#e5b94c]/20 bg-[#050711] px-5 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`font-mono-label py-1.5 text-xs font-semibold tracking-widest ${
                  activeId === item.id ? "text-[#e5b94c]" : "text-slate-300 hover:text-[#e5b94c]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={PERSONAL_BRAND.resumeUrl}
              download
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#e5b94c] px-4 py-2 font-mono-label text-xs font-bold tracking-wider text-[#050711]"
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
