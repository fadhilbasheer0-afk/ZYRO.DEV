"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useEnvironment";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  parallax?: number;
}

/**
 * Zero-jank GPU reveal using Framer Motion whileInView.
 * Runs cleanly at 60 FPS on iOS Safari, Android Chrome, and desktop.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 22,
}: ScrollRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
