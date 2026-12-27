"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { DURATION, EASE_SMOOTH_OUT, STAGGER } from "@/lib/motion";

/**
 * The site's one entrance: fade, rise and unblur, once, on entering the
 * viewport. `step` is the chunk's place in its group's stagger.
 */
export default function Reveal({
  step = 0,
  className,
  children,
}: {
  step?: number;
  className?: string;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      data-reveal
      // Same for every visitor, because the server can't know the preference.
      // Reduced motion clears offset and blur instantly and only fades.
      initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        // A leftover filter would trap tooltips in this stacking context.
        transitionEnd: { filter: "none" },
      }}
      viewport={{ once: true, margin: "0px 0px -48px 0px" }}
      transition={{
        duration: DURATION.reveal,
        ease: EASE_SMOOTH_OUT,
        delay: reduceMotion ? 0 : step * STAGGER,
        ...(reduceMotion && { y: { duration: 0 }, filter: { duration: 0 } }),
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
