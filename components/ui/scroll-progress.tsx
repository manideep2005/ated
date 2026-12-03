"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** Hairline progress indicator pinned above the sticky header. */
export function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={reduceMotion ? { scaleX: scrollYProgress } : { scaleX }}
      className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-royal via-cyan to-royal"
    />
  );
}
