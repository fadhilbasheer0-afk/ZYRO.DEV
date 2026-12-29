"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TECH_GROUPS } from "@/data/portfolio";

export function StackSection() {
  const [activeGroup, setActiveGroup] = useState(TECH_GROUPS[0].id);

  return (
    <section
      id="stack"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#07070A] py-24 sm:py-32"
    >
      {/* Ambient orbital light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 h-[380px] w-[380px] rounded-full bg-[#4B8DFF]/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-16 h-[360px] w-[360px] rounded-full bg-[#8A5CFF]/12 blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#4B8DFF]">
              03 / TECHNOLOGY STACK
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.3rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#F5F5F5]">
              TOOLS I{" "}
              <span className="text-gradient-electric">BUILD WITH.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#92929B] sm:text-base">
            Verified languages, frameworks, and infrastructure used across my
            public repositories and this 3D portfolio.
          </p>
        </div>

        {/* Interactive group selector */}
        <div className="mt-10 flex flex-wrap gap-2">
          {TECH_GROUPS.map((group) => {
            const isActive = group.id === activeGroup;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroup(group.id)}
                className={`relative rounded-full px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  isActive
                    ? "text-white"
                    : "border border-white/10 bg-white/[0.02] text-[#92929B] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="stack-tab-bg"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#4B8DFF]/50 bg-gradient-to-r from-[#4B8DFF]/25 to-[#8A5CFF]/25"
                  />
                )}
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Interactive tech cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_GROUPS.find((g) => g.id === activeGroup)?.items.map(
            (item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101014]/80 p-6 transition-colors duration-300 hover:border-[#4B8DFF]/50"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#4B8DFF]/0 blur-2xl transition-all duration-500 group-hover:bg-[#4B8DFF]/25"
                />
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#4B8DFF]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#92929B]">
                  {item.context}
                </p>
              </motion.div>
            )
          )}
        </div>

        {/* Ambient marquee strip of verified tools */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0F] py-4">
          <div className="flex w-max animate-[marquee_28s_linear_infinite] items-center gap-8 whitespace-nowrap px-4 font-mono text-xs uppercase tracking-[0.24em] text-[#92929B]">
            {[
              "Next.js",
              "TypeScript",
              "React",
              "Tailwind CSS",
              "Supabase",
              "Firebase",
              "Flutter",
              "Dart",
              "Prisma",
              "Capacitor",
              "GSAP",
              "Lenis",
              "Three.js",
              "Vercel",
              "Next.js",
              "TypeScript",
              "React",
              "Tailwind CSS",
              "Supabase",
              "Firebase",
              "Flutter",
              "Dart",
            ].map((tech, i) => (
              <span key={`${tech}-${i}`} className="inline-flex items-center gap-8">
                <span className="text-white/75">{tech}</span>
                <span className="h-1 w-1 rounded-full bg-[#4B8DFF]" />
              </span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
