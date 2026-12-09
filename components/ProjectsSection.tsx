"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";
import { PopUp, ScrollCircleStage, SlideDown } from "./ScrollAnimations";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 border-b border-[#e5b94c]/20 bg-[#050711]/85 py-24 backdrop-blur-sm sm:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SlideDown className="flex flex-col justify-between gap-4 pb-14 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.28em] text-[#e5b94c] uppercase">
              04 · VISHWAROOPA — SELECTED WORKS
            </p>
            <h2 className="font-display mt-2 text-5xl text-[#f8f5ee] uppercase sm:text-7xl lg:text-8xl">
              THE FOUR REALMS.
            </h2>
          </div>
          <p className="font-editorial max-w-md text-xl italic text-slate-300">
            Four living platforms—each engineered, positioned, and sustained in
            production.
          </p>
        </SlideDown>

        <div className="space-y-28 sm:space-y-36">
          {PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={project.id}
                className="relative grid items-center gap-12 border-t border-[#e5b94c]/25 pt-14 lg:grid-cols-12"
              >
                {/* Monumental Watermark Numeral */}
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none absolute -top-8 right-0 text-[9rem] leading-none text-[#e5b94c]/[0.06] select-none sm:text-[13rem]"
                >
                  {project.number}
                </span>

                {/* Live Website Cinema Showcase */}
                <div
                  className={`relative z-10 lg:col-span-7 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <ScrollCircleStage>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group relative block overflow-hidden rounded-xl border border-[#e5b94c]/30 bg-[#0b1022] shadow-[0_35px_90px_-20px_rgba(0,0,0,0.95)]"
                    >
                      <div className="flex items-center justify-between border-b border-white/10 bg-[#050711]/90 px-4 py-2.5">
                        <span className="font-mono-label text-[11px] text-[#38bdf8]">
                          {project.displayUrl}
                        </span>
                        <span className="font-mono-label text-[10px] font-bold text-[#e5b94c]">
                          REALM {project.number} / 04
                        </span>
                      </div>
                      <div className="relative aspect-[16/10] w-full overflow-hidden">
                        <Image
                          src={project.screenshot}
                          alt={`${project.name} live website preview`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </div>
                    </Link>
                  </ScrollCircleStage>
                </div>

                {/* Editorial Details */}
                <PopUp
                  className={`relative z-10 lg:col-span-5 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#e5b94c]/40 bg-white p-1">
                      <Image
                        src={project.logo}
                        alt={`${project.name} logo`}
                        fill
                        sizes="48px"
                        className="object-contain p-0.5"
                      />
                    </div>
                    <div>
                      <p className="font-mono-label text-[10px] font-bold tracking-[0.22em] text-[#38bdf8] uppercase">
                        {project.category}
                      </p>
                      <h3 className="font-display text-4xl tracking-wide text-[#f8f5ee] uppercase">
                        {project.name}
                      </h3>
                    </div>
                  </div>

                  <p className="font-editorial mt-6 text-2xl italic leading-snug text-[#f8f5ee]/90">
                    {project.storyNarrative}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {project.shortDescription}
                  </p>

                  {project.brandNote && (
                    <p className="mt-4 border-l-2 border-[#e5b94c] pl-3.5 text-xs leading-relaxed text-[#fde68a]">
                      {project.brandNote}
                    </p>
                  )}

                  <div className="mt-6">
                    <p className="font-mono-label text-[10px] font-bold tracking-[0.22em] text-[#e5b94c] uppercase">
                      MY INVOLVEMENT
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1.5">
                      {project.involvement.map((role) => (
                        <span
                          key={role}
                          className="text-xs font-medium text-slate-200"
                        >
                          · {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-label text-[10px] font-semibold tracking-wider text-[#38bdf8] uppercase"
                      >
                        [{tech}]
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <MagneticButton strength={0.18}>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#e5b94c] px-6 py-3 font-mono-label text-[11px] font-bold tracking-widest text-[#050711] uppercase transition-colors hover:bg-[#fde68a]"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        CASE STUDY
                      </Link>
                    </MagneticButton>

                    <MagneticButton strength={0.18}>
                      <a
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/40 px-6 py-3 font-mono-label text-[11px] font-bold tracking-widest text-[#f8f5ee] uppercase transition-colors hover:border-[#e5b94c]"
                      >
                        VISIT LIVE
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </MagneticButton>
                  </div>
                </PopUp>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
