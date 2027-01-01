"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useEnvironment";

interface ScrollTextProps {
  children: React.ReactNode;
  className?: string;
  driftX?: number;
  driftY?: number;
  scrubReveal?: boolean;
}

/**
 * Silky-smooth GPU reveal for headlines using Framer Motion whileInView
 * (zero GSAP ScrollTrigger polling overhead on iOS/Android!).
 */
export function ScrollText({
  children,
  className = "",
  driftX = 0,
}: ScrollTextProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, x: driftX > 0 ? -12 : driftX < 0 ? 12 : 0 }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className={`antialiased ${className}`}
    >
      {children}
    </motion.div>
  );
}
