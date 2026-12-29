"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TECH_GROUPS } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useEnvironment";

function FloatingTechTile({
  name,
  context,
  index,
}: {
  name: string;
  context: string;
  index: number;
}) {
  const reducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setTilt({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotateX: 12 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, y: -14, scale: 0.96 }}
      transition={{
        duration: 0.42,
        delay: index * 0.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        transform: `perspective(900px) rotateX(${(-tilt.y * 12).toFixed(
          2
        )}deg) rotateY(${(tilt.x * 12).toFixed(2)}deg)`,
        transition: "transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-[#13131A]/90 via-[#0E0E14]/90 to-[#09090D]/95 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-colors duration-300 hover:border-[#4B8DFF]/55"
    >
      {/* Dynamic specular reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(240px circle at ${(tilt.x + 0.5) * 100}% ${
            (tilt.y + 0.5) * 100
          }%, rgba(75,141,255,0.22), transparent 60%)`,
        }}
      />

      {/* Subtle floating metallic emblem */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-gradient-to-br from-white/10 to-white/[0.02] font-mono text-xs font-semibold text-[#4B8DFF] shadow-inner transition-transform duration-300 group-hover:scale-110 group-hover:text-white">
          {name
            .replace(/[^A-Za-z0-9]/g, "")
            .slice(0, 2)
            .toUpperCase()}
        </span>
        <span className="font-mono text-[10px] tracking-[0.2em] text-white/30">
          0{index + 1}
        </span>
      </div>

      <h3 className="relative z-10 mt-5 font-display text-xl font-bold text-white">
        {name}
      </h3>
      <p className="relative z-10 mt-1.5 text-xs leading-relaxed text-[#92929B]">
        {context}
      </p>

      {/* Bottom accent beam */}
      <div
        aria-hidden="true"
        className="mt-5 h-[1px] w-10 bg-gradient-to-r from-[#4B8DFF] to-[#8A5CFF] opacity-50 transition-all duration-300 group-hover:w-full group-hover:opacity-100"
      />
    </motion.div>
  );
}

export function StackSection() {
  const [activeGroup, setActiveGroup] = useState(TECH_GROUPS[0].id);
  const current =
    TECH_GROUPS.find((g) => g.id === activeGroup) ?? TECH_GROUPS[0];

  return (
    <section
      id="stack"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#07070A] py-24 sm:py-32"
    >
      {/* Ambient lighting & subtle geometric backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 h-[400px] w-[400px] rounded-full bg-[#4B8DFF]/10 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-16 h-[380px] w-[380px] rounded-full bg-[#8A5CFF]/12 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-20 hidden h-64 w-64 rounded-full border border-white/[0.05] lg:block"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#4B8DFF]">
              03 / TECHNOLOGY STACK
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#F5F5F5]">
              TOOLS I{" "}
              <span className="text-gradient-electric">BUILD WITH.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#92929B] sm:text-base">
            Verified languages, frameworks, and cloud infrastructure across my
            public repositories and this 3D portfolio.
          </p>
        </div>

        {/* Interactive 5-category selector */}
        <div className="mt-10 flex flex-wrap gap-2">
          {TECH_GROUPS.map((group) => {
            const isActive = group.id === activeGroup;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveGroup(group.id)}
                className={`relative rounded-full px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer sm:px-5 sm:text-[11px] ${
                  isActive
                    ? "text-white"
                    : "border border-white/10 bg-white/[0.02] text-[#92929B] hover:border-white/25 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="stack-tab-bg"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#4B8DFF]/55 bg-gradient-to-r from-[#4B8DFF]/25 to-[#8A5CFF]/25 shadow-[0_0_24px_rgba(75,141,255,0.22)]"
                  />
                )}
                {group.label}
              </button>
            );
          })}
        </div>

        {/* Category subtitle */}
        <p className="mt-6 font-mono text-xs text-[#92929B]">
          {current.subtitle}
        </p>

        {/* Interactive 3D tilt floating cards */}
        <div className="mt-6 min-h-[260px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {current.items.map((item, idx) => (
                <FloatingTechTile
                  key={item.name}
                  name={item.name}
                  context={item.context}
                  index={idx}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Ambient marquee strip */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B0F] py-4">
          <div className="flex w-max animate-[marquee_30s_linear_infinite] items-center gap-8 whitespace-nowrap px-4 font-mono text-xs uppercase tracking-[0.24em] text-[#92929B]">
            {[
              "Next.js",
              "TypeScript",
              "React",
              "Tailwind CSS",
              "Supabase",
              "PostgreSQL",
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
