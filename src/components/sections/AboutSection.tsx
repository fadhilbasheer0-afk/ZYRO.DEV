"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Layers, Rocket, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useEnvironment";

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    icon: Layers,
    title: "Multi-Tenant SaaS",
    description:
      "Architecting configurable platforms with tenant isolation, role-based access, and modular CMS tools.",
  },
  {
    icon: Code2,
    title: "Full-Stack Engineering",
    description:
      "End-to-end development with Next.js, TypeScript, Supabase, Firebase, and Prisma.",
  },
  {
    icon: Rocket,
    title: "Cross-Platform Products",
    description:
      "Shipping beyond the browser with Flutter, Dart, and Capacitor Android builds.",
  },
  {
    icon: Sparkles,
    title: "Creative Web Motion",
    description:
      "Crafting editorial layouts, scroll choreography, and interactive 3D visuals with GSAP and Three.js.",
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 88%",
          once: true,
        },
      });

      gsap.to(".about-orbit", {
        rotate: 360,
        duration: 28,
        repeat: -1,
        ease: "none",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-20 sm:py-24"
    >
      {/* Decorative rotating orbital ring */}
      <div
        aria-hidden="true"
        className="about-orbit pointer-events-none absolute -right-40 top-20 h-[420px] w-[420px] rounded-full border border-dashed border-white/[0.08]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-10 h-[360px] w-[360px] rounded-full bg-[#8A5CFF]/10 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Editorial heading column */}
          <div className="min-w-0 lg:col-span-5">
            <p className="about-reveal font-mono text-[11px] uppercase tracking-[0.26em] text-[#4B8DFF]">
              01 / ABOUT
            </p>
            <h2 className="about-reveal mt-4 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-[#F5F5F5]">
              TURNING IDEAS
              <br />
              <span className="text-gradient-electric">INTO REALITY.</span>
            </h2>
            <p className="about-reveal mt-6 font-mono text-xs uppercase tracking-[0.18em] text-[#92929B]">
              {PROFILE.brandName} — Independent Builder
            </p>
          </div>

          {/* Narrative + verified pillars */}
          <div className="lg:col-span-7">
            <p className="about-reveal text-lg leading-relaxed text-[#D8D8E0] sm:text-xl">
              I&apos;m <span className="font-semibold text-white">{PROFILE.fullName}</span>,
              a developer passionate about turning ideas into functional, well-crafted
              digital products. Across my public repositories, I focus on practical
              software — from multi-tenant SaaS platforms and school management systems
              to mobile-first Flutter apps and motion-driven brand websites.
            </p>
            <p className="about-reveal mt-5 text-base leading-relaxed text-[#92929B]">
              My workflow blends clean full-stack architecture with expressive frontend
              craft. Whether setting up Supabase row-level security for tenant isolation,
              packaging a Next.js platform for Android with Capacitor, or choreographing
              GSAP and WebGL experiences, I enjoy building across the full lifecycle of
              a product.
            </p>

            {/* Capability grid */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="about-reveal group rounded-2xl border border-white/[0.08] bg-[#101014]/70 p-6 transition-all duration-300 hover:border-[#4B8DFF]/40 hover:bg-[#14141B]/90"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#4B8DFF] transition-transform duration-300 group-hover:scale-105 group-hover:text-white group-hover:bg-[#4B8DFF]/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#92929B]">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
