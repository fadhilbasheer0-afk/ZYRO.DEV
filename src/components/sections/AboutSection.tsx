"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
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
      gsap.to(".about-orbit", {
        rotate: 360,
        duration: 34,
        repeat: -1,
        ease: "none",
      });

      gsap.to(".about-parallax", {
        y: -44,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-24 sm:py-32"
    >
      {/* Decorative rotating orbital geometry */}
      <div
        aria-hidden="true"
        className="about-orbit about-parallax pointer-events-none absolute -right-44 top-16 h-[460px] w-[460px] rounded-full border border-dashed border-white/[0.09]"
      />
      <div
        aria-hidden="true"
        className="about-parallax pointer-events-none absolute -left-32 bottom-10 h-[380px] w-[380px] rounded-full bg-[#8A5CFF]/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Oversized editorial statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#4B8DFF]">
            01 / ABOUT
          </p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4.9vw,4.35rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#F5F5F5]">
            I BUILD PRODUCTS,
            <br />
            <span className="text-gradient-electric">NOT JUST PAGES.</span>
          </h2>
        </motion.div>

        {/* Role tags */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {PROFILE.roles.map((role) => (
            <span
              key={role}
              className="rounded-full border border-white/10 bg-[#101014]/80 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80"
            >
              {role}
            </span>
          ))}
        </motion.div>

        {/* Narrative + Pillars */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 lg:col-span-5"
          >
            <p className="text-lg leading-relaxed text-[#E2E2EC] sm:text-xl">
              I&apos;m{" "}
              <span className="font-semibold text-white">{PROFILE.fullName}</span>,
              building under the identity{" "}
              <span className="font-mono text-[#4B8DFF]">{PROFILE.brandName}</span>.
              I focus on transforming ideas into working, thoughtfully engineered
              digital products.
            </p>
            <p className="text-base leading-relaxed text-[#92929B]">
              Across my public repositories, I build multi-tenant SaaS platforms,
              school management systems, mobile-first Flutter apps, and
              motion-driven brand experiences.
            </p>
            <p className="text-base leading-relaxed text-[#92929B]">
              Whether configuring Supabase row-level security for tenant
              isolation, packaging a Next.js platform for Android with Capacitor,
              or crafting GSAP and WebGL interactions, I enjoy solving practical
              problems across the full product stack.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101014]/75 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#4B8DFF]/45 hover:bg-[#14141D]/95"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#4B8DFF]/0 blur-2xl transition-all duration-500 group-hover:bg-[#4B8DFF]/20"
                  />
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#4B8DFF] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#4B8DFF]/20 group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-white/30">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#92929B]">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
