"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ScrollText } from "@/components/animations/ScrollText";
import {
  useIsMobile,
  useReducedMotion,
  useWebGLSupport,
} from "@/hooks/useEnvironment";
import { WebGLErrorBoundary } from "@/components/scenes/WebGLErrorBoundary";
import { useXRay } from "@/components/layout/XRayProvider";

const ContactScene = dynamic(() => import("@/components/scenes/ContactScene"), {
  ssr: false,
});

export function ContactSection() {
  const footerRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [inView, setInView] = useState(false);
  const isMobile = useIsMobile();
  const webglSupported = useWebGLSupport();
  const reducedMotion = useReducedMotion();
  const { xray } = useXRay();

  // Only mount the secondary lightweight 3D scene when the user scrolls near the footer
  useEffect(() => {
    if (!footerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { rootMargin: "200px 0px" }
    );
    observer.observe(footerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#050505] pt-16 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:pt-20"
    >
      {/* Subtle minimal ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[580px] -translate-x-1/2 rounded-full bg-[#4B8DFF]/10 blur-[150px]"
      />

      {/* Lazy-loaded 3D metallic sculpture behind headline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-6 z-0 mx-auto h-[380px] max-w-3xl opacity-45 sm:h-[420px]"
      >
        {inView && webglSupported && !reducedMotion && !isMobile ? (
          <WebGLErrorBoundary
            fallback={
              <div className="flex h-full w-full items-center justify-center">
                <div className="h-56 w-56 rounded-full border border-white/[0.08]" />
              </div>
            }
          >
            <ContactScene xray={xray} />
          </WebGLErrorBoundary>
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <div className="h-56 w-56 rounded-full border border-white/[0.08]" />
          </div>
        )}
      </div>

      {/* Subtle vignette for text legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#050505]/35 via-[#050505]/25 to-[#050505]"
      />

      <div className="relative z-20 mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#4B8DFF]">
            07 / CONTACT
          </p>

          <ScrollText driftX={0} driftY={-18} scrubReveal>
            <h2 className="mt-5 font-display text-[clamp(2.15rem,5.8vw,4.9rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#F5F5F5]">
              LET&apos;S CREATE
              <br />
              SOMETHING
              <br />
              <span className="text-gradient-electric">EXTRAORDINARY.</span>
            </h2>
          </ScrollText>

          <p className="mt-6 font-mono text-xs uppercase tracking-[0.22em] text-white/80">
            HAVE AN IDEA? LET&apos;S BUILD IT.
          </p>

          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#92929B] sm:text-base">
            Reach out directly via email or explore my code on GitHub. Always
            open to building thoughtful web platforms, SaaS tools, and creative
            experiences.
          </p>

          {/* Primary CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              href={`mailto:${PROFILE.email}`}
              className="group rounded-full bg-[#F5F5F5] px-7 py-3.5 text-sm font-semibold text-[#050505] transition-all hover:bg-[#4B8DFF] hover:text-white hover:shadow-[0_0_36px_rgba(75,141,255,0.45)]"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101014]/80 px-5 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-colors hover:border-[#8A5CFF]/70 hover:bg-[#8A5CFF]/15 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#4B8DFF]" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {/* Animated confirmation pill */}
          <div className="mt-4 h-7">
            <AnimatePresence>
              {copied && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#4B8DFF]/40 bg-[#4B8DFF]/15 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#B8D4FF]"
                >
                  <Check className="h-3 w-3" />
                  Email copied to clipboard
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Verified links */}
          <div className="mt-8 grid w-full max-w-xl gap-3 sm:grid-cols-2">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/[0.09] bg-[#101014]/75 px-5 py-4 text-left backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#4B8DFF]/45 hover:bg-[#14141D]"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#92929B]">
                    {social.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {social.handle}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#92929B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4B8DFF]" />
              </a>
            ))}
          </div>
        </div>

        {/* Intentional closing footer bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-[#92929B] sm:flex-row">
          <p className="font-mono uppercase tracking-[0.18em]">
            © {new Date().getFullYear()} {PROFILE.fullName} ·{" "}
            <span className="text-white">{PROFILE.brandName}</span>
          </p>
          <a
            href="#home"
            className="font-mono uppercase tracking-[0.18em] text-[#92929B] transition-colors hover:text-white"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
