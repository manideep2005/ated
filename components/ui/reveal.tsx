"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
  as?: "div" | "section" | "li" | "article" | "header";
};

const easing = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  className,
  delay = 0,
  y = 14,
  once = true,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  /**
   * Content is never hidden: the block always renders at full opacity and only
   * eases the last few pixels into place. Printouts, screenshots and browsers
   * that never fire the observer show the finished layout.
   */
  const motionProps: HTMLMotionProps<"div"> = reduceMotion
    ? { initial: false }
    : {
        initial: { opacity: 1, y },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once, margin: "-60px" },
        transition: { duration: 0.6, delay, ease: easing },
      };

  return (
    <motion.div className={className} {...motionProps}>
      {children}
    </motion.div>
  );
}
