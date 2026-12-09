"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";

const NAV_LINKS = [
  { id: "about", label: "About", href: "/#about" },
  { id: "journey", label: "Journey", href: "/#journey" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "contact", label: "Contact", href: "/#contact" },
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
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="text-base font-bold tracking-tight text-white transition-opacity hover:opacity-85"
        >
          {PERSONAL_BRAND.name}
        </Link>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  isActive ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={PERSONAL_BRAND.resumeUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-[#09090b] transition-colors hover:bg-zinc-200"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-white/15 p-2 text-white md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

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
                className={`py-1 text-sm font-medium ${
                  activeId === item.id ? "text-white" : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={PERSONAL_BRAND.resumeUrl}
              download
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#09090b]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
