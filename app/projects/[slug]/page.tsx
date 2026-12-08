import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PERSONAL_BRAND, PROJECTS } from "@/data/portfolio";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: `${project.name} — Case Study`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.name} | ${PERSONAL_BRAND.name}`,
      description: project.shortDescription,
      images: [{ url: project.screenshot, alt: `${project.name} preview` }],
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <div className="flex min-h-screen flex-col bg-[#f8f7f4]">
      <Navbar />
      <main className="flex-1 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          {/* Back link */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono-label text-xs font-bold tracking-wider text-[#52525b] uppercase transition-colors hover:text-[#c81e24]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            BACK TO SELECTED WORKS
          </Link>

          {/* Header */}
          <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#e4e2dc] bg-white p-1.5 shadow-2xs">
                <Image
                  src={project.logo}
                  alt={`${project.name} logo`}
                  fill
                  sizes="56px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="font-mono-label text-xs font-bold tracking-[0.2em] text-[#c81e24] uppercase">
                  CASE STUDY {project.number} · {project.category}
                </p>
                <h1 className="font-display mt-1 text-4xl tracking-tight text-[#111111] uppercase sm:text-5xl">
                  {project.name}
                </h1>
              </div>
            </div>

            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-md bg-[#c81e24] px-5 py-3 font-mono-label text-xs font-bold tracking-widest text-white uppercase shadow-sm transition-colors hover:bg-[#a6161b]"
            >
              VISIT {project.displayUrl}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-6 text-lg leading-relaxed text-[#3f3f46]">
            {project.fullOverview}
          </p>

          {project.brandNote && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#c81e24]/30 bg-[#c81e24]/5 p-4 text-sm text-[#7f1d1d]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#c81e24]" aria-hidden="true" />
              <p>{project.brandNote}</p>
            </div>
          )}

          {/* Actual Website Screenshot */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-[#e4e2dc] bg-[#111111] shadow-md">
            <div className="flex items-center gap-2 border-b border-zinc-800 bg-zinc-900 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#c81e24]" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
              <span className="ml-2 font-mono-label text-[11px] text-zinc-400">
                {project.website}
              </span>
            </div>
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={project.screenshot}
                alt={`${project.name} live website screenshot`}
                fill
                sizes="(max-width: 1024px) 100vw, 960px"
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          {/* Distinction: Platform Context vs Personal Contribution */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#e4e2dc] bg-white p-6">
              <p className="font-mono-label text-[11px] font-bold tracking-widest text-[#52525b] uppercase">
                PLATFORM & BUSINESS CONTEXT
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#3f3f46]">
                {project.platformContext}
              </p>
            </div>

            <div className="rounded-2xl border border-[#c81e24]/30 bg-white p-6">
              <p className="font-mono-label text-[11px] font-bold tracking-widest text-[#c81e24] uppercase">
                MY VERIFIED CONTRIBUTION
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#111111]">
                {project.personalContributionNote}
              </p>
            </div>
          </div>

          {/* Involvement & Technologies */}
          <div className="mt-8 grid gap-6 md:grid-cols-12">
            <div className="rounded-2xl border border-[#e4e2dc] bg-white p-6 md:col-span-7">
              <h2 className="font-display text-2xl text-[#111111] uppercase">
                SCOPE OF INVOLVEMENT
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {project.involvement.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[#27272a]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#c81e24]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#e4e2dc] bg-white p-6 md:col-span-5">
              <h2 className="font-display text-2xl text-[#111111] uppercase">
                TECHNOLOGIES & TOOLS
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#e4e2dc] bg-[#f8f7f4] px-3 py-1.5 font-mono-label text-xs font-semibold text-[#111111]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Key Execution Highlights */}
          <div className="mt-8 rounded-2xl border border-[#e4e2dc] bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl text-[#111111] uppercase">
              EXECUTION HIGHLIGHTS
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {project.highlights.map((hl) => (
                <div
                  key={hl.label}
                  className="rounded-xl border border-[#e4e2dc] bg-[#f8f7f4] p-5"
                >
                  <h3 className="text-sm font-bold text-[#111111] uppercase">
                    {hl.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52525b]">
                    {hl.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Next / Prev Navigation */}
          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#e4e2dc] pt-8 sm:flex-row">
            <Link
              href={`/projects/${prevProject.slug}`}
              className="inline-flex items-center gap-2 font-mono-label text-xs font-bold tracking-wider text-[#111111] uppercase hover:text-[#c81e24]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              PREV: {prevProject.name}
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 font-mono-label text-xs font-bold tracking-wider text-[#111111] uppercase hover:text-[#c81e24]"
            >
              NEXT: {nextProject.name}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
