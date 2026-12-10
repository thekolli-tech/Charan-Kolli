"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

export default function ContactSection() {
  const prefersReduced = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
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
      setFeedback(
        data.message || "Message received! Thank you for reaching out."
      );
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
      className="relative z-10 bg-zinc-50/35 py-20 transition-colors duration-300 dark:bg-[#111113]/35 sm:py-24"
    >
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-mono-label text-xs font-semibold tracking-wider text-emerald-600 uppercase dark:text-emerald-400">
            Contact
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
            Get in touch
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
            Have a product idea, engineering challenge, or collaboration in
            mind? Send a message below.
          </p>
        </div>

        {/* Animated Conic-Gradient Aura Frame */}
        <motion.div
          initial={
            prefersReduced
              ? false
              : { opacity: 0, scale: 0.92, y: 24, filter: "blur(6px)" }
          }
          whileInView={{ opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-10 overflow-hidden rounded-2xl p-[1.5px]"
        >
          <motion.div
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(16,185,129,0.7)_60deg,rgba(20,184,166,0.6)_120deg,transparent_180deg)]"
          />

          <form
            onSubmit={handleSubmit}
            className="relative rounded-2xl border border-zinc-200/80 bg-white/95 p-6 shadow-xl backdrop-blur-md transition-colors dark:border-white/10 dark:bg-[#09090b]/95 dark:shadow-none sm:p-8"
            noValidate
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  Your Name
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
                  className="mt-2 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-[#111113] dark:text-white dark:placeholder:text-zinc-500"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-[#111113] dark:text-white dark:placeholder:text-zinc-500"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                minLength={10}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about your project or inquiry..."
                className="mt-2 w-full resize-y rounded-lg border border-zinc-300 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-[#111113] dark:text-white dark:placeholder:text-zinc-500"
              />
            </div>

            {status === "success" && (
              <div
                role="status"
                className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{feedback}</span>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="mt-4 flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{feedback}</span>
              </div>
            )}

            <div className="mt-6">
              <motion.button
                type="submit"
                disabled={status === "submitting"}
                whileHover={prefersReduced ? undefined : { scale: 1.01 }}
                whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(16,185,129,0.4)] transition-colors hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === "submitting" ? "Sending..." : "Send Message"}
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
