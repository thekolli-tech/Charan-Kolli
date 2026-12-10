"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import SpotlightCard from "./SpotlightCard";

function TiltProjectCard({
  project,
  idx,
}: {
  project: ProjectItem;
  idx: number;
}) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 22 });
  const sy = useSpring(my, { stiffness: 220, damping: 22 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [6.5, -6.5]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6.5, 6.5]);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === "touch") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div style={{ perspective: 1100 }}>
      <motion.article
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={prefersReduced ? undefined : { rotateX, rotateY }}
        initial={
          prefersReduced
            ? false
            : {
                opacity: 0,
                scale: 0.84,
                rotateX: 14,
                y: 36,
                filter: "blur(8px)",
              }
        }
        whileInView={{
          opacity: 1,
          scale: 1,
          rotateX: 0,
          y: 0,
          filter: "blur(0px)",
        }}
        viewport={{ once: true, amount: "some" }}
        transition={{
          duration: 0.65,
          delay: idx * 0.08,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        <SpotlightCard className="flex h-full flex-col rounded-2xl border border-zinc-200/90 bg-white/85 shadow-lg backdrop-blur-md transition-colors hover:border-emerald-500/50 dark:border-white/10 dark:bg-[#09090b]/85 dark:shadow-none">
          <Link
            href={`/projects/${project.slug}`}
            className="relative block aspect-[16/10] w-full overflow-hidden border-b border-zinc-200 bg-zinc-100 dark:border-white/10 dark:bg-zinc-950"
          >
            <Image
              src={project.screenshot}
              alt={`${project.name} live website preview`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
            />
            {/* Diagonal Glare Sweep on Hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[150%]"
            />
          </Link>

          <div className="flex flex-1 flex-col p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-zinc-200 bg-white p-1 dark:border-white/10">
                <Image
                  src={project.logo}
                  alt={`${project.name} logo`}
                  fill
                  sizes="40px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-zinc-900 dark:text-white">
                  {project.name}
                </h3>
                <p className="font-mono-label text-[11px] text-emerald-600 dark:text-emerald-400">
                  {project.category}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {project.shortDescription}
            </p>

            {project.brandNote && (
              <p className="mt-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs leading-relaxed text-amber-800 dark:border-amber-500/25 dark:text-amber-200">
                {project.brandNote}
              </p>
            )}

            <div className="mt-5">
              <p className="font-mono-label text-[10px] font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Involvement
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {project.involvement.slice(0, 4).map((role) => (
                  <span
                    key={role}
                    className="rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-[11px] text-zinc-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300"
                  >
                    {role}
                  </span>
                ))}
                {project.involvement.length > 4 && (
                  <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] text-zinc-500 dark:border-white/10 dark:bg-white/[0.02] dark:text-zinc-400">
                    +{project.involvement.length - 4} more
                  </span>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-label text-[11px] text-zinc-500"
                >
                  • {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-zinc-200 pt-4 dark:border-white/10">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 transition-colors hover:text-emerald-600 dark:text-white dark:hover:text-emerald-400"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Case Study
              </Link>

              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-600 dark:bg-white/10"
              >
                Visit Website
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </SpotlightCard>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative z-10 border-b border-zinc-200/70 bg-zinc-50/30 py-20 transition-colors duration-300 dark:border-white/10 dark:bg-[#111113]/30 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
              Selected Work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Production platforms and digital initiatives spanning SaaS
            engineering, AI integration, e-commerce, and digital growth.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <TiltProjectCard key={project.id} project={project} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
