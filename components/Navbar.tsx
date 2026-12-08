"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "ABOUT", href: "/#about" },
  { label: "JOURNEY", href: "/#journey" },
  { label: "SKILLS", href: "/#skills" },
  { label: "PROJECTS", href: "/#projects" },
  { label: "EXPERIENCE", href: "/#experience" },
  { label: "CONTACT", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e4e2dc] bg-[#f8f7f4]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c81e24]"
          aria-label="Charan Teja Kolli Home"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#c81e24] font-display text-lg text-white transition-transform group-hover:scale-105">
            C
          </span>
          <span className="font-display text-2xl tracking-wide text-[#111111]">
            {PERSONAL_BRAND.shortName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono-label text-xs font-semibold tracking-widest text-[#111111]/80 transition-colors hover:text-[#c81e24]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={PERSONAL_BRAND.resumeUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2 font-mono-label text-[11px] font-semibold tracking-wider text-white transition-colors hover:bg-[#c81e24]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            RESUME
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md border border-[#e4e2dc] p-2 text-[#111111] md:hidden"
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
          className="border-t border-[#e4e2dc] bg-[#f8f7f4] px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono-label py-1.5 text-xs font-semibold tracking-widest text-[#111111] hover:text-[#c81e24]"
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
