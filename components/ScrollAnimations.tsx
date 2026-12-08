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
 * POP UP: Spring-driven scale + upward pop (About Story Beats & Hero CTAs).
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
 * SLIDE DOWN: Downward curtain entrance (About & Hero headers).
 */
export function SlideDown({ children, delay = 0, className = "" }: AnimProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: -44 }}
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
 * CIRCLE OUT: Radial iris reveal expanding from center (Hero Orbit).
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
 * SCROLL CIRCLE STAGE: Continuous scroll-scrubbed circle-out (Projects screenshots).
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

/**
 * CURTAIN WIPE: Horizontal left-to-right wipe reveal (Journey section).
 */
export function CurtainWipe({ children, delay = 0, className = "" }: AnimProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? false
          : { clipPath: "inset(0 100% 0 0)", opacity: 0.2 }
      }
      whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.75,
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
 * PERSPECTIVE FOLD: 3D rotateY entrance (Journey Blueprint stage).
 */
export function PerspectiveFold({ children, delay = 0, className = "" }: AnimProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div style={{ perspective: 1000 }} className={className}>
      <motion.div
        initial={
          prefersReduced
            ? false
            : { opacity: 0, rotateY: -12, scale: 0.94 }
        }
        whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{
          duration: 0.65,
          delay,
          ease: MOTION_EASE.builder,
        }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * SKEW RISE: Editorial angled skew-to-level rise (Experience section).
 */
export function SkewRise({ children, delay = 0, className = "" }: AnimProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? false
          : { opacity: 0, y: 38, skewY: 2.5 }
      }
      whileInView={{ opacity: 1, y: 0, skewY: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay,
        ease: MOTION_EASE.precision,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * VERTICAL IRIS: Center-out vertical shutter expand (Contact Epilogue).
 */
export function VerticalIris({ children, delay = 0, className = "" }: AnimProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReduced
          ? false
          : { clipPath: "inset(28% 0% 28% 0% round 24px)", opacity: 0.25 }
      }
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 24px)", opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.75,
        delay,
        ease: MOTION_EASE.ambition,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
