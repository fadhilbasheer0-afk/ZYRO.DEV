"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Send, Sparkles, Terminal } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { GravitySandbox } from "./GravitySandbox";

type ProjectGoal = "SaaS Platform" | "Web App" | "Mobile App" | "Brand Site";
type Priority = "Clean UI" | "Full-Stack" | "3D & Motion";

const GOALS: { id: ProjectGoal; desc: string; stack: string[] }[] = [
  {
    id: "SaaS Platform",
    desc: "Multi-tenant dashboards, auth & CMS",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
  },
  {
    id: "Web App",
    desc: "Fast, scalable full-stack web product",
    stack: ["React", "TypeScript", "Prisma", "Vercel"],
  },
  {
    id: "Mobile App",
    desc: "Cross-platform mobile-first experience",
    stack: ["Flutter", "Dart", "Firebase Auth", "Cloud Firestore"],
  },
  {
    id: "Brand Site",
    desc: "Editorial site with refined motion",
    stack: ["Next.js", "GSAP", "Lenis", "Framer Motion"],
  },
];

const PRIORITIES: { id: Priority; extra: string }[] = [
  { id: "Clean UI", extra: "Radix UI & design tokens" },
  { id: "Full-Stack", extra: "API Routes, RLS & Zod validation" },
  { id: "3D & Motion", extra: "Three.js / R3F & scroll choreography" },
];

const TERMINAL_COMMANDS: Record<string, string[]> = {
  help: [
    "Available commands:",
    "  about     — Who is Fadhil Basheer?",
    "  projects  — List featured GitHub projects",
    "  stack     — Verified languages & frameworks",
    "  contact   — Email & GitHub profile",
    "  clear     — Clear terminal output",
  ],
  about: [
    "Fadhil Basheer (ZYRO.DEV) — Kerala, India",
    "Creative Developer · Full-Stack Engineer · SaaS Builder",
    "I build real software products, SaaS platforms, mobile apps, and modern websites.",
  ],
  projects: [
    "01  EduSaas                  → Multi-Tenant School Website Builder SaaS",
    "02  BRAIN (brain-app)        → Tuition Management System (Web + Android)",
    "03  School Website Platform  → Configurable Multi-Tenant CMS",
    "04  Attendance Manager       → Flutter & Firebase Mobile App",
    "05  BOSSITIVITI              → Luxury Fragrance Web Experience",
    "06  MES HSS Mannarkkad       → Modern Institutional Website",
  ],
  stack: [
    "Frontend : Next.js, React, TypeScript, Tailwind CSS",
    "Backend  : API Routes, Server Actions, Prisma, Zod",
    "Data     : Supabase (Postgres/RLS/Storage), Firebase, Vercel",
    "Mobile   : Flutter, Dart, Capacitor",
    "Creative : Three.js / R3F, GSAP, Framer Motion, Lenis",
  ],
  contact: [
    `Email  : ${PROFILE.email}`,
    `GitHub : ${PROFILE.githubUrl}`,
    `Live   : ${PROFILE.liveSiteUrl}`,
  ],
};

export function InteractiveSection() {
  const [mode, setMode] = useState<"builder" | "terminal" | "gravity">("builder");
  const [goal, setGoal] = useState<ProjectGoal>("SaaS Platform");
  const [priority, setPriority] = useState<Priority>("Full-Stack");

  const [input, setInput] = useState("");
  const [history, setHistory] = useState<{ cmd: string; output: string[] }[]>([
    {
      cmd: "help",
      output: TERMINAL_COMMANDS.help,
    },
  ]);

  const activeGoal = GOALS.find((g) => g.id === goal) ?? GOALS[0];
  const activePriority =
    PRIORITIES.find((p) => p.id === priority) ?? PRIORITIES[0];

  const mailHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Project Inquiry: ${goal} (${priority})`
  )}&body=${encodeURIComponent(
    `Hi Fadhil,\n\nI'm exploring a ${goal} with a focus on ${priority}.\nSuggested stack: ${activeGoal.stack.join(
      ", "
    )} + ${activePriority.extra}.\n\nLet's discuss!`
  )}`;

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    const output = TERMINAL_COMMANDS[cmd] ?? [
      `Command not found: "${cmd}". Type "help" to see available commands.`,
    ];
    setHistory((prev) => [...prev, { cmd, output }]);
    setInput("");
  };

  return (
    <section
      id="playground"
      className="relative border-t border-white/[0.08] bg-[#050505] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <ScrollReveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#4B8DFF]">
              06 / INTERACTIVE
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,4vw,3rem)] font-bold leading-tight tracking-[-0.025em] text-[#F5F5F5]">
              Explore &amp; Build Together.
            </h2>
          </div>

          <div className="inline-flex w-fit rounded-full border border-white/10 bg-[#0C0C10] p-1">
            <button
              type="button"
              onClick={() => setMode("builder")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                mode === "builder"
                  ? "bg-white text-[#050505]"
                  : "text-[#92929B] hover:text-white"
              }`}
            >
              <Send className="h-3 w-3" />
              Project Builder
            </button>
            <button
              type="button"
              onClick={() => setMode("terminal")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                mode === "terminal"
                  ? "bg-white text-[#050505]"
                  : "text-[#92929B] hover:text-white"
              }`}
            >
              <Terminal className="h-3 w-3" />
              Terminal
            </button>
            <button
              type="button"
              onClick={() => setMode("gravity")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                mode === "gravity"
                  ? "bg-white text-[#050505]"
                  : "text-[#92929B] hover:text-white"
              }`}
            >
              <Sparkles className="h-3 w-3" />
              Gravity Lab
            </button>
          </div>
        </ScrollReveal>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            {mode === "gravity" ? (
              <motion.div
                key="gravity"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <GravitySandbox />
              </motion.div>
            ) : mode === "builder" ? (
              <motion.div
                key="builder"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid gap-6 rounded-2xl border border-white/[0.08] bg-[#0B0B0F] p-5 sm:p-7 lg:grid-cols-12"
              >
                <div className="space-y-6 lg:col-span-7">
                  <div>
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#92929B]">
                      1. What are you building?
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {GOALS.map((item) => {
                        const selected = goal === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setGoal(item.id)}
                            className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
                              selected
                                ? "border-[#4B8DFF]/60 bg-[#4B8DFF]/10 text-white"
                                : "border-white/[0.08] bg-transparent text-[#B6B6C2] hover:border-white/20 hover:text-white"
                            }`}
                          >
                            <p className="text-sm font-semibold">{item.id}</p>
                            <p className="mt-0.5 text-xs text-[#92929B]">
                              {item.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#92929B]">
                      2. Primary focus
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {PRIORITIES.map((item) => {
                        const selected = priority === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setPriority(item.id)}
                            className={`rounded-full border px-4 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                              selected
                                ? "border-[#4B8DFF]/60 bg-[#4B8DFF]/15 text-white"
                                : "border-white/10 text-[#92929B] hover:border-white/25 hover:text-white"
                            }`}
                          >
                            {item.id}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#07070A] p-5 lg:col-span-5">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#4B8DFF]">
                      Recommended Stack
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      {goal} · {priority}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {activeGoal.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-white/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <p className="mt-4 text-xs leading-relaxed text-[#92929B]">
                      Focus layer:{" "}
                      <span className="text-white/85">
                        {activePriority.extra}
                      </span>
                    </p>
                  </div>

                  <a
                    href={mailHref}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F5F5F5] px-5 py-2.5 text-xs font-semibold text-[#050505] transition-colors hover:bg-[#4B8DFF] hover:text-white"
                  >
                    <span>Send this idea via email</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="terminal"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#09090D]"
              >
                <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#4B8DFF]/60" />
                  </div>
                  <span className="font-mono text-[10px] text-[#92929B]">
                    zyro-cli — interactive
                  </span>
                </div>

                <div className="max-h-60 space-y-3 overflow-y-auto p-4 font-mono text-xs sm:p-5">
                  {history.length === 0 && (
                    <p className="text-[#92929B]">
                      Terminal cleared. Type &quot;help&quot; to begin.
                    </p>
                  )}
                  {history.map((entry, i) => (
                    <div key={`${entry.cmd}-${i}`} className="space-y-1">
                      <p className="text-white">
                        <span className="text-[#4B8DFF]">zyro@dev ~ %</span>{" "}
                        {entry.cmd}
                      </p>
                      {entry.output.map((line, j) => (
                        <p key={j} className="whitespace-pre-wrap text-[#A0A0AC]">
                          {line}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runCommand(input);
                  }}
                  className="flex items-center gap-2 border-t border-white/[0.08] px-4 py-3 sm:px-5"
                >
                  <span className="font-mono text-xs text-[#4B8DFF]">$</span>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type a command (about, projects, stack, contact, clear)..."
                    aria-label="Interactive terminal command input"
                    className="w-full bg-transparent font-mono text-xs text-white placeholder-[#686873] focus:outline-none"
                  />
                </form>

                <div className="flex flex-wrap gap-1.5 border-t border-white/[0.06] bg-[#060609] px-4 py-2.5 sm:px-5">
                  {["about", "projects", "stack", "contact", "clear"].map(
                    (cmd) => (
                      <button
                        key={cmd}
                        type="button"
                        onClick={() => runCommand(cmd)}
                        className="rounded-md border border-white/10 px-2.5 py-1 font-mono text-[10px] text-[#92929B] transition-colors hover:border-[#4B8DFF]/50 hover:text-white cursor-pointer"
                      >
                        {cmd}
                      </button>
                    )
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
