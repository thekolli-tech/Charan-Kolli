"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  ArrowUpRight,
  FileText,
  Download,
  Rows3,
  Film,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import {
  PERSONAL_BRAND,
  PROJECTS,
  SKILL_CATEGORIES,
  JOURNEY_STEPS,
  EXPERIENCE_ITEMS,
} from "@/data/portfolio";
import { MOTION_EASE } from "@/lib/motion";

const SCENE_DURATION_MS = 6500;

const SCENES = [
  { id: "prologue", code: "01", label: "PROLOGUE" },
  { id: "thesis", code: "02", label: "THESIS" },
  { id: "journey", code: "03", label: "THE ARC" },
  { id: "skills", code: "04", label: "ARSENAL" },
  { id: "genemax", code: "05", label: "GENEMAX" },
  { id: "gsign", code: "06", label: "GSIGN" },
  { id: "paperpuff", code: "07", label: "PAPERPUFF" },
  { id: "propertystudio", code: "08", label: "PROPERTY STUDIO" },
  { id: "experience", code: "09", label: "EXPERIENCE" },
  { id: "contact", code: "10", label: "CONTACT" },
];

interface PresentationStageProps {
  onSwitchToScroll: () => void;
}

export default function PresentationStage({
  onSwitchToScroll,
}: PresentationStageProps) {
  const prefersReduced = useReducedMotion();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);

  // Contact form state inside Scene 10
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [contactStatus, setContactStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  // Auto-advance scenes like a presentation video
  useEffect(() => {
    if (!isPlaying || prefersReduced) return;
    // Pause auto-advance on the Contact scene so user can type comfortably
    if (sceneIdx === SCENES.length - 1) return;

    const timer = setTimeout(() => {
      setSceneIdx((prev) => (prev + 1) % SCENES.length);
    }, SCENE_DURATION_MS);

    return () => clearTimeout(timer);
  }, [sceneIdx, isPlaying, prefersReduced]);

  // Keyboard shortcuts (Left/Right arrows, Space to toggle Play/Pause)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "ArrowRight") {
        setSceneIdx((prev) => (prev + 1) % SCENES.length);
      } else if (e.key === "ArrowLeft") {
        setSceneIdx((prev) => (prev - 1 + SCENES.length) % SCENES.length);
      } else if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setContactStatus("submitting");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setContactStatus("error");
        setFeedback(data.error || "Unable to send message.");
        return;
      }
      setContactStatus("success");
      setFeedback(data.message || "Message received!");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setContactStatus("error");
      setFeedback("Network error while sending message.");
    }
  };

  const currentScene = SCENES[sceneIdx];

  return (
    <div className="bg-architectural-grid relative flex min-h-screen flex-col justify-between overflow-x-clip bg-[#09090b] text-[#f6f4ef]">
      {/* Subtle vermilion + warm sandalwood cinema glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[880px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,30,36,0.16)_0%,rgba(214,184,141,0.07)_45%,transparent_72%)] blur-[100px]"
      />

      {/* Top Cinema HUD */}
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#09090b]/80 px-5 py-3.5 backdrop-blur-md sm:px-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#c81e24] font-display text-lg text-white">
            C
          </span>
          <div>
            <p className="font-display text-lg leading-none tracking-wide text-[#f6f4ef]">
              {PERSONAL_BRAND.name.toUpperCase()}
            </p>
            <p className="font-mono-label mt-0.5 text-[10px] font-semibold tracking-[0.18em] text-[#d6b88d] uppercase">
              {PERSONAL_BRAND.positioning}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono-label text-[10px] font-bold tracking-widest text-zinc-300 sm:inline-flex">
            <Film className="h-3 w-3 text-[#c81e24]" aria-hidden="true" />
            SCENE {currentScene.code} / {SCENES.length}
          </span>

          <button
            type="button"
            onClick={onSwitchToScroll}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono-label text-[10px] font-bold tracking-wider text-[#f6f4ef] uppercase transition-colors hover:border-[#d6b88d]/60 hover:text-[#d6b88d]"
          >
            <Rows3 className="h-3.5 w-3.5" aria-hidden="true" />
            SCROLL VIEW
          </button>

          <a
            href={PERSONAL_BRAND.resumeUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-full bg-[#c81e24] px-3.5 py-1.5 font-mono-label text-[10px] font-bold tracking-wider text-white uppercase transition-colors hover:bg-[#a6161b]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            RESUME
          </a>
        </div>
      </header>

      {/* Main Widescreen Presentation Stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 items-center px-5 py-8 sm:px-8 sm:py-10">
        <AnimatePresence mode="wait">
          {/* SCENE 01: PROLOGUE */}
          {currentScene.id === "prologue" && (
            <motion.section
              key="prologue"
              initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -16, scale: 1.01 }}
              transition={{ duration: 0.5, ease: MOTION_EASE.ambition }}
              className="w-full text-center"
            >
              <p className="font-mono-label text-xs font-bold tracking-[0.26em] text-[#d6b88d] uppercase">
                PRESENTATION REEL · 01
              </p>
              <h1 className="font-display mt-4 text-6xl leading-[0.9] tracking-tight text-[#f6f4ef] uppercase sm:text-8xl lg:text-[7.5rem]">
                {PERSONAL_BRAND.firstName}{" "}
                <span className="text-[#c81e24]">{PERSONAL_BRAND.lastName}.</span>
              </h1>
              <p className="mt-4 font-mono-label text-sm font-bold tracking-[0.22em] text-[#d6b88d] uppercase sm:text-base">
                {PERSONAL_BRAND.positioning}
              </p>
              <p className="font-editorial mx-auto mt-6 max-w-3xl text-2xl italic leading-snug text-zinc-200 sm:text-4xl">
                &ldquo;Turning raw ideas into living digital products through
                engineering, experimentation, and execution.&rdquo;
              </p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <button
                  type="button"
                  onClick={() => setSceneIdx(4)}
                  className="rounded-md bg-[#c81e24] px-6 py-3 font-mono-label text-xs font-bold tracking-widest text-white uppercase transition-colors hover:bg-[#a6161b]"
                >
                  JUMP TO FOUR VENTURES
                </button>
                <button
                  type="button"
                  onClick={() => setSceneIdx(1)}
                  className="rounded-md border border-white/20 bg-white/5 px-6 py-3 font-mono-label text-xs font-bold tracking-widest text-[#f6f4ef] uppercase transition-colors hover:border-[#d6b88d]"
                >
                  NEXT SCENE →
                </button>
              </div>
            </motion.section>
          )}

          {/* SCENE 02: THESIS */}
          {currentScene.id === "thesis" && (
            <motion.section
              key="thesis"
              initial={prefersReduced ? false : { opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, x: -30 }}
              transition={{ duration: 0.45, ease: MOTION_EASE.precision }}
              className="grid w-full items-center gap-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-7">
                <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#c81e24] uppercase">
                  SCENE 02 · THE THESIS
                </p>
                <h2 className="font-display mt-2 text-5xl text-[#f6f4ef] uppercase sm:text-6xl">
                  THINK. BUILD. EXECUTE.
                </h2>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
                  {PERSONAL_BRAND.introParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-white/15 bg-[#111114] p-7 lg:col-span-5">
                <p className="font-mono-label text-[11px] font-bold tracking-[0.2em] text-[#d6b88d] uppercase">
                  CORE STACK &amp; INTERESTS
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {PERSONAL_BRAND.primaryStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[#c81e24]/40 bg-[#c81e24]/10 px-3 py-1.5 font-mono-label text-xs font-semibold text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-2">
                  {PERSONAL_BRAND.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-300"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </motion.section>
          )}

          {/* SCENE 03: THE ARC / JOURNEY */}
          {currentScene.id === "journey" && (
            <motion.section
              key="journey"
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -24 }}
              transition={{ duration: 0.45, ease: MOTION_EASE.builder }}
              className="w-full"
            >
              <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#c81e24] uppercase">
                SCENE 03 · PROFESSIONAL JOURNEY
              </p>
              <h2 className="font-display mt-2 text-4xl text-[#f6f4ef] uppercase sm:text-6xl">
                FROM CODE TO PRODUCT EXECUTION.
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {JOURNEY_STEPS.map((step, i) => (
                  <motion.div
                    key={step.phase}
                    initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="rounded-2xl border border-white/15 bg-[#111114] p-5"
                  >
                    <span className="font-mono-label text-[10px] font-bold tracking-widest text-[#c81e24]">
                      {step.phase}
                    </span>
                    <h3 className="mt-2 text-base font-bold text-[#f6f4ef]">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-mono-label text-[11px] text-[#d6b88d]">
                      {step.focus}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* SCENE 04: SKILLS */}
          {currentScene.id === "skills" && (
            <motion.section
              key="skills"
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? undefined : { opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.45, ease: MOTION_EASE.precision }}
              className="w-full"
            >
              <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#c81e24] uppercase">
                SCENE 04 · THE ARSENAL
              </p>
              <h2 className="font-display mt-2 text-4xl text-[#f6f4ef] uppercase sm:text-6xl">
                SKILLS &amp; CAPABILITIES.
              </h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {SKILL_CATEGORIES.map((cat, i) => (
                  <motion.div
                    key={cat.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="rounded-2xl border border-white/15 bg-[#111114] p-6"
                  >
                    <h3 className="text-lg font-bold text-[#f6f4ef] uppercase">
                      {cat.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">{cat.subtitle}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {cat.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono-label text-xs font-semibold text-[#d6b88d]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          )}

          {/* SCENES 05-08: THE FOUR PROJECTS (Ken Burns Cinema Frames) */}
          {sceneIdx >= 4 && sceneIdx <= 7 && (() => {
            const project = PROJECTS[sceneIdx - 4];
            return (
              <motion.section
                key={project.id}
                initial={prefersReduced ? false : { opacity: 0, x: 36 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, x: -36 }}
                transition={{ duration: 0.5, ease: MOTION_EASE.ambition }}
                className="grid w-full items-center gap-8 lg:grid-cols-12"
              >
                <div className="lg:col-span-7">
                  <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#111114] shadow-2xl">
                    <div className="flex items-center justify-between border-b border-white/10 bg-[#18181b] px-4 py-2">
                      <span className="font-mono-label text-[11px] text-zinc-400">
                        {project.displayUrl}
                      </span>
                      <span className="font-mono-label text-[10px] font-bold text-[#c81e24]">
                        VENTURE {project.number} / 04
                      </span>
                    </div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <motion.div
                        initial={prefersReduced ? false : { scale: 1 }}
                        animate={prefersReduced ? undefined : { scale: 1.07 }}
                        transition={{ duration: 6.5, ease: "linear" }}
                        className="h-full w-full"
                      >
                        <Image
                          src={project.screenshot}
                          alt={`${project.name} website preview`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 55vw"
                          className="object-cover object-top"
                          priority
                        />
                      </motion.div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5">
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
                      <h2 className="font-display text-3xl text-[#f6f4ef] uppercase sm:text-4xl">
                        {project.name}
                      </h2>
                    </div>
                  </div>

                  <p className="font-editorial mt-4 text-xl italic leading-snug text-zinc-200">
                    {project.storyNarrative}
                  </p>

                  {project.brandNote && (
                    <p className="mt-3 rounded-lg border border-[#c81e24]/35 bg-[#c81e24]/10 px-3 py-2 text-xs text-red-200">
                      {project.brandNote}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.involvement.slice(0, 5).map((item) => (
                      <span
                        key={item}
                        className="rounded border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-zinc-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#c81e24] px-4 py-2.5 font-mono-label text-[11px] font-bold tracking-wider text-white uppercase hover:bg-[#a6161b]"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      CASE STUDY
                    </Link>
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-4 py-2.5 font-mono-label text-[11px] font-bold tracking-wider text-[#f6f4ef] uppercase hover:border-[#d6b88d]"
                    >
                      VISIT SITE
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.section>
            );
          })()}

          {/* SCENE 09: EXPERIENCE */}
          {currentScene.id === "experience" && (
            <motion.section
              key="experience"
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: MOTION_EASE.precision }}
              className="w-full"
            >
              <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#c81e24] uppercase">
                SCENE 09 · EXECUTION RECORD
              </p>
              <h2 className="font-display mt-2 text-4xl text-[#f6f4ef] uppercase sm:text-6xl">
                EXPERIENCE.
              </h2>
              <div className="mt-7 grid gap-5 lg:grid-cols-3">
                {EXPERIENCE_ITEMS.map((exp) => (
                  <div
                    key={exp.role + exp.organization}
                    className="rounded-2xl border border-white/15 bg-[#111114] p-6"
                  >
                    <h3 className="text-lg font-bold text-[#f6f4ef]">
                      {exp.role}
                    </h3>
                    <p className="font-mono-label mt-1 text-[11px] font-bold text-[#c81e24] uppercase">
                      {exp.organization}
                    </p>
                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-zinc-400">
                      {exp.highlights.map((h) => (
                        <li key={h}>• {h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.section>
          )}

          {/* SCENE 10: CONTACT */}
          {currentScene.id === "contact" && (
            <motion.section
              key="contact"
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: MOTION_EASE.ambition }}
              className="mx-auto w-full max-w-2xl"
            >
              <div className="text-center">
                <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#c81e24] uppercase">
                  SCENE 10 · EPILOGUE
                </p>
                <h2 className="font-display mt-2 text-4xl text-[#f6f4ef] uppercase sm:text-6xl">
                  LET&apos;S BUILD TOGETHER.
                </h2>
              </div>

              <form
                onSubmit={handleContactSubmit}
                onFocus={() => setIsPlaying(false)}
                className="mt-6 rounded-2xl border border-white/15 bg-[#111114] p-6 shadow-2xl"
                noValidate
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    aria-label="Your Name"
                    className="rounded-lg border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-[#f6f4ef] placeholder:text-zinc-500 focus:border-[#c81e24] focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email"
                    aria-label="Your Email"
                    className="rounded-lg border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-[#f6f4ef] placeholder:text-zinc-500 focus:border-[#c81e24] focus:outline-none"
                  />
                </div>
                <textarea
                  required
                  minLength={10}
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your product idea or collaboration goal..."
                  aria-label="Message"
                  className="mt-4 w-full rounded-lg border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-[#f6f4ef] placeholder:text-zinc-500 focus:border-[#c81e24] focus:outline-none"
                />

                {contactStatus === "success" && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>{feedback}</span>
                  </div>
                )}
                {contactStatus === "error" && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-red-300">
                    <AlertCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{feedback}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={contactStatus === "submitting"}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#c81e24] px-5 py-3 font-mono-label text-xs font-bold tracking-widest text-white uppercase hover:bg-[#a6161b] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {contactStatus === "submitting" ? "SENDING..." : "SEND MESSAGE"}
                </button>
              </form>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Video Scrubber & Playback Controls */}
      <footer className="relative z-20 border-t border-white/10 bg-[#09090b]/90 px-4 py-3 backdrop-blur-xl sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Play / Pause / Prev / Next */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setSceneIdx((prev) => (prev - 1 + SCENES.length) % SCENES.length)
              }
              aria-label="Previous scene"
              className="rounded-lg border border-white/15 bg-white/5 p-2 text-zinc-300 hover:border-[#d6b88d] hover:text-white"
            >
              <SkipBack className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause presentation" : "Play presentation"}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#c81e24] px-3.5 py-2 font-mono-label text-[10px] font-bold tracking-wider text-white uppercase hover:bg-[#a6161b]"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  PAUSE
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  PLAY
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => setSceneIdx((prev) => (prev + 1) % SCENES.length)}
              aria-label="Next scene"
              className="rounded-lg border border-white/15 bg-white/5 p-2 text-zinc-300 hover:border-[#d6b88d] hover:text-white"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>

          {/* Interactive Scene Timeline Scrubber */}
          <div
            role="tablist"
            aria-label="Presentation scenes"
            className="flex flex-1 items-center gap-1.5 overflow-x-auto py-1"
          >
            {SCENES.map((sc, idx) => {
              const isCurrent = idx === sceneIdx;
              const isPast = idx < sceneIdx;
              return (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => setSceneIdx(idx)}
                  title={`${sc.code} ${sc.label}`}
                  className="group relative flex min-w-[42px] flex-1 flex-col gap-1 text-left"
                >
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                    {isPast && <div className="h-full w-full bg-[#d6b88d]" />}
                    {isCurrent && (
                      <motion.div
                        key={`fill-${sceneIdx}-${isPlaying}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: isPlaying ? 1 : 0.45 }}
                        transition={{
                          duration: isPlaying ? SCENE_DURATION_MS / 1000 : 0.3,
                          ease: "linear",
                        }}
                        className="h-full w-full origin-left bg-[#c81e24]"
                      />
                    )}
                  </div>
                  <span
                    className={`truncate font-mono-label text-[9px] font-bold tracking-wider uppercase ${
                      isCurrent
                        ? "text-[#f6f4ef]"
                        : "text-zinc-500 group-hover:text-zinc-300"
                    }`}
                  >
                    {sc.code}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </footer>
    </div>
  );
}
