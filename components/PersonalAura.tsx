"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { SPRING_CONFIG } from "@/lib/motion";

/**
 * PERSONAL AURA SYSTEM
 * Subtle cursor-responsive vermilion & warm sandalwood atmospheric light
 * that follows pointer movement on desktop and falls back cleanly on touch
 * or reduced-motion devices.
 */
export default function PersonalAura() {
  const prefersReduced = useReducedMotion();
  const [isTouch, setIsTouch] = useState(true);

  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const smoothX = useSpring(mouseX, SPRING_CONFIG.aura);
  const smoothY = useSpring(mouseY, SPRING_CONFIG.aura);

  useEffect(() => {
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    setIsTouch(!hasFinePointer);
    if (!hasFinePointer || prefersReduced) return;

    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [mouseX, mouseY, prefersReduced]);

  if (prefersReduced || isTouch) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      >
        <div className="absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#c81e24]/[0.07] blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 h-80 w-80 rounded-full bg-[#d6b88d]/[0.05] blur-[120px]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* Primary vermilion & warm sandalwood cursor aura */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(200,30,36,0.13)_0%,rgba(214,184,141,0.06)_38%,transparent_70%)]"
      />
    </div>
  );
}
