"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JOURNEY_MILESTONES } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useEnvironment";

gsap.registerPlugin(ScrollTrigger);

export function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);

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
            start: "top 68%",
            end: "bottom 75%",
            scrub: 0.55,
          },
        }
      );
    }, sectionRef);

    const cards = sectionRef.current.querySelectorAll("[data-stage-index]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-stage-index"));
            if (!Number.isNaN(idx)) setActiveStage(idx);
          }
        });
      },
      { rootMargin: "-35% 0px -40% 0px", threshold: 0.15 }
    );
    cards.forEach((c) => observer.observe(c));

    return () => {
      ctx.revert();
      observer.disconnect();
    };
  }, [reducedMotion]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-1/3 h-[420px] w-[420px] rounded-full bg-[#4B8DFF]/8 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#4B8DFF]">
            04 / DEVELOPMENT JOURNEY
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#F5F5F5]">
            MY DEVELOPMENT
            <br />
            <span className="text-gradient-electric">JOURNEY.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#92929B] sm:text-base">
            A factual progression across my public repositories — from static
            web foundations to multi-tenant SaaS and interactive 3D engineering.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-16 pl-8 sm:pl-14">
          {/* Static rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10 sm:left-[11px]"
          />
          {/* Animated gradient rail */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute bottom-0 left-[7px] top-0 w-[2px] origin-top bg-gradient-to-b from-[#4B8DFF] via-[#8A5CFF] to-[#4B8DFF] shadow-[0_0_16px_rgba(75,141,255,0.5)] sm:left-[11px]"
          />

          <div className="space-y-10">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const isActive = idx === activeStage;
              return (
                <motion.article
                  key={milestone.id}
                  data-stage-index={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`relative overflow-hidden rounded-3xl border p-6 transition-all duration-500 sm:p-9 ${
                    isActive
                      ? "border-[#4B8DFF]/45 bg-[#12121A]/90 shadow-[0_20px_70px_rgba(75,141,255,0.1)]"
                      : "border-white/[0.08] bg-[#101014]/55 hover:border-white/20"
                  }`}
                >
                  {/* Glowing node dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[33px] top-9 flex h-4 w-4 items-center justify-center rounded-full border bg-[#050505] transition-all duration-300 sm:-left-[53px] ${
                      isActive
                        ? "scale-125 border-[#4B8DFF] shadow-[0_0_20px_rgba(75,141,255,0.85)]"
                        : "border-white/25"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isActive ? "bg-[#4B8DFF]" : "bg-white/30"
                      }`}
                    />
                  </span>

                  {/* Subtle large watermark number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 top-4 font-display text-6xl font-extrabold leading-none text-white/[0.04] sm:text-7xl"
                  >
                    0{idx + 1}
                  </span>

                  <p
                    className={`font-mono text-[11px] uppercase tracking-[0.24em] transition-colors ${
                      isActive ? "text-[#4B8DFF]" : "text-[#92929B]"
                    }`}
                  >
                    {milestone.period}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold text-white sm:text-3xl">
                    {milestone.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#92929B] sm:text-base">
                    {milestone.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {milestone.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] tracking-wider text-white/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
