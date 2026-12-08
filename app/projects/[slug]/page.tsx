import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Info } from "lucide-react";
import StoryProgress from "@/components/StoryProgress";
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
    <div className="flex min-h-screen flex-col bg-[#09090b] text-[#f6f4ef]">
      <StoryProgress />
      <Navbar />
      <main className="flex-1 py-12 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono-label text-xs font-bold tracking-wider text-zinc-400 uppercase transition-colors hover:text-[#dc2626]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            BACK TO THE FOUR VENTURES
          </Link>

          <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white p-1.5 shadow-md">
                <Image
                  src={project.logo}
                  alt={`${project.name} logo`}
                  fill
                  sizes="56px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="font-mono-label text-xs font-bold tracking-[0.2em] text-[#dc2626] uppercase">
                  {project.chapterLabel} · {project.category}
                </p>
                <h1 className="font-display mt-1 text-4xl tracking-tight text-[#f6f4ef] uppercase sm:text-6xl">
                  {project.name}
                </h1>
              </div>
            </div>

            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-md bg-[#dc2626] px-5 py-3 font-mono-label text-xs font-bold tracking-widest text-white uppercase shadow-sm transition-colors hover:bg-[#b91c1c]"
            >
              VISIT {project.displayUrl}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="font-editorial mt-7 text-2xl italic leading-snug text-zinc-200 sm:text-3xl">
            {project.storyNarrative}
          </p>

          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            {project.fullOverview}
          </p>

          {project.brandNote && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#dc2626]/35 bg-[#dc2626]/10 p-4 text-sm text-red-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626]" aria-hidden="true" />
              <p>{project.brandNote}</p>
            </div>
          )}

          {/* Live Website Screenshot */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-white/15 bg-[#111114] shadow-2xl">
            <div className="flex items-center gap-2 border-b border-white/10 bg-[#18181b] px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#dc2626]" />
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

          {/* Platform Context vs Personal Contribution */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#111114] p-6">
              <p className="font-mono-label text-[11px] font-bold tracking-widest text-zinc-400 uppercase">
                PLATFORM &amp; BUSINESS CONTEXT
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {project.platformContext}
              </p>
            </div>

            <div className="rounded-2xl border border-[#dc2626]/40 bg-[#111114] p-6">
              <p className="font-mono-label text-[11px] font-bold tracking-widest text-[#dc2626] uppercase">
                MY VERIFIED CONTRIBUTION
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#f6f4ef]">
                {project.personalContributionNote}
              </p>
            </div>
          </div>

          {/* Involvement & Technologies */}
          <div className="mt-8 grid gap-6 md:grid-cols-12">
            <div className="rounded-2xl border border-white/10 bg-[#111114] p-6 md:col-span-7">
              <h2 className="font-display text-2xl text-[#f6f4ef] uppercase">
                SCOPE OF INVOLVEMENT
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {project.involvement.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-zinc-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111114] p-6 md:col-span-5">
              <h2 className="font-display text-2xl text-[#f6f4ef] uppercase">
                TECHNOLOGIES &amp; TOOLS
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 font-mono-label text-xs font-semibold text-[#f6f4ef]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Execution Highlights */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-8">
            <h2 className="font-display text-2xl text-[#f6f4ef] uppercase">
              EXECUTION HIGHLIGHTS
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {project.highlights.map((hl) => (
                <div
                  key={hl.label}
                  className="rounded-xl border border-white/10 bg-[#09090b] p-5"
                >
                  <h3 className="text-sm font-bold text-[#f6f4ef] uppercase">
                    {hl.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {hl.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Next / Prev Navigation */}
          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
            <Link
              href={`/projects/${prevProject.slug}`}
              className="inline-flex items-center gap-2 font-mono-label text-xs font-bold tracking-wider text-zinc-300 uppercase hover:text-[#dc2626]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              PREV: {prevProject.name}
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 font-mono-label text-xs font-bold tracking-wider text-zinc-300 uppercase hover:text-[#dc2626]"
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
