import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SudarshanaChakra } from "@/components/VishnuMotifs";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#050711] text-[#f8f5ee]">
      <Navbar />
      <main className="bg-cosmic-grid relative flex flex-1 items-center justify-center overflow-hidden px-5 py-24 text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 opacity-15"
        >
          <div className="animate-chakra-spin h-full w-full">
            <SudarshanaChakra className="h-full w-full" />
          </div>
        </div>

        <div className="relative z-10 max-w-md">
          <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#e5b94c] uppercase">
            ERROR 404 · REALM NOT FOUND
          </p>
          <h1 className="font-display mt-3 text-7xl text-[#f8f5ee] sm:text-8xl">
            404.
          </h1>
          <p className="font-editorial mt-4 text-xl italic text-slate-300">
            This coordinate lies outside Vaikuntha. Return to explore Charan
            Teja Kolli&apos;s work.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#e5b94c] px-6 py-3.5 font-mono-label text-xs font-bold tracking-widest text-[#050711] uppercase shadow-sm transition-colors hover:bg-[#facc15]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            RETURN TO VAIKUNTHA
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
