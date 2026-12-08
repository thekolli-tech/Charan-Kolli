"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/lib/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: MOTION_EASE.precision }}
    >
      {children}
    </motion.div>
  );
}
