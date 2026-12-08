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
 * REAL 3D BOOK PAGE TURN:
 * Hinged at the left spine (transformOrigin: "left center") inside a 2000px
 * 3D perspective stage. As you scroll in, the page unfolds flat (65deg -> 0deg);
 * as you scroll past, it turns over to the left (-70deg) with a dynamic paper-crease shadow.
 */
export function BookPageSpread({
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
    offset: ["start 98%", "end 5%"],
  });

  const rotateY = useTransform(
    scrollYProgress,
    [0, 0.22, 0.78, 1],
    [52, 0, 0, -68]
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.84, 1],
    [0.25, 1, 1, 0.2]
  );
  const shadowOpacity = useTransform(
    scrollYProgress,
    [0, 0.22, 0.78, 1],
    [0.4, 0, 0, 0.45]
  );

  return (
    <div
      ref={ref}
      style={{ perspective: 2000 }}
      className={`relative ${className}`}
    >
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                rotateY,
                opacity,
                transformOrigin: "left center",
                transformStyle: "preserve-3d",
              }
        }
        className="relative will-change-transform"
      >
        {children}
        {/* Dynamic paper-curl spine shadow during page turn */}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ opacity: shadowOpacity }}
            className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-r from-black/50 via-transparent to-black/25"
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * POP UP: Spring-driven scale + upward pop.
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
 * SLIDE DOWN: Downward curtain entrance.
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
 * CIRCLE OUT: Radial iris reveal expanding from center.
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
 * SCROLL CIRCLE STAGE: Continuous scroll-scrubbed circle-out.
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
 * CURTAIN WIPE: Horizontal left-to-right wipe reveal.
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
 * PERSPECTIVE FOLD: 3D book-page flip entrance.
 */
export function PerspectiveFold({ children, delay = 0, className = "" }: AnimProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div style={{ perspective: 1400 }} className={className}>
      <motion.div
        initial={
          prefersReduced
            ? false
            : { opacity: 0, rotateY: -45, scale: 0.94 }
        }
        whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{
          duration: 0.7,
          delay,
          ease: MOTION_EASE.builder,
        }}
        style={{ transformOrigin: "left center" }}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * SKEW RISE: Editorial angled skew-to-level rise.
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
 * VERTICAL IRIS: Center-out vertical shutter expand.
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
