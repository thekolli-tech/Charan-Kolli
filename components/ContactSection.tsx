"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, Download } from "lucide-react";
import { PERSONAL_BRAND } from "@/data/portfolio";
import { HangingHeroIllustration, GitHubIcon, LinkedInIcon } from "./SpiderIllustrations";

export default function ContactSection() {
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
      className="relative overflow-hidden bg-[#f8f7f4] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-mono-label text-xs font-bold tracking-[0.2em] text-[#c81e24] uppercase">
            GET IN TOUCH
          </p>
          <h2 className="font-display mt-2 text-5xl tracking-tight text-[#111111] uppercase sm:text-6xl">
            CONTACT.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-[#52525b] sm:text-base">
            Have a product idea, SaaS challenge, or growth collaboration in mind?
            Send a message below.
          </p>
        </div>

        <div className="relative mt-12 grid items-center gap-10 lg:grid-cols-12">
          {/* Form Card (centered-left matching video) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-8 lg:col-start-3"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#e4e2dc] bg-white p-6 shadow-sm sm:p-10"
              noValidate
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-label block text-[11px] font-bold tracking-widest text-[#111111] uppercase"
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
                    className="mt-2 w-full rounded-lg border border-[#e4e2dc] bg-[#f8f7f4] px-4 py-3 text-sm text-[#111111] placeholder:text-[#a1a1aa] focus:border-[#c81e24] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-label block text-[11px] font-bold tracking-widest text-[#111111] uppercase"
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
                    className="mt-2 w-full rounded-lg border border-[#e4e2dc] bg-[#f8f7f4] px-4 py-3 text-sm text-[#111111] placeholder:text-[#a1a1aa] focus:border-[#c81e24] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="font-mono-label block text-[11px] font-bold tracking-widest text-[#111111] uppercase"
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
                  placeholder="Let's build something meaningful together."
                  className="mt-2 w-full resize-y rounded-lg border border-[#e4e2dc] bg-[#f8f7f4] px-4 py-3 text-sm text-[#111111] placeholder:text-[#a1a1aa] focus:border-[#c81e24] focus:bg-white focus:outline-none"
                />
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="mt-4 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#c81e24] px-6 py-4 font-mono-label text-xs font-bold tracking-widest text-white uppercase transition-all hover:bg-[#a6161b] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === "submitting" ? "SENDING..." : "SEND MESSAGE"}
              </button>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-5 border-t border-[#e4e2dc] pt-5">
                <a
                  href={PERSONAL_BRAND.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-label text-xs font-semibold text-[#111111] hover:text-[#c81e24]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LINKEDIN
                </a>
                <a
                  href={PERSONAL_BRAND.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono-label text-xs font-semibold text-[#111111] hover:text-[#c81e24]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GITHUB
                </a>
                <a
                  href={PERSONAL_BRAND.resumeUrl}
                  download
                  className="inline-flex items-center gap-1.5 font-mono-label text-xs font-semibold text-[#111111] hover:text-[#c81e24]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  RESUME PDF
                </a>
              </div>
            </form>
          </motion.div>

          {/* Hanging Hero Illustration on Right (matching video 00:19-00:21) */}
          <div className="hidden lg:col-span-2 lg:flex lg:justify-center">
            <HangingHeroIllustration className="h-64 w-44" />
          </div>
        </div>
      </div>
    </section>
  );
}
