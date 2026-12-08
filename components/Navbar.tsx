"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Download } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "STORY", href: "/#about" },
  { label: "JOURNEY", href: "/#journey" },
  { label: "ARSENAL", href: "/#skills" },
  { label: "WORKS", href: "/#projects" },
  { label: "EXPERIENCE", href: "/#experience" },
  { label: "CONTACT", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#09090b]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]"
          aria-label="Charan Teja Kolli Home"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#dc2626] font-display text-lg text-white transition-transform duration-300 group-hover:scale-105">
            C
          </span>
          <span className="font-display text-2xl tracking-wide text-[#f6f4ef]">
            {PERSONAL_BRAND.shortName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-mono-label text-[11px] font-semibold tracking-[0.18em] text-zinc-400 transition-colors hover:text-[#f6f4ef]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={PERSONAL_BRAND.resumeUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono-label text-[11px] font-semibold tracking-wider text-[#f6f4ef] transition-all hover:border-[#dc2626] hover:bg-[#dc2626] hover:text-white"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            RESUME
          </a>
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
                className="font-mono-label py-1.5 text-xs font-semibold tracking-widest text-zinc-300 hover:text-[#dc2626]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={PERSONAL_BRAND.resumeUrl}
              download
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-fit items-center gap-2 rounded-full bg-[#dc2626] px-4 py-2 font-mono-label text-xs font-semibold tracking-wider text-white"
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
