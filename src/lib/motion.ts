import type { Transition, Variants } from "framer-motion";

/**
 * Flockr motion tokens.
 * Design system: restrained, fast opacity/color fades (<=150ms micro,
 * ~200ms for larger transitions). No bounce/spring. Ease-out only.
 */
export const DURATION = {
  fast: 0.15,
  base: 0.2,
  slow: 0.3,
} as const;

export const EASE_OUT: [number, number, number, number] = [0, 0, 0.2, 1];

export const transitionBase: Transition = {
  duration: DURATION.base,
  ease: EASE_OUT,
};

export const transitionFast: Transition = {
  duration: DURATION.fast,
  ease: EASE_OUT,
};

/** Simple opacity fade. */
export const fade: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: transitionBase },
  exit: { opacity: 0, transition: transitionFast },
};

/** Fade + small upward lift (compositor-only: opacity + transform). */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: transitionBase },
  exit: { opacity: 0, y: 8, transition: transitionFast },
};

/** Staggered container for lists/steps. */
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.02 },
  },
};
