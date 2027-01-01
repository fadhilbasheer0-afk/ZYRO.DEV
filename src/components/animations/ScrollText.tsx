"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useEnvironment";

gsap.registerPlugin(ScrollTrigger);

interface ScrollTextProps {
  children: React.ReactNode;
  className?: string;
  /** Direction of subtle horizontal scroll drift (e.g. -24 or 24) */
  driftX?: number;
  /** Subtle vertical scroll scrub offset */
  driftY?: number;
  /** Whether to scrub opacity/scale gently with scroll */
  scrubReveal?: boolean;
}

/**
 * Adds smooth GSAP ScrollTrigger kinetic drift & reveal effects to main display headlines.
 */
export function ScrollText({
  children,
  className = "",
  driftX = 0,
  driftY = -22,
  scrubReveal = true,
}: ScrollTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (scrubReveal) {
        gsap.fromTo(
          el,
          { opacity: 0.18, y: 24, letterSpacing: "0.02em" },
          {
            opacity: 1,
            y: 0,
            letterSpacing: "0em",
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 96%",
              end: "top 58%",
              scrub: 0.55,
            },
          }
        );
      }

      if (driftX !== 0 || driftY !== 0) {
        gsap.fromTo(
          el,
          { x: driftX * -0.4, y: 0 },
          {
            x: driftX,
            y: driftY,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 75%",
              end: "bottom top",
              scrub: 0.7,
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
