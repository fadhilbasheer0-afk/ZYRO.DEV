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
  loading: () => <HeroAmbientOrb xray={false} />,
});

/**
 * Crisp GPU-only orbital chrome emblem used on mobile/iOS & WebGL fallback.
 * Guarantees 60 FPS native scrolling with zero Safari WebGL throttling or crashes.
 */
function HeroAmbientOrb({ xray }: { xray: boolean }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      <div className="relative h-[280px] w-[280px] sm:h-[420px] sm:w-[420px]">
        {/* Gently breathing radial glow */}
        <div
          className="zyro-breathe absolute inset-0 rounded-full"
          style={{
            background: xray
              ? "radial-gradient(circle, rgba(75,141,255,0.24) 0%, transparent 65%)"
              : "radial-gradient(circle, rgba(75,141,255,0.34) 0%, rgba(138,92,255,0.18) 42%, transparent 72%)",
          }}
        />
        {/* Slow rotating outer dashed ring */}
        <div
          className={`zyro-orbit-flat absolute inset-4 rounded-full border border-dashed ${
            xray ? "border-[#4B8DFF]/70" : "border-white/15"
          }`}
        />
        {/* 3D tilted rotating ring A */}
        <div
          className={`zyro-orbit-a absolute inset-12 rounded-full border-[1.5px] ${
            xray ? "border-[#8A5CFF]/75 border-dashed" : "border-[#4B8DFF]/55"
          }`}
        >
          <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#4B8DFF] shadow-[0_0_12px_#4B8DFF]" />
        </div>
        {/* 3D tilted counter-rotating ring B */}
        <div
          className={`zyro-orbit-b absolute inset-16 rounded-full border-[1.5px] ${
            xray ? "border-[#4B8DFF]/70" : "border-[#8A5CFF]/55"
          }`}
        >
          <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#8A5CFF] shadow-[0_0_12px_#8A5CFF]" />
        </div>
        {/* Metallic core */}
        <div
          className={`zyro-breathe absolute inset-[33%] rounded-full border ${
            xray
              ? "border-[#4B8DFF] bg-[#4B8DFF]/15"
              : "border-white/30 bg-gradient-to-br from-white/30 via-[#4B8DFF]/30 to-[#8A5CFF]/30"
          }`}
        />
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

  // Desktop-only rAF-throttled scroll progress (zero mobile React state re-renders!)
  useEffect(() => {
    if (isMobile || reducedMotion) {
      setScrollProgress(0);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const h = window.innerHeight || 1;
      const p = Math.min(1, Math.max(0, window.scrollY / h));
      setScrollProgress(p);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isMobile, reducedMotion]);

  return (
    <section
      id="home"
      className="relative flex min-h-[82svh] w-full flex-col justify-center overflow-hidden bg-[#050505] pt-28 pb-14 sm:min-h-[86svh] sm:pt-32 sm:pb-16"
    >
      {/* Subtle minimal ambient backdrop */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 0.2 } : { opacity: 0 }}
        transition={{ duration: 0.85 }}
        className="bg-grid-subtle pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-[-8%] h-[420px] w-[420px] rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(circle, rgba(75,141,255,0.22) 0%, transparent 68%)",
        }}
      />

      {/* Interactive 3D Canvas on desktop; crisp 60 FPS CSS orbital emblem on mobile/iOS */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 0.94 } : { opacity: 0 }}
        transition={{ duration: 0.9, delay: 0.06 }}
        className="pointer-events-none absolute inset-0 z-10"
      >
        {!isMobile && webglSupported && !reducedMotion ? (
          <WebGLErrorBoundary fallback={<HeroAmbientOrb xray={xray} />}>
            <HeroScene
              isMobile={false}
              scrollProgress={scrollProgress}
              xray={xray}
            />
          </WebGLErrorBoundary>
        ) : (
          <HeroAmbientOrb xray={xray} />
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
                initial={{ y: "105%", opacity: 0 }}
                animate={ready ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0 }}
                transition={{ duration: 0.65, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-xs uppercase tracking-[0.26em] text-[#4B8DFF] sm:text-sm"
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
              transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="h-[1px] w-44 origin-left bg-gradient-to-r from-[#4B8DFF] via-[#8A5CFF] to-transparent"
            />
          </div>

          {/* Display Headline with crisp masked line reveal */}
          <h1
            className="font-display text-[clamp(1.5rem,5.4vw,4.7rem)] font-extrabold leading-[1.02] tracking-[-0.025em] text-[#F5F5F5] antialiased"
            style={
              isMobile
                ? undefined
                : { opacity: Math.max(0.45, 1 - scrollProgress * 0.6) }
            }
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
                      duration: 0.72,
                      delay: 0.18 + idx * 0.08,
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
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#B6B6C2] sm:text-lg"
          >
            {PROFILE.tagline} Building real software products, multi-tenant SaaS
            platforms, mobile applications, and interactive web experiences under{" "}
            <span className="font-mono text-white">{PROFILE.brandName}</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.6, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              href="#projects"
              className="group rounded-full bg-[#F5F5F5] px-7 py-3.5 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#4B8DFF] hover:text-white"
            >
              <span>Explore My Work</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              href="#contact"
              className="rounded-full border border-white/18 bg-[#101014]/85 px-7 py-3.5 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#8A5CFF]/70 hover:bg-[#8A5CFF]/15"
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
        transition={{ duration: 0.65, delay: 0.65 }}
        className="relative z-20 mx-auto mt-10 flex w-full max-w-5xl items-center justify-between px-5 text-xs text-[#92929B] sm:px-8"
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
          <ArrowDown className="h-3.5 w-3.5 text-[#4B8DFF]" />
        </a>
      </motion.div>
    </section>
  );
}
