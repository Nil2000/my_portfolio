/**
 * Motion tokens for the motion package. They mirror the --duration-*, --ease-*
 * and stagger values in app/transitions.css, so change both together.
 */
export const EASE_SMOOTH_OUT = [0.22, 1, 0.36, 1] as const;

export const DURATION = {
  /** hover, press, tooltip, closing */
  quick: 0.15,
  /** accordion open, content swaps */
  fast: 0.25,
  /** content entering the page */
  reveal: 0.5,
} as const;

/** Delay between neighbouring chunks of one entrance. */
export const STAGGER = 0.1;
