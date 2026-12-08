"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, FileText } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { StandingHeroIllustration } from "./SpiderIllustrations";

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative border-b border-[#e4e2dc] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-label text-xs font-bold tracking-[0.2em] text-[#c81e24] uppercase">
              FEATURED WORKS · SELECTED FOUR
            </p>
            <h2 className="font-display mt-2 text-4xl tracking-tight text-[#111111] uppercase sm:text-5xl lg:text-6xl">
              PROJECTS.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#52525b]">
            Four live digital products and platforms across SaaS, AI workflows,
            digital commerce, real estate media, and growth strategy.
          </p>
        </div>

        {/* Layout matching reference video: Standing Hero on left + 2x2 Project Grid */}
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          <div className="hidden lg:col-span-3 lg:flex lg:justify-center">
            <div className="sticky top-28 flex flex-col items-center">
              <StandingHeroIllustration className="h-80 w-52" />
              <span className="mt-4 font-mono-label text-[11px] font-semibold tracking-widest text-[#52525b] uppercase">
                04 VERIFIED WORKS
              </span>
            </div>
          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:col-span-9">
            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#e4e2dc] bg-[#f8f7f4] transition-all duration-300 hover:-translate-y-1 hover:border-[#111111]/40 hover:shadow-[0_20px_40px_-20px_rgba(17,17,17,0.18)]"
              >
                {/* Live Website Screenshot */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#e4e2dc] bg-[#111111]"
                >
                  <Image
                    src={project.screenshot}
                    alt={`${project.name} live website preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-[#111111]/85 px-3 py-1 backdrop-blur-xs">
                    <span className="font-mono-label text-[11px] font-bold text-[#c81e24]">
                      {project.number}
                    </span>
                    <span className="font-mono-label text-[10px] font-medium text-white">
                      {project.displayUrl}
                    </span>
                  </div>
                </Link>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  {/* Logo + Title */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[#e4e2dc] bg-white p-1">
                        <Image
                          src={project.logo}
                          alt={`${project.name} logo`}
                          fill
                          sizes="40px"
                          className="object-contain p-0.5"
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold tracking-tight text-[#111111] uppercase">
                          {project.name}
                        </h3>
                        <p className="font-mono-label text-[10px] font-semibold tracking-wider text-[#c81e24] uppercase">
                          {project.category}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#3f3f46]">
                    {project.shortDescription}
                  </p>

                  {project.brandNote && (
                    <p className="mt-3 rounded-md border border-[#c81e24]/25 bg-[#c81e24]/5 px-3 py-2 text-xs leading-relaxed text-[#7f1d1d]">
                      {project.brandNote}
                    </p>
                  )}

                  {/* My Involvement Tags */}
                  <div className="mt-4">
                    <p className="font-mono-label text-[10px] font-bold tracking-widest text-[#52525b] uppercase">
                      MY INVOLVEMENT
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {project.involvement.slice(0, 4).map((role) => (
                        <span
                          key={role}
                          className="rounded bg-white px-2.5 py-1 text-[11px] font-medium text-[#111111] ring-1 ring-[#e4e2dc]"
                        >
                          {role}
                        </span>
                      ))}
                      {project.involvement.length > 4 && (
                        <span className="rounded bg-[#111111]/5 px-2.5 py-1 text-[11px] font-medium text-[#52525b]">
                          +{project.involvement.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Verified Tech */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-label text-[10px] font-semibold tracking-wide text-[#52525b] uppercase"
                      >
                        • {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#e4e2dc] pt-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 font-mono-label text-xs font-bold tracking-wider text-[#111111] uppercase transition-colors hover:text-[#c81e24]"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      CASE STUDY
                    </Link>

                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md bg-[#111111] px-3.5 py-2 font-mono-label text-[11px] font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#c81e24]"
                    >
                      VISIT SITE
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
