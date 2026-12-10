import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#fafafa] text-zinc-900 transition-colors duration-300 dark:bg-[#09090b] dark:text-[#fafafa]">
      <Navbar />
      <main className="bg-subtle-grid flex flex-1 items-center justify-center px-5 py-24 text-center">
        <div className="max-w-md">
          <p className="font-mono-label text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
            Error 404
          </p>
          <h1 className="mt-3 text-6xl font-bold text-zinc-900 dark:text-white sm:text-7xl">
            404
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
            The page you&apos;re looking for doesn&apos;t exist. Return to the
            portfolio homepage to explore Charan Teja Kolli&apos;s work.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
