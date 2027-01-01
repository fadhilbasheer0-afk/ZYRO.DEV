"use client";

import type { ProjectItem } from "@/types/portfolio";

export function ProjectIllustration({ project }: { project: ProjectItem }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0F]"
      style={{ contain: "layout paint" }}
    >
      {/* Base ambient glow */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full opacity-35 blur-3xl transition-transform duration-700 group-hover:scale-125"
        style={{ background: project.accentColor }}
      />
      <div
        className="pointer-events-none absolute -bottom-14 -left-10 h-52 w-52 rounded-full opacity-25 blur-3xl transition-transform duration-700 group-hover:scale-125"
        style={{ background: project.secondaryAccent }}
      />

      {/* Subtle grid */}
      <div className="bg-grid-subtle pointer-events-none absolute inset-0 opacity-40" />

      {/* Bespoke illustration per project */}
      <div className="relative flex h-full w-full items-center justify-center p-6 sm:p-8">
        {project.visualVariant === "edusaas" && (
          <div className="w-full max-w-md rounded-xl border border-white/12 bg-[#0F0F16]/90 p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-white/8 pb-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#4B8DFF]/70" />
              </div>
              <span className="font-mono text-[10px] tracking-widest text-[#92929B]">
                BUILDER / MULTI-TENANT
              </span>
            </div>
            <div className="grid grid-cols-12 gap-2.5">
              <div className="col-span-4 space-y-2 rounded-lg border border-white/8 bg-white/[0.02] p-2">
                {["Hero Block", "Faculty", "Gallery", "Events", "SEO"].map(
                  (item, i) => (
                    <div
                      key={item}
                      className={`rounded px-2 py-1.5 font-mono text-[9px] ${
                        i === 0
                          ? "border border-[#4B8DFF]/40 bg-[#4B8DFF]/15 text-white"
                          : "bg-white/[0.03] text-[#92929B]"
                      }`}
                    >
                      {item}
                    </div>
                  )
                )}
              </div>
              <div className="col-span-8 space-y-2.5">
                <div className="rounded-lg border border-white/10 bg-gradient-to-br from-[#4B8DFF]/20 via-[#12121A] to-[#8A5CFF]/15 p-4">
                  <div className="h-2 w-16 rounded-full bg-[#4B8DFF]/70" />
                  <div className="mt-2.5 h-3 w-4/5 rounded bg-white/80" />
                  <div className="mt-1.5 h-2 w-3/5 rounded bg-white/30" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((k) => (
                    <div
                      key={k}
                      className="h-12 rounded-lg border border-white/8 bg-white/[0.03]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {project.visualVariant === "brain" && (
          <div className="w-full max-w-md rounded-xl border border-white/12 bg-[#0F0F16]/90 p-4 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#8A5CFF]/25 font-display text-xs font-bold text-white">
                  B
                </div>
                <span className="font-mono text-[10px] tracking-widest text-white/80">
                  BRAIN PORTAL
                </span>
              </div>
              <span className="rounded-full border border-[#8A5CFF]/40 bg-[#8A5CFF]/15 px-2.5 py-0.5 font-mono text-[9px] text-[#C8B6FF]">
                WEB + ANDROID
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-white/8 bg-white/[0.03] p-3">
                <p className="font-mono text-[9px] text-[#92929B]">TEACHER</p>
                <div className="mt-2 space-y-1.5">
                  <div className="h-2 w-full rounded bg-white/25" />
                  <div className="h-2 w-3/4 rounded bg-[#4B8DFF]/45" />
                  <div className="h-2 w-1/2 rounded bg-white/15" />
                </div>
              </div>
              <div className="rounded-lg border border-white/8 bg-white/[0.03] p-3">
                <p className="font-mono text-[9px] text-[#92929B]">STUDENT</p>
                <div className="mt-2 space-y-1.5">
                  <div className="h-2 w-5/6 rounded bg-white/25" />
                  <div className="h-2 w-2/3 rounded bg-[#8A5CFF]/55" />
                  <div className="h-2 w-4/5 rounded bg-white/15" />
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.02] px-3 py-2 font-mono text-[9px] text-[#92929B]">
              <span>SUPABASE / PRISMA</span>
              <span className="text-[#4B8DFF]">CAPACITOR</span>
            </div>
          </div>
        )}

        {project.visualVariant === "school" && (
          <div className="w-full max-w-md space-y-2.5">
            {["tenant-a.edu", "tenant-b.edu", "/platform-admin"].map(
              (label, idx) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-xl border border-white/12 bg-[#0F0F16]/90 px-4 py-3.5 shadow-xl transition-transform duration-500 group-hover:translate-x-1"
                  style={{
                    marginLeft: idx * 14,
                    marginRight: (2 - idx) * 14,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        background:
                          idx === 2 ? "#8A5CFF" : idx === 1 ? "#6EE7FF" : "#4B8DFF",
                      }}
                    />
                    <span className="font-mono text-xs text-white/90">
                      {label}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-[#92929B]">
                    {idx === 2 ? "CONTROL" : "RLS ISOLATED"}
                  </span>
                </div>
              )
            )}
          </div>
        )}

        {project.visualVariant === "attendance" && (
          <div className="relative flex items-center gap-4">
            <div className="w-40 rounded-[24px] border border-white/18 bg-[#0E0E15]/95 p-3 shadow-2xl">
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-white/20" />
              <div className="space-y-2">
                {[0, 1, 2, 3].map((row) => (
                  <div
                    key={row}
                    className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-2"
                  >
                    <div className="h-1.5 w-14 rounded-full bg-white/30" />
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${
                        row === 2 ? "bg-[#8A5CFF]" : "bg-[#4B8DFF]"
                      }`}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-lg bg-[#4B8DFF]/20 py-1.5 text-center font-mono text-[9px] text-[#9CC2FF]">
                EXPORT PDF
              </div>
            </div>
            <div className="hidden space-y-2 sm:block">
              {["FLUTTER", "FIREBASE AUTH", "FIRESTORE"].map((tag) => (
                <div
                  key={tag}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-[9px] tracking-widest text-white/80"
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        )}

        {project.visualVariant === "bossitiviti" && (
          <div className="flex flex-col items-center text-center">
            <div className="relative flex h-32 w-24 items-center justify-center rounded-t-[28px] rounded-b-lg border border-[#C5A880]/45 bg-gradient-to-b from-[#C5A880]/20 via-[#101014] to-[#050505] shadow-[0_0_50px_rgba(197,168,128,0.2)]">
              <div className="absolute -top-5 h-5 w-10 rounded-t-sm border border-[#C5A880]/55 bg-[#1B1814]" />
              <span className="font-display text-[11px] font-bold tracking-[0.28em] text-[#E6D1B3]">
                BSV
              </span>
            </div>
            <p className="mt-5 font-display text-xl font-bold tracking-[0.28em] text-white/90">
              BOSSITIVITI
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.28em] text-[#C5A880]">
              GSAP · LENIS · EDITORIAL
            </p>
          </div>
        )}

        {project.visualVariant === "mes" && (
          <div className="w-full max-w-md rounded-xl border border-white/12 bg-[#0F0F16]/90 p-5 shadow-2xl">
            <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-[#4B8DFF]">
              INSTITUTIONAL WEB
            </p>
            <p className="mt-2 font-display text-2xl font-extrabold leading-tight text-white">
              MES HSS
              <br />
              MANNARKKAD
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="h-1 flex-1 rounded-full bg-[#4B8DFF]/60" />
              <span className="h-1 w-10 rounded-full bg-[#8A5CFF]/60" />
              <span className="h-1 w-6 rounded-full bg-white/25" />
            </div>
            <p className="mt-3 font-mono text-[9px] tracking-widest text-[#92929B]">
              NEXT.JS · GSAP · FRAMER MOTION
            </p>
          </div>
        )}
      </div>

      {/* Explicit illustration disclaimer badge */}
      {project.isIllustration && (
        <span className="pointer-events-none absolute right-3.5 top-3.5 rounded-full border border-white/12 bg-[#050505]/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#92929B] backdrop-blur-md">
          Concept Visual
        </span>
      )}
    </div>
  );
}
