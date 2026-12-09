"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { SPRING_CONFIG } from "@/lib/motion";

/**
 * NEELAMEGHA & PITAMBARA COSMIC AURA
 * Deep celestial sapphire-cyan & Pitambara gold atmospheric aura following the
 * pointer across desktop, with a serene static Vaikuntha halo on touch devices.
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
        <div className="absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#38bdf8]/[0.08] blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 h-80 w-80 rounded-full bg-[#e5b94c]/[0.08] blur-[120px]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        className="h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(229,185,76,0.14)_0%,rgba(56,189,248,0.09)_36%,transparent_72%)]"
      />
    </div>
  );
}
