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
 * GPU-composited GSAP ScrollTrigger headline animation (transform + opacity only).
 * Avoids layout-thrashing properties like letterSpacing for 60 FPS on mobile & desktop.
 */
export function ScrollText({
  children,
  className = "",
  driftX = 0,
  driftY = -14,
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
        // Lightweight one-shot reveal on mobile for buttery native scrolling
        gsap.fromTo(
          el,
          { opacity: 0.01, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 94%",
              once: true,
            },
          }
        );
        return;
      }

      if (scrubReveal) {
        gsap.fromTo(
          el,
          { opacity: 0.2, y: 20 },
          {
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 95%",
              end: "top 62%",
              scrub: 0.45,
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
              scrub: 0.6,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [driftX, driftY, scrubReveal, reducedMotion]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
