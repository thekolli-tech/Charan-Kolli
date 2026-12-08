"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Download } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";
import MagneticButton from "./MagneticButton";
import { VerticalIris } from "./ScrollAnimations";

export default function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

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
      setFeedback(data.message || "Message received! Thank you for reaching out.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while sending message. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className="bg-architectural-grid relative overflow-hidden bg-[#09090b] py-20 text-[#f6f4ef] sm:py-28"
    >
      {/* Atmospheric Closing Horizon Glow (Vermilion + Warm Sandalwood) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9 }}
        aria-hidden="true"
        className="pointer-events-none absolute right-1/2 bottom-0 h-[420px] w-[720px] translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(200,30,36,0.16)_0%,rgba(214,184,141,0.08)_45%,transparent_75%)] blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <p className="font-mono-label text-xs font-bold tracking-[0.22em] text-[#c81e24] uppercase">
            EPILOGUE · THE NEXT CHAPTER
          </p>
          <h2 className="font-display mt-2 text-5xl tracking-tight text-[#f6f4ef] uppercase sm:text-6xl lg:text-7xl">
            LET&apos;S BUILD TOGETHER.
          </h2>
          <p className="font-editorial mx-auto mt-3 max-w-xl text-xl italic text-[#d6b88d]">
            &ldquo;Every meaningful product starts with a conversation.&rdquo;
          </p>
        </motion.div>

        <VerticalIris delay={0.08} className="mt-12">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/15 bg-[#111114]/95 p-6 shadow-2xl backdrop-blur-xl sm:p-10"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-mono-label block text-[11px] font-bold tracking-widest text-zinc-300 uppercase"
                >
                  YOUR NAME
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Charan Teja"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-[#f6f4ef] placeholder:text-zinc-600 transition-colors focus:border-[#c81e24] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="font-mono-label block text-[11px] font-bold tracking-widest text-zinc-300 uppercase"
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
                  className="mt-2 w-full rounded-xl border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-[#f6f4ef] placeholder:text-zinc-600 transition-colors focus:border-[#c81e24] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="font-mono-label block text-[11px] font-bold tracking-widest text-zinc-300 uppercase"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your product idea, SaaS challenge, or collaboration goal."
                className="mt-2 w-full resize-y rounded-xl border border-white/15 bg-[#09090b] px-4 py-3 text-sm text-[#f6f4ef] placeholder:text-zinc-600 transition-colors focus:border-[#c81e24] focus:outline-none"
              />
            </div>

            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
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
                className="mt-4 flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#c81e24] px-6 py-4 font-mono-label text-xs font-bold tracking-widest text-white uppercase shadow-[0_10px_28px_-10px_rgba(200,30,36,0.7)] transition-all hover:bg-[#a6161b] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {status === "submitting" ? "SENDING..." : "SEND MESSAGE"}
                </button>
              </MagneticButton>

              <MagneticButton strength={0.16}>
                <a
                  href={PERSONAL_BRAND.resumeUrl}
                  download
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#d6b88d]/30 bg-white/5 px-6 py-4 font-mono-label text-xs font-bold tracking-widest text-[#f6f4ef] uppercase transition-colors hover:border-[#d6b88d]/60 hover:bg-white/10 sm:w-auto"
                >
                  <Download className="h-4 w-4 text-[#d6b88d]" aria-hidden="true" />
                  RESUME PDF
                </a>
              </MagneticButton>
            </div>
          </form>
        </VerticalIris>
      </div>
    </section>
  );
}
