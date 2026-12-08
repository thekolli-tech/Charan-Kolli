"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function StoryProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-0 right-0 left-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#d4af37] via-[#b91c1c] to-[#f7f2e7]"
    />
  );
}
