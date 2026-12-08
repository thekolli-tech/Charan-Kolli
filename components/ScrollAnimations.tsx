"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { MOTION_EASE } from "@/lib/motion";

interface AnimProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * POP UP: Spring-driven scale + upward pop as element enters view on scroll.
 */
export function PopUp({ children, delay = 0, className = "" }: AnimProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, scale: 0.86, y: 36 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * SLIDE DOWN: Deliberate downward curtain/header entrance on scroll.
 */
export function SlideDown({ children, delay = 0, className = "" }: AnimProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: -40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.55,
        delay,
        ease: MOTION_EASE.ambition,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * CIRCLE OUT: Radial iris reveal expanding from center as you scroll in.
 */
export function CircleOut({ children, delay = 0, className = "" }: AnimProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? false
          : { clipPath: "circle(8% at 50% 50%)", opacity: 0.35 }
      }
      whileInView={{ clipPath: "circle(150% at 50% 50%)", opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.8,
        delay,
        ease: MOTION_EASE.ambition,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * SCROLL CIRCLE STAGE: Scrubbed directly by scroll position so the circle-out
 * expands continuously as the user scrolls.
 */
export function ScrollCircleStage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 35%"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["circle(14% at 50% 50%)", "circle(150% at 50% 50%)"]
  );
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={prefersReduced ? undefined : { clipPath, scale }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
