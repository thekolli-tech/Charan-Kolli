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
    <div className="flex min-h-screen flex-col bg-[#fafafa] text-zinc-900 transition-colors duration-300 dark:bg-[#09090b] dark:text-[#fafafa]">
      <StoryProgress />
      <Navbar />
      <main className="flex-1 py-12 sm:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </Link>

          <div className="mt-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-zinc-200 bg-white p-1.5 dark:border-white/10">
                <Image
                  src={project.logo}
                  alt={`${project.name} logo`}
                  fill
                  sizes="56px"
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="font-mono-label text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {project.category}
                </p>
                <h1 className="mt-1 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-5xl">
                  {project.name}
                </h1>
              </div>
            </div>

            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-500"
            >
              Visit {project.displayUrl}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-6 text-base leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-lg">
            {project.fullOverview}
          </p>

          {project.brandNote && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-800 dark:border-amber-500/25 dark:text-amber-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <p>{project.brandNote}</p>
            </div>
          )}

          {/* Live Website Screenshot */}
          <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs dark:border-white/10 dark:bg-[#111113] dark:shadow-none">
            <div className="flex items-center gap-2 border-b border-zinc-200 bg-zinc-100 px-4 py-2.5 dark:border-white/10 dark:bg-zinc-900">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-400 dark:bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-400 dark:bg-zinc-600" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-400 dark:bg-zinc-600" />
              <span className="ml-2 font-mono-label text-[11px] text-zinc-500 dark:text-zinc-400">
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
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-[#111113] dark:shadow-none">
              <p className="font-mono-label text-xs font-semibold text-zinc-500 uppercase dark:text-zinc-400">
                Platform &amp; Business Context
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                {project.platformContext}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-500/30 bg-white p-6 shadow-xs dark:bg-[#111113] dark:shadow-none">
              <p className="font-mono-label text-xs font-semibold text-emerald-600 uppercase dark:text-emerald-400">
                My Verified Contribution
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-200">
                {project.personalContributionNote}
              </p>
            </div>
          </div>

          {/* Involvement & Technologies */}
          <div className="mt-8 grid gap-6 md:grid-cols-12">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-[#111113] dark:shadow-none md:col-span-7">
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                Scope of Involvement
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {project.involvement.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-[#111113] dark:shadow-none md:col-span-5">
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                Technologies &amp; Tools
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-200 bg-zinc-100 px-3 py-1.5 font-mono-label text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Execution Highlights */}
          <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-[#111113] dark:shadow-none sm:p-8">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
              Execution Highlights
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {project.highlights.map((hl) => (
                <div
                  key={hl.label}
                  className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-white/10 dark:bg-[#09090b]"
                >
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                    {hl.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {hl.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Next / Prev Navigation */}
          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-zinc-200 pt-8 dark:border-white/10 sm:flex-row">
            <Link
              href={`/projects/${prevProject.slug}`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Previous: {prevProject.name}
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              Next: {nextProject.name}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
