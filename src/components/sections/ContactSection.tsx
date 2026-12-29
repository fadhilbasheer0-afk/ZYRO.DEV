"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] pt-24 pb-12 sm:pt-32"
    >
      {/* Atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#4B8DFF]/18 via-[#8A5CFF]/12 to-transparent blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-16 h-[340px] w-[340px] -translate-x-1/2 rounded-full border border-white/[0.08]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#4B8DFF]">
            07 / CONTACT
          </p>

          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-display text-[clamp(2.5rem,6.5vw,5.4rem)] font-extrabold leading-[0.96] tracking-[-0.035em] text-[#F5F5F5]"
          >
            LET&apos;S CREATE
            <br />
            SOMETHING
            <br />
            <span className="text-gradient-electric">EXTRAORDINARY.</span>
          </motion.h2>

          <p className="mt-6 max-w-lg text-sm leading-relaxed text-[#92929B] sm:text-base">
            Have an idea for a web platform, SaaS product, or interactive
            experience? Reach out via email or connect on GitHub.
          </p>

          {/* Primary CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <MagneticButton
              href={`mailto:${PROFILE.email}`}
              className="rounded-full bg-[#F5F5F5] px-7 py-3.5 text-sm font-semibold text-[#050505] transition-all hover:bg-[#4B8DFF] hover:text-white hover:shadow-[0_0_32px_rgba(75,141,255,0.45)]"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#101014]/75 px-5 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#4B8DFF]/60 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#4B8DFF]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>

          {PROFILE.isEmailPlaceholder && (
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#92929B]">
              Editable placeholder — update email & social links in src/data/portfolio.ts
            </p>
          )}

          {/* Social links */}
          <div className="mt-12 grid w-full max-w-3xl gap-3 sm:grid-cols-3">
            {PROFILE.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/[0.09] bg-[#101014]/70 px-5 py-4 text-left transition-all hover:border-[#4B8DFF]/45 hover:bg-[#14141B]"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#92929B]">
                    {social.label}
                    {social.placeholder ? " · Placeholder" : ""}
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

        {/* Bottom footer bar */}
        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/[0.08] pt-8 text-xs text-[#92929B] sm:flex-row">
          <p className="font-mono uppercase tracking-[0.16em]">
            © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.brandName}
          </p>
          <a
            href="#home"
            className="font-mono uppercase tracking-[0.16em] text-[#92929B] transition-colors hover:text-white"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
