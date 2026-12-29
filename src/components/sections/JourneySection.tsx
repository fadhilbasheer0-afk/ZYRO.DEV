"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_MILESTONES } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useEnvironment";

gsap.registerPlugin(ScrollTrigger);

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !lineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );

      gsap.from(".journey-item", {
        x: -24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#4B8DFF]">
            04 / PROGRESSION
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.3rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#F5F5F5]">
            MY DEVELOPMENT
            <br />
            <span className="text-gradient-electric">JOURNEY.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#92929B] sm:text-base">
            A verified progression based on the evolution of my public GitHub
            repositories — from static web fundamentals to multi-tenant SaaS
            and interactive 3D engineering.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-16 pl-8 sm:pl-12">
          {/* Static rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10 sm:left-[11px]"
          />
          {/* Animated gradient rail */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-0 w-[2px] origin-top bg-gradient-to-b from-[#4B8DFF] via-[#8A5CFF] to-[#4B8DFF] sm:left-[11px]"
          />

          <div className="space-y-12">
            {JOURNEY_MILESTONES.map((milestone) => (
              <div
                key={milestone.id}
                className="journey-item relative rounded-2xl border border-white/[0.08] bg-[#101014]/60 p-6 transition-colors duration-300 hover:border-[#4B8DFF]/40 sm:p-8"
              >
                {/* Node dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-8 flex h-4 w-4 items-center justify-center rounded-full border border-[#4B8DFF] bg-[#050505] shadow-[0_0_16px_rgba(75,141,255,0.65)] sm:-left-[45px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4B8DFF]" />
                </span>

                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#4B8DFF]">
                  {milestone.period}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {milestone.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#92929B] sm:text-base">
                  {milestone.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {milestone.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-wider text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
