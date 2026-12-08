"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Download, Sparkles } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";
import { VerticalIris } from "./ScrollAnimations";

function FountainPenIllustration({ active }: { active: boolean }) {
  return (
    <svg
      viewBox="0 0 120 220"
      fill="none"
      aria-hidden="true"
      className="h-44 w-28 drop-shadow-[0_14px_24px_rgba(212,175,55,0.28)] sm:h-52 sm:w-32"
    >
      {/* Pedestal / Inkwell Halo */}
      <ellipse
        cx="60"
        cy="196"
        rx="34"
        ry="9"
        fill={active ? "#D4AF37" : "#27272A"}
        fillOpacity={active ? "0.28" : "0.5"}
      />
      {/* Pen Body */}
      <path
        d="M46 24 C46 16 74 16 74 24 L70 128 L50 128 Z"
        fill="#161311"
        stroke="#D4AF37"
        strokeWidth="2.4"
      />
      {/* Gold Cap Band */}
      <rect x="48" y="42" width="24" height="8" rx="2" fill="#D4AF37" />
      <rect x="49" y="120" width="22" height="10" rx="2" fill="#D4AF37" />
      {/* Gold Clip */}
      <path d="M60 22 L60 72" stroke="#D4AF37" strokeWidth="3" strokeLinecap="round" />
      {/* Nib */}
      <path
        d="M52 130 L68 130 L60 176 Z"
        fill="url(#nibGold)"
        stroke="#161311"
        strokeWidth="1.5"
      />
      <line x1="60" y1="146" x2="60" y2="174" stroke="#161311" strokeWidth="1.5" />
      <circle cx="60" cy="145" r="2.2" fill="#161311" />
      {/* Glowing Ink Drop when active */}
      {active && (
        <circle cx="60" cy="184" r="4.5" fill="#D4AF37" />
      )}
      <defs>
        <linearGradient id="nibGold" x1="52" y1="130" x2="68" y2="176" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F7E39C" />
          <stop offset="1" stopColor="#B8860B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function ContactSection() {
  const prefersReduced = useReducedMotion();
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [penActive, setPenActive] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handlePenClick = () => {
    const next = !penActive;
    setPenActive(next);
    if (next) {
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 120);
    }
  };

  const handleInscribeTemplate = () => {
    setPenActive(true);
    if (!message.trim()) {
      setMessage(
        "Hello Charan, I just read your portfolio book and would love to collaborate on a product."
      );
    }
    nameInputRef.current?.focus();
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to send message. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Your note has been sealed and received!");
      setName("");
      setEmail("");
      setMessage("");
      setPenActive(false);
    } catch {
      setStatus("error");
      setFeedback("Network error while sending message. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="bg-sacred-grid relative overflow-hidden bg-[#09080b] py-20 text-[#f7f2e7] sm:py-28"
    >
      {/* Divine Horizon Aureole */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        aria-hidden="true"
        className="pointer-events-none absolute right-1/2 bottom-0 h-[440px] w-[760px] translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.16)_0%,rgba(185,28,28,0.12)_45%,transparent_75%)] blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#d4af37] uppercase">
            EPILOGUE · THE AUTHOR&apos;S DESK
          </p>
          <h2 className="font-display mt-2 text-5xl tracking-tight text-[#f7f2e7] uppercase sm:text-6xl lg:text-7xl">
            SIGN THE BOOK.
          </h2>
          <p className="font-editorial mx-auto mt-3 max-w-xl text-xl italic text-[#e6c97a]">
            &ldquo;Pick up the pen beside the page to leave your mark and start a
            new chapter together.&rdquo;
          </p>
        </motion.div>

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
          {/* Interactive Fountain Pen Pedestal */}
          <div className="flex flex-col items-center justify-center lg:col-span-4">
            <motion.button
              type="button"
              onClick={handlePenClick}
              aria-pressed={penActive}
              aria-label={penActive ? "Put down fountain pen" : "Pick up fountain pen to fill the form"}
              animate={
                prefersReduced
                  ? undefined
                  : penActive
                  ? { y: -12, rotate: -18, scale: 1.06 }
                  : { y: 0, rotate: 0, scale: 1 }
              }
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="group relative flex flex-col items-center rounded-3xl border border-[#d4af37]/30 bg-[#121015]/90 p-7 shadow-[0_24px_60px_-20px_rgba(212,175,55,0.28)] transition-colors hover:border-[#d4af37]"
            >
              <FountainPenIllustration active={penActive} />
              <span
                className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono-label text-[10px] font-bold tracking-widest uppercase transition-all ${
                  penActive
                    ? "bg-[#d4af37] text-[#09080b]"
                    : "border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#09080b]"
                }`}
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {penActive ? "PEN INKED · WRITING" : "CLICK PEN TO WRITE"}
              </span>
            </motion.button>

            <button
              type="button"
              onClick={handleInscribeTemplate}
              className="mt-3 font-mono-label text-[11px] font-semibold tracking-wider text-zinc-400 underline decoration-[#d4af37]/50 underline-offset-4 transition-colors hover:text-[#d4af37]"
            >
              Or ink a quick starter note →
            </button>
          </div>

          {/* Parchment Signing Form */}
          <VerticalIris delay={0.08} className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              className={`rounded-3xl border p-6 shadow-2xl transition-all duration-300 sm:p-10 ${
                penActive
                  ? "border-[#d4af37] bg-[#f7f2e7] text-[#161311] shadow-[0_0_50px_-10px_rgba(212,175,55,0.35)]"
                  : "border-[#d4af37]/30 bg-[#f7f2e7]/95 text-[#161311]"
              }`}
              noValidate
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#d4af37]/35 pb-4">
                <span className="font-mono-label text-[10px] font-bold tracking-[0.2em] text-[#b91c1c] uppercase">
                  {penActive ? "✦ DIVINE INK ACTIVE — INSCRIBE BELOW" : "GUEST FOLIO · MESSAGE"}
                </span>
                <span className="font-mono-label text-[10px] text-[#78716c]">
                  DIRECT TO AUTHOR
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-label block text-[11px] font-bold tracking-widest text-[#161311] uppercase"
                  >
                    YOUR NAME
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Charan Teja"
                    className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#161311] placeholder:text-zinc-400 transition-colors focus:outline-none ${
                      penActive
                        ? "border-[#d4af37] ring-1 ring-[#d4af37]/40"
                        : "border-[#d4af37]/40 focus:border-[#b91c1c]"
                    }`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-label block text-[11px] font-bold tracking-widest text-[#161311] uppercase"
                  >
                    YOUR EMAIL
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#161311] placeholder:text-zinc-400 transition-colors focus:outline-none ${
                      penActive
                        ? "border-[#d4af37] ring-1 ring-[#d4af37]/40"
                        : "border-[#d4af37]/40 focus:border-[#b91c1c]"
                    }`}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="font-mono-label block text-[11px] font-bold tracking-widest text-[#161311] uppercase"
                >
                  INSCRIPTION / MESSAGE
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your product idea, SaaS challenge, or collaboration goal..."
                  className={`mt-2 w-full resize-y rounded-xl border bg-white px-4 py-3 text-sm text-[#161311] placeholder:text-zinc-400 transition-colors focus:outline-none ${
                    penActive
                      ? "border-[#d4af37] ring-1 ring-[#d4af37]/40"
                      : "border-[#d4af37]/40 focus:border-[#b91c1c]"
                  }`}
                />
              </div>

              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </motion.div>
              )}

              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="alert"
                  className="mt-4 flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </motion.div>
              )}

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <MagneticButton className="flex-1" strength={0.12}>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#b91c1c] px-6 py-4 font-mono-label text-xs font-bold tracking-widest text-white uppercase shadow-[0_10px_28px_-10px_rgba(185,28,28,0.6)] transition-all hover:bg-[#991b1b] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {status === "submitting" ? "SEALING..." : "SEAL & SEND"}
                  </button>
                </MagneticButton>

                <MagneticButton strength={0.16}>
                  <a
                    href={PERSONAL_BRAND.resumeUrl}
                    download
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#161311]/25 bg-white px-6 py-4 font-mono-label text-xs font-bold tracking-widest text-[#161311] uppercase transition-colors hover:border-[#161311] sm:w-auto"
                  >
                    <Download className="h-4 w-4 text-[#b91c1c]" aria-hidden="true" />
                    RESUME PDF
                  </a>
                </MagneticButton>
              </div>
            </form>
          </VerticalIris>
        </div>
      </div>
    </section>
  );
}
