/**
 * MAISON ÉLAN — Approved Motion Tokens (MOTION_SPEC.md)
 * Single source of truth for Framer Motion & GSAP timings and easing curves.
 */

export const MOTION_EASE = {
  editorial: [0.22, 1, 0.36, 1] as const,
  mask: [0.77, 0, 0.175, 1] as const,
  ui: [0.25, 0.1, 0.25, 1] as const,
  linear: [0, 0, 1, 1] as const,
} as const;

export const MOTION_DURATION_MS = {
  instant: 150,
  ui: 320,
  editorial: 750,
  cinematic: 1100,
} as const;

export const MOTION_DURATION_S = {
  instant: 0.15,
  ui: 0.32,
  editorial: 0.75,
  cinematic: 1.1,
} as const;

export const MOTION_STAGGER_S = {
  tight: 0.05,
  grid: 0.08,
} as const;

export const drawerVariants = {
  hidden: { x: "100%" },
  visible: {
    x: "0%",
    transition: {
      duration: MOTION_DURATION_S.ui,
      ease: MOTION_EASE.editorial,
    },
  },
  exit: {
    x: "100%",
    transition: {
      duration: 0.26,
      ease: MOTION_EASE.ui,
    },
  },
};

export const backdropVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.28, ease: MOTION_EASE.ui },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.22, ease: MOTION_EASE.ui },
  },
};
