import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CornerWebTopLeft, CornerWebBottomRight } from "@/components/SpiderIllustrations";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f8f7f4]">
      <Navbar />
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-5 py-24 text-center">
        <CornerWebTopLeft className="pointer-events-none absolute top-0 left-0 h-52 w-52 opacity-60" />
        <CornerWebBottomRight className="pointer-events-none absolute right-0 bottom-0 h-52 w-52 opacity-60" />

        <div className="relative z-10 max-w-md">
          <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#c81e24] uppercase">
            ERROR 404 · PAGE NOT FOUND
          </p>
          <h1 className="font-display mt-3 text-7xl text-[#111111] sm:text-8xl">
            404.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#52525b] sm:text-base">
            Looks like this thread isn&apos;t connected to the web. Head back to
            the main portfolio to explore Charan Teja Kolli&apos;s work.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#c81e24] px-6 py-3.5 font-mono-label text-xs font-bold tracking-widest text-white uppercase shadow-sm transition-colors hover:bg-[#a6161b]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            BACK TO HOME
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
