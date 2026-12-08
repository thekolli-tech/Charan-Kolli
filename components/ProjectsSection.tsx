"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { MOTION_EASE, SPRING_CONFIG } from "@/lib/motion";
import MagneticButton from "./MagneticButton";

function ProjectChapterCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const isEven = index % 2 === 1;
  const prefersReduced = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, SPRING_CONFIG.tilt);
  const smoothY = useSpring(mouseY, SPRING_CONFIG.tilt);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3.5, 3.5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      initial={prefersReduced ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: MOTION_EASE.ambition }}
      className="grid items-center gap-10 rounded-3xl border border-white/10 bg-[#111114] p-6 transition-colors duration-300 hover:border-[#d6b88d]/30 sm:p-10 lg:grid-cols-12"
    >
      {/* Cinematic Image Reveal + Controlled 3D Perspective */}
      <div
        className={`lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"}`}
        style={{ perspective: 1000 }}
      >
        <motion.div
          ref={frameRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={prefersReduced ? undefined : { rotateX, rotateY }}
          initial={
            prefersReduced
              ? false
              : { clipPath: "inset(8% 0% 8% 0% round 16px)", opacity: 0.6 }
          }
          whileInView={
            prefersReduced
              ? undefined
              : { clipPath: "inset(0% 0% 0% 0% round 16px)", opacity: 1 }
          }
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: MOTION_EASE.ambition }}
        >
          <Link
            href={`/projects/${project.slug}`}
            className="group block overflow-hidden rounded-2xl border border-white/15 bg-[#09090b] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 bg-[#18181b] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#c81e24]" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              </div>
              <span className="font-mono-label text-[11px] text-zinc-400">
                {project.displayUrl}
              </span>
              <span className="font-mono-label text-[10px] font-bold text-[#d6b88d]">
                {project.number}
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
        </motion.div>
      </div>

      {/* Story & Verified Contribution */}
      <div className={`lg:col-span-5 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white p-1">
            <Image
              src={project.logo}
              alt={`${project.name} logo`}
              fill
              sizes="44px"
              className="object-contain p-0.5"
            />
          </div>
          <div>
            <p className="font-mono-label text-[10px] font-bold tracking-[0.2em] text-[#c81e24] uppercase">
              {project.chapterLabel}
            </p>
            <h3 className="font-display text-3xl tracking-wide text-[#f6f4ef] uppercase">
              {project.name}
            </h3>
          </div>
        </div>

        <p className="font-editorial mt-5 text-xl italic leading-snug text-zinc-200">
          {project.storyNarrative}
        </p>

        <p className="mt-3 text-sm leading-relaxed text-zinc-400">
          {project.shortDescription}
        </p>

        {project.brandNote && (
          <p className="mt-4 rounded-xl border border-[#c81e24]/35 bg-[#c81e24]/10 px-3.5 py-2.5 text-xs leading-relaxed text-red-200">
            {project.brandNote}
          </p>
        )}

        <div className="mt-5">
          <p className="font-mono-label text-[10px] font-bold tracking-[0.2em] text-[#d6b88d]/80 uppercase">
            MY INVOLVEMENT
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {project.involvement.slice(0, 5).map((role) => (
              <span
                key={role}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-200"
              >
                {role}
              </span>
            ))}
            {project.involvement.length > 5 && (
              <span className="rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-1 text-[11px] text-zinc-400">
                +{project.involvement.length - 5} more
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="font-mono-label text-[10px] font-semibold tracking-wider text-zinc-400 uppercase"
            >
              • {tech}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          <MagneticButton strength={0.18}>
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#c81e24] px-4 py-2.5 font-mono-label text-[11px] font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#a6161b]"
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
              className="inline-flex items-center gap-1.5 rounded-md border border-[#d6b88d]/25 bg-white/[0.04] px-4 py-2.5 font-mono-label text-[11px] font-bold tracking-wider text-[#f6f4ef] uppercase transition-colors hover:border-[#d6b88d]/60 hover:bg-white/10"
            >
              VISIT SITE
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </MagneticButton>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative border-b border-white/10 bg-[#09090b] py-20 text-[#f6f4ef] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#c81e24] uppercase">
              CHAPTER IV · SELECTED WORKS
            </p>
            <h2 className="font-display mt-2 text-5xl tracking-tight text-[#f6f4ef] uppercase sm:text-6xl lg:text-7xl">
              THE FOUR VENTURES.
            </h2>
          </div>
          <p className="font-editorial max-w-md text-xl italic text-zinc-400">
            Four real-world platforms—each a chapter in building, positioning,
            and shipping digital products.
          </p>
        </div>

        <div className="mt-16 space-y-20">
          {PROJECTS.map((project, idx) => (
            <ProjectChapterCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
