"use client";

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, RotateCw } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useEnvironment";
import { ProjectIllustration } from "./ProjectIllustration";

const TOTAL = PROJECTS.length;

export function ProjectsSection() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isFlipping, setIsFlipping] = useState(false);

  const flipNext = useCallback(() => {
    if (isFlipping) return;
    setIsFlipping(true);
    setActiveIndex((prev) => (prev + 1) % TOTAL);
    setTimeout(() => setIsFlipping(false), 480);
  }, [isFlipping]);

  const flipPrev = useCallback(() => {
    if (isFlipping) return;
    setIsFlipping(true);
    setActiveIndex((prev) => (prev - 1 + TOTAL) % TOTAL);
    setTimeout(() => setIsFlipping(false), 480);
  }, [isFlipping]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const section = document.getElementById("projects");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.7 && rect.bottom > window.innerHeight * 0.3;
      if (!inView) return;
      if (e.key === "ArrowRight") flipNext();
      if (e.key === "ArrowLeft") flipPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flipNext, flipPrev]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#050505] py-24 sm:py-32"
    >
      {/* Ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#4B8DFF]/14 via-[#8A5CFF]/12 to-transparent blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#4B8DFF]">
            02 / SELECTED WORK
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#F5F5F5]">
            FEATURED{" "}
            <span className="text-gradient-electric">PROJECTS.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#92929B] sm:text-base">
            Click the card to flip it to the back and reveal the next project in
            an endless deck.
          </p>
        </div>

        {/* Centered Flipbook Card Stack */}
        <div
          className="relative mx-auto mt-14 flex w-full max-w-2xl items-center justify-center"
          style={{ perspective: "1800px" }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="relative h-[500px] w-full sm:h-[520px]">
            {PROJECTS.map((project, idx) => {
              // Relative position in the endless circular deck: 0 = front, 1..N-1 = behind
              const offset = (idx - activeIndex + TOTAL) % TOTAL;
              const isFront = offset === 0;
              const visibleInStack = offset <= 3;

              // Parallax depth shifts slightly for each layer
              const parallaxFactor = isFront ? 1 : 0.4 + offset * 0.15;
              const px = tilt.x * 16 * parallaxFactor;
              const py = tilt.y * 12 * parallaxFactor;

              // Stack geometry
              const translateY = visibleInStack ? offset * 18 : 54;
              const scale = visibleInStack ? 1 - offset * 0.055 : 0.82;
              const rotateZ =
                offset === 0 ? 0 : offset === 1 ? 2.4 : offset === 2 ? -2.2 : 1.5;
              const opacity = isFront ? 1 : offset === 1 ? 0.72 : offset === 2 ? 0.45 : offset === 3 ? 0.22 : 0;
              const zIndex = TOTAL - offset;

              return (
                <motion.div
                  key={project.id}
                  initial={false}
                  animate={{
                    y: translateY + (isFront ? py * 0.4 : 0),
                    x: isFront ? px * 0.4 : offset * (offset % 2 === 0 ? -10 : 10),
                    scale,
                    rotateZ,
                    rotateY: isFront ? tilt.x * 8 : 0,
                    rotateX: isFront ? -tilt.y * 7 : 0,
                    opacity,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 230,
                    damping: 26,
                    mass: 0.9,
                  }}
                  style={{
                    zIndex,
                    transformStyle: "preserve-3d",
                    pointerEvents: isFront ? "auto" : "none",
                  }}
                  onClick={isFront ? flipNext : undefined}
                  role={isFront ? "button" : undefined}
                  tabIndex={isFront ? 0 : -1}
                  aria-label={
                    isFront
                      ? `${project.title} project card. Click to flip to next project.`
                      : undefined
                  }
                  onKeyDown={(e) => {
                    if (isFront && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      flipNext();
                    }
                  }}
                  className={`group absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border bg-[#0E0E14]/95 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-colors duration-300 sm:p-6 ${
                    isFront
                      ? "cursor-pointer border-white/15 hover:border-[#4B8DFF]/55"
                      : "border-white/[0.08]"
                  }`}
                >
                  {/* Dynamic specular highlight following cursor on front card */}
                  {isFront && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(480px circle at ${
                          (tilt.x + 0.5) * 100
                        }% ${(tilt.y + 0.5) * 100}%, rgba(75,141,255,0.14), transparent 55%)`,
                      }}
                    />
                  )}

                  {/* Top metadata row */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                      <span className="text-[#4B8DFF]">{project.index}</span>
                      <span className="text-white/20">/</span>
                      <span className="text-[#92929B]">{project.category}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Live deployment link icon if verified */}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open live site for ${project.title}`}
                          title="Visit Live Site"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white/85 transition-all hover:scale-110 hover:border-[#4B8DFF]/60 hover:bg-[#4B8DFF]/20 hover:text-white"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}

                      {/* GitHub repository icon button */}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open GitHub repository for ${project.title}`}
                        title="View GitHub Repository"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-all hover:scale-110 hover:border-[#8A5CFF]/70 hover:bg-[#8A5CFF]/25"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  {/* Concept visual preview */}
                  <div className="relative z-10 my-4 h-52 w-full sm:h-56">
                    <ProjectIllustration project={project} />
                  </div>

                  {/* Title, description & stack */}
                  <div className="relative z-10">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                        {project.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-[#4B8DFF] opacity-80 transition-transform duration-300 group-hover:translate-x-0.5">
                        Flip →
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#B6B6C2] sm:text-sm">
                      {project.subtitle}
                    </p>
                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#92929B] sm:text-sm">
                      {project.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-white/80"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-[#92929B]">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Deck Controls & Progress */}
        <div className="mx-auto mt-14 flex max-w-md items-center justify-between gap-4">
          <button
            type="button"
            onClick={flipPrev}
            aria-label="Previous project card"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-[#101014] text-white transition-all hover:scale-105 hover:border-[#4B8DFF]/60 hover:bg-[#4B8DFF]/15 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-1.5">
              {PROJECTS.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-label={`Jump to ${p.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === activeIndex
                      ? "w-7 bg-gradient-to-r from-[#4B8DFF] to-[#8A5CFF]"
                      : "w-1.5 bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#92929B]">
              <RotateCw className="h-3 w-3 text-[#4B8DFF]" />
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(TOTAL).padStart(2, "0")} · Click Card to Flip
            </span>
          </div>

          <button
            type="button"
            onClick={flipNext}
            aria-label="Next project card"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-[#101014] text-white transition-all hover:scale-105 hover:border-[#4B8DFF]/60 hover:bg-[#4B8DFF]/15 cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
