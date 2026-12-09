"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";
import { PopUp, ScrollCircleStage, SlideDown } from "./ScrollAnimations";

function CosmicRealmCard({
  project,
  index,
  total,
}: {
  project: ProjectItem;
  index: number;
  total: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const isEven = index % 2 === 1;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, index === total - 1 ? 1 : 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 0.9, 1], [1, 1, index === total - 1 ? 1 : 0.55]);

  return (
    <div
      ref={containerRef}
      className="lg:sticky lg:top-24"
      style={{ zIndex: 10 + index }}
    >
      <motion.article
        style={prefersReduced ? undefined : { scale, opacity }}
        className="grid items-center gap-8 rounded-3xl border border-[#e5b94c]/30 bg-[#0b1022] p-6 shadow-[0_30px_70px_-20px_rgba(5,7,17,0.95)] sm:p-10 lg:grid-cols-12"
      >
        {/* Browser-Framed Live Screenshot with Scroll-Played Circle-Out */}
        <div className={`lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
          <ScrollCircleStage>
            <Link
              href={`/projects/${project.slug}`}
              className="group block overflow-hidden rounded-2xl border border-[#e5b94c]/25 bg-[#050711] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 bg-[#090d1a] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e5b94c]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e11d48]" />
                </div>
                <span className="font-mono-label text-[11px] text-slate-300">
                  {project.displayUrl}
                </span>
                <span className="font-mono-label text-[10px] font-bold text-[#e5b94c]">
                  {project.number} / 0{total}
                </span>
              </div>
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={project.screenshot}
                  alt={`${project.name} live website preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
            </Link>
          </ScrollCircleStage>
        </div>

        {/* Venture Story & Verified Contribution */}
        <PopUp className={`lg:col-span-5 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#e5b94c]/30 bg-white p-1">
              <Image
                src={project.logo}
                alt={`${project.name} logo`}
                fill
                sizes="44px"
                className="object-contain p-0.5"
              />
            </div>
            <div>
              <p className="font-mono-label text-[10px] font-bold tracking-[0.2em] text-[#38bdf8] uppercase">
                REALM {project.number} · {project.category}
              </p>
              <h3 className="font-display text-3xl tracking-wide text-[#f8f5ee] uppercase">
                {project.name}
              </h3>
            </div>
          </div>

          <p className="font-editorial mt-5 text-xl italic leading-snug text-slate-200">
            {project.storyNarrative}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            {project.shortDescription}
          </p>

          {project.brandNote && (
            <p className="mt-4 rounded-xl border border-[#e5b94c]/35 bg-[#e5b94c]/10 px-3.5 py-2.5 text-xs leading-relaxed text-[#fde68a]">
              {project.brandNote}
            </p>
          )}

          <div className="mt-5">
            <p className="font-mono-label text-[10px] font-bold tracking-[0.2em] text-[#e5b94c] uppercase">
              MY INVOLVEMENT
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {project.involvement.slice(0, 5).map((role) => (
                <span
                  key={role}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-200"
                >
                  {role}
                </span>
              ))}
              {project.involvement.length > 5 && (
                <span className="rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-1 text-[11px] text-slate-400">
                  +{project.involvement.length - 5} more
                </span>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="font-mono-label text-[10px] font-semibold tracking-wider text-slate-400 uppercase"
              >
                • {tech}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            <MagneticButton strength={0.18}>
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 rounded-md bg-[#e5b94c] px-4 py-2.5 font-mono-label text-[11px] font-bold tracking-wider text-[#050711] uppercase transition-colors hover:bg-[#facc15]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                READ CASE STUDY
              </Link>
            </MagneticButton>

            <MagneticButton strength={0.18}>
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#38bdf8]/30 bg-white/[0.04] px-4 py-2.5 font-mono-label text-[11px] font-bold tracking-wider text-[#f8f5ee] uppercase transition-colors hover:border-[#e5b94c] hover:bg-white/10"
              >
                VISIT SITE
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </MagneticButton>
          </div>
        </PopUp>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative overflow-x-clip border-b border-[#e5b94c]/20 bg-[#050711] py-20 text-[#f8f5ee] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SlideDown className="flex flex-col justify-between gap-4 border-b border-white/10 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#e5b94c] uppercase">
              CHAPTER IV · VISHWAROOPA
            </p>
            <h2 className="font-display mt-2 text-5xl tracking-tight text-[#f8f5ee] uppercase sm:text-6xl lg:text-7xl">
              THE FOUR REALMS.
            </h2>
          </div>
          <p className="font-editorial max-w-md text-xl italic text-slate-400">
            Four living digital platforms—each created, architected, and
            sustained across SaaS, AI, commerce, and growth.
          </p>
        </SlideDown>

        <div className="mt-14 space-y-14 lg:space-y-24">
          {PROJECTS.map((project, idx) => (
            <CosmicRealmCard
              key={project.id}
              project={project}
              index={idx}
              total={PROJECTS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
