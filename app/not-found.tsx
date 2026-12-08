import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] text-[#f6f4ef]">
      <Navbar />
      <main className="bg-architectural-grid relative flex flex-1 items-center justify-center overflow-hidden px-5 py-24 text-center">
        <div className="relative z-10 max-w-md">
          <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#dc2626] uppercase">
            ERROR 404 · CHAPTER NOT FOUND
          </p>
          <h1 className="font-display mt-3 text-7xl text-[#f6f4ef] sm:text-8xl">
            404.
          </h1>
          <p className="font-editorial mt-4 text-xl italic text-zinc-300">
            This page isn&apos;t part of the story. Return to the main portfolio
            to explore Charan Teja Kolli&apos;s work.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#dc2626] px-6 py-3.5 font-mono-label text-xs font-bold tracking-widest text-white uppercase shadow-sm transition-colors hover:bg-[#b91c1c]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            BACK TO PROLOGUE
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
