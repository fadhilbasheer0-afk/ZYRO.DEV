"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import {
  useIsMobile,
  useReducedMotion,
  useWebGLSupport,
} from "@/hooks/useEnvironment";
import { WebGLErrorBoundary } from "@/components/scenes/WebGLErrorBoundary";
import { useXRay } from "@/components/layout/XRayProvider";

const HeroScene = dynamic(() => import("@/components/scenes/HeroScene"), {
  ssr: false,
  loading: () => <HeroWebGLFallback />,
});

function HeroWebGLFallback() {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
      aria-hidden="true"
    >
      <div className="relative h-[320px] w-[320px] sm:h-[440px] sm:w-[440px]">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#4B8DFF]/25 via-[#8A5CFF]/20 to-transparent blur-3xl" />
        <div className="absolute inset-10 rounded-full border border-white/10" />
        <div className="absolute inset-20 rounded-full border border-[#4B8DFF]/25" />
        <div className="absolute inset-[110px] rounded-full bg-gradient-to-br from-white/10 via-[#4B8DFF]/20 to-[#8A5CFF]/20 backdrop-blur-xl" />
      </div>
    </div>
  );
}

const HEADLINE_LINES = ["CREATING", "DIGITAL", "EXPERIENCES."];

export function HeroSection({ ready }: { ready: boolean }) {
  const isMobile = useIsMobile();
  const webglSupported = useWebGLSupport();
  const reducedMotion = useReducedMotion();
  const { xray } = useXRay();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, window.scrollY / h));
      setScrollProgress(p);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[82vh] w-full flex-col justify-center overflow-hidden bg-[#050505] pt-28 pb-14 sm:min-h-[86vh] sm:pt-32 sm:pb-16"
    >
      {/* Subtle minimal ambient backdrop */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 0.22 } : { opacity: 0 }}
        transition={{ duration: 1.0 }}
        className="bg-grid-subtle pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-[-8%] h-[480px] w-[480px] rounded-full bg-[#4B8DFF]/10 blur-[160px]"
      />

      {/* Interactive 3D Canvas with smooth fade-in */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={ready ? { opacity: 0.92, scale: 1 } : { opacity: 0, scale: 0.96 }}
        transition={{ duration: 1.0, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-10"
      >
        {webglSupported && !reducedMotion ? (
          <WebGLErrorBoundary fallback={<HeroWebGLFallback />}>
            <HeroScene
              isMobile={isMobile}
              scrollProgress={scrollProgress}
              xray={xray}
            />
          </WebGLErrorBoundary>
        ) : (
          <HeroWebGLFallback />
        )}
      </motion.div>

      {/* Clean vignette for legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#050505]/85 via-[#050505]/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#050505] to-transparent"
      />

      {/* Foreground Content */}
      <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-col justify-center px-5 sm:px-8">
        <div className="w-full max-w-5xl">
          {/* Name & brand entrance reveal */}
          <div className="mb-5 flex flex-col gap-2">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "110%", opacity: 0 }}
                animate={ready ? { y: "0%", opacity: 1 } : { y: "110%", opacity: 0 }}
                transition={{ duration: 0.72, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs uppercase tracking-[0.28em] text-[#4B8DFF] sm:text-sm"
              >
                {PROFILE.fullName.toUpperCase()}
                <span className="mx-2.5 text-white/25">/</span>
                <span className="text-white/85">{PROFILE.brandName}</span>
              </motion.p>
            </div>
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={ready ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="h-[1px] w-44 origin-left bg-gradient-to-r from-[#4B8DFF] via-[#8A5CFF] to-transparent"
            />
          </div>

          {/* Display Headline with crisp masked line reveal + subtle scroll split */}
          <h1
            className="font-display text-[clamp(1.5rem,5.4vw,4.7rem)] font-extrabold leading-[1.02] tracking-[-0.025em] text-[#F5F5F5] antialiased"
            style={{
              opacity: isMobile ? 1 : Math.max(0.42, 1 - scrollProgress * 0.65),
            }}
          >
            {HEADLINE_LINES.map((line, idx) => {
              const dir = idx === 1 ? -1 : 1;
              return (
                <span
                  key={line}
                  className="block pb-1"
                  style={{
                    overflow: "clip",
                    transform:
                      reducedMotion || isMobile
                        ? undefined
                        : `translate3d(${scrollProgress * dir * 24}px, ${
                            scrollProgress * -12
                          }px, 0)`,
                  }}
                >
                  <motion.span
                    initial={{ y: "105%" }}
                    animate={ready ? { y: "0%" } : { y: "105%" }}
                    transition={{
                      duration: 0.8,
                      delay: 0.22 + idx * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={idx === 2 ? "block text-gradient-electric" : "block"}
                  >
                    {line}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.7, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#B6B6C2] sm:text-lg"
          >
            {PROFILE.tagline} Building real software products, multi-tenant SaaS
            platforms, mobile applications, and interactive web experiences under{" "}
            <span className="font-mono text-white">{PROFILE.brandName}</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.7, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#projects"
              className="group rounded-full bg-[#F5F5F5] px-7 py-3.5 text-sm font-semibold text-[#050505] transition-all hover:bg-[#4B8DFF] hover:text-white hover:shadow-[0_0_32px_rgba(75,141,255,0.4)]"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              className="rounded-full border border-white/18 bg-[#101014]/65 px-7 py-3.5 text-sm font-medium text-[#F5F5F5] backdrop-blur-md transition-all hover:border-[#8A5CFF]/70 hover:bg-[#8A5CFF]/15"
            >
              <span>Let&apos;s Connect</span>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Minimal bottom metadata row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="relative z-20 mx-auto mt-12 flex w-full max-w-5xl items-center justify-between px-5 text-xs text-[#92929B] sm:px-8"
      >
        <div className="flex items-center gap-2 font-mono uppercase tracking-[0.16em]">
          <MapPin className="h-3.5 w-3.5 text-[#4B8DFF]" />
          <span>{PROFILE.location}</span>
        </div>

        <a
          href="#about"
          className="group inline-flex items-center gap-2 font-mono uppercase tracking-[0.18em] text-[#92929B] transition-colors hover:text-white"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#4B8DFF]" />
        </a>
      </motion.div>
    </section>
  );
}
