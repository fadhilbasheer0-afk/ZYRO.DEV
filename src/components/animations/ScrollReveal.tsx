"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useEnvironment";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  parallax?: number;
}

/**
 * Clean GSAP ScrollTrigger reveal + optional continuous scroll parallax.
 * Uses gsap.fromTo with safe cleanup so content never stalls invisible.
 */
export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  y = 26,
  parallax = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.01, y: isMobile ? 16 : y },
        {
          opacity: 1,
          y: 0,
          duration: isMobile ? 0.45 : 0.65,
          delay,
          ease: "power2.out",
          clearProps: !isMobile && parallax ? undefined : "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 94%",
            once: true,
          },
        }
      );

      if (!isMobile && parallax !== 0) {
        gsap.to(el, {
          y: parallax,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, [delay, y, parallax, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
