"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useEnvironment";

gsap.registerPlugin(ScrollTrigger);

interface ScrollTextProps {
  children: React.ReactNode;
  className?: string;
  /** Direction of subtle horizontal scroll drift (e.g. -16 or 16) */
  driftX?: number;
  /** Subtle vertical scroll scrub offset */
  driftY?: number;
  /** Whether to scrub opacity/position gently with scroll */
  scrubReveal?: boolean;
}

/**
 * Crisp, GPU-composited GSAP ScrollTrigger headline animation (transform + opacity only).
 * Rich quality on both desktop & mobile without layout reflows or blurry text.
 */
export function ScrollText({
  children,
  className = "",
  driftX = 0,
  driftY = -16,
  scrubReveal = true,
}: ScrollTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    const ctx = gsap.context(() => {
      if (isMobile) {
        // Silky, expressive cubic-bezier entrance on mobile (never stiff or faded)
        gsap.fromTo(
          el,
          { opacity: 0.01, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          }
        );
        return;
      }

      if (scrubReveal) {
        gsap.fromTo(
          el,
          { opacity: 0.25, y: 24 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top 58%",
              scrub: 0.4,
            },
          }
        );
      }

      if (driftX !== 0 || driftY !== 0) {
        gsap.fromTo(
          el,
          { x: driftX * -0.35 },
          {
            x: driftX,
            y: driftY,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 78%",
              end: "bottom top",
              scrub: 0.55,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [driftX, driftY, scrubReveal, reducedMotion]);

  return (
    <div ref={ref} className={`antialiased ${className}`}>
      {children}
    </div>
  );
}
