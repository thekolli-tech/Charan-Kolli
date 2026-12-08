import type { Transition } from "framer-motion";

/**
 * Motion personalities expressing Charan Teja Kolli's traits:
 * - AMBITION: expansive forward/upward spatial curve
 * - PRECISION: deliberate, restrained architectural easing
 * - BUILDER: structured, crisp mechanical settle
 */
export const MOTION_EASE = {
  ambition: [0.16, 1, 0.3, 1] as const,
  precision: [0.25, 1, 0.5, 1] as const,
  builder: [0.22, 1, 0.36, 1] as const,
};

export const SPRING_CONFIG = {
  magnetic: { stiffness: 260, damping: 20, mass: 0.5 },
  aura: { stiffness: 120, damping: 26, mass: 0.8 },
  tilt: { stiffness: 220, damping: 24 },
};

export const TRANSITIONS: Record<string, Transition> = {
  ambition: { duration: 0.65, ease: MOTION_EASE.ambition },
  precision: { duration: 0.45, ease: MOTION_EASE.precision },
  builder: { duration: 0.5, ease: MOTION_EASE.builder },
};
