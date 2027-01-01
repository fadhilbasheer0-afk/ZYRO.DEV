"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  RotateCw,
} from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { useReducedMotion, useIsMobile } from "@/hooks/useEnvironment";
import { ProjectIllustration } from "./ProjectIllustration";
import { ScrollReveal } from "@/components/animations/ScrollReveal";

const TOTAL = PROJECTS.length;

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isFlipping, setIsFlipping] = useState(false);

  // Pure vertical scroll parallax (no container rotation -> keeps card text razor sharp!)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const deckY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : isMobile ? [22, -22] : [42, -42]
  );

  const flipNext = useCallback(() => {
    if (isFlipping) return;
    setIsFlipping(true);
    setActiveIndex((prev) => (prev + 1) % TOTAL);
    setTimeout(() => setIsFlipping(false), 340);
  }, [isFlipping]);

  const flipPrev = useCallback(() => {
    if (isFlipping) return;
    setIsFlipping(true);
    setActiveIndex((prev) => (prev - 1 + TOTAL) % TOTAL);
    setTimeout(() => setIsFlipping(false), 340);
  }, [isFlipping]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inView =
        rect.top < window.innerHeight * 0.7 &&
        rect.bottom > window.innerHeight * 0.3;
      if (!inView) return;
      if (e.key === "ArrowRight") flipNext();
      if (e.key === "ArrowLeft") flipPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [flipNext, flipPrev]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || isMobile) return;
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
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#050505] py-16 sm:py-20"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        {/* Centered Header */}
        <ScrollReveal className="mx-auto max-w-xl text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#4B8DFF]">
            02 / SELECTED WORK
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.85rem,4vw,3rem)] font-bold leading-tight tracking-[-0.025em] text-[#F5F5F5]">
            Featured Projects.
          </h2>
          <p className="mt-2 text-sm text-[#92929B]">
            Click, swipe left/right, or tap any visible side edge to flip
            endlessly through the deck.
          </p>
        </ScrollReveal>

        {/* Scroll-parallax deck wrapper (desktop scroll glide; static sharp container on iOS/mobile) */}
        <motion.div
          style={isMobile ? undefined : { y: deckY }}
          className="relative mx-auto mt-10 flex w-full max-w-[600px] items-center justify-center pr-6 sm:pr-20"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="relative h-[485px] w-full sm:h-[510px]">
            {PROJECTS.map((project, idx) => {
              const offset = (idx - activeIndex + TOTAL) % TOTAL;
              const isFront = offset === 0;
              const maxStack = isMobile ? 2 : 4;
              const isVisible = offset <= maxStack;

              // Do not mount/composite deep hidden cards off-screen on mobile (huge FPS win!)
              if (!isVisible && offset !== TOTAL - 1) return null;

              const sideOffsetX = isVisible
                ? offset * (isMobile ? 14 : 24) +
                  (isMobile
                    ? 0
                    : isFront
                    ? tilt.x * 10
                    : tilt.x * (4 + offset * 3))
                : isMobile
                ? -18
                : -32;

              const stackOffsetY = isVisible
                ? offset * (isMobile ? 5 : 6) +
                  (isMobile ? 0 : isFront ? tilt.y * 8 : tilt.y * 3)
                : 0;

              const scale = isMobile
                ? isFront
                  ? 1
                  : 0.96
                : isVisible
                ? 1 - offset * 0.04
                : 0.94;
              const rotateZ = isMobile ? 0 : offset * 1.2;
              const opacity = isFront
                ? 1
                : offset === 1
                ? 0.94
                : offset === 2
                ? 0.8
                : offset === 3
                ? 0.64
                : offset === 4
                ? 0.48
                : 0;

              const zIndex = isVisible ? TOTAL - offset : 0;

              return (
                <motion.div
                  key={project.id}
                  initial={false}
                  animate={{
                    x: sideOffsetX,
                    y: stackOffsetY,
                    scale,
                    rotateZ,
                    opacity,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 290,
                    damping: 29,
                    mass: 0.72,
                  }}
                  style={{
                    zIndex,
                    pointerEvents: isVisible ? "auto" : "none",
                    touchAction: isFront ? "pan-y" : "auto",
                    WebkitBackfaceVisibility: "hidden",
                    backfaceVisibility: "hidden",
                  }}
                  drag={isFront && !reducedMotion ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={(_, info) => {
                    if (!isFront) return;
                    if (info.offset.x < -48 || info.velocity.x < -340) {
                      flipNext();
                    } else if (info.offset.x > 48 || info.velocity.x > 340) {
                      flipPrev();
                    }
                  }}
                  whileDrag={{ cursor: "grabbing" }}
                  onClick={() => {
                    if (isFront) {
                      flipNext();
                    } else if (isVisible) {
                      setActiveIndex(idx);
                    }
                  }}
                  role="button"
                  tabIndex={isFront ? 0 : -1}
                  aria-label={
                    isFront
                      ? `${project.title} project card. Click to flip to next project.`
                      : `Jump to ${project.title}`
                  }
                  onKeyDown={(e) => {
                    if (isFront && (e.key === "Enter" || e.key === " ")) {
                      e.preventDefault();
                      flipNext();
                    }
                  }}
                  className={`group absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border bg-[#0E0E14] p-5 antialiased transition-colors duration-200 will-change-transform sm:p-6 ${
                    isFront
                      ? "cursor-pointer border-white/18 hover:border-[#4B8DFF]/60 md:shadow-[0_18px_48px_rgba(0,0,0,0.6)]"
                      : "cursor-pointer border-white/14 border-r-[2px] border-r-white/25 hover:border-r-[#4B8DFF]/70"
                  }`}
                >
                  {/* Vertical index strip visible along the fanned right edge */}
                  {!isFront && isVisible && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 flex w-6 flex-col items-center justify-between border-l border-white/10 bg-[#14141C] py-5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/60 sm:w-7"
                    >
                      <span>{project.index}</span>
                      <span
                        className="text-white/45"
                        style={{ writingMode: "vertical-rl" }}
                      >
                        {project.title.slice(0, 12)}
                      </span>
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: project.accentColor }}
                      />
                    </div>
                  )}

                  {/* Cursor specular highlight (desktop only) */}
                  {isFront && !isMobile && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background: `radial-gradient(440px circle at ${
                          (tilt.x + 0.5) * 100
                        }% ${(tilt.y + 0.5) * 100}%, rgba(75,141,255,0.14), transparent 55%)`,
                      }}
                    />
                  )}

                  {/* Top metadata row */}
                  <div
                    className="relative z-10 flex items-center justify-between"
                    style={
                      isFront && !isMobile
                        ? {
                            transform: `translate3d(${tilt.x * -5}px, ${
                              tilt.y * -3
                            }px, 0)`,
                            transition: "transform 0.18s ease-out",
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em]">
                      <span className="text-[#4B8DFF]">{project.index}</span>
                      <span className="text-white/20">/</span>
                      <span className="text-[#92929B]">{project.category}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open live site for ${project.title}`}
                          title="Visit Live Site"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/85 transition-colors hover:border-[#4B8DFF]/60 hover:bg-[#4B8DFF]/20 hover:text-white"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open GitHub repository for ${project.title}`}
                        title="View GitHub Repository"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.07] text-white transition-colors hover:border-[#8A5CFF]/70 hover:bg-[#8A5CFF]/25"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    </div>
                  </div>

                  {/* Concept visual preview */}
                  <div
                    className="relative z-10 my-4 h-48 w-full sm:h-56"
                    style={
                      isFront && !isMobile
                        ? {
                            transform: `translate3d(${tilt.x * 14}px, ${
                              tilt.y * 10
                            }px, 0)`,
                            transition: "transform 0.2s ease-out",
                          }
                        : undefined
                    }
                  >
                    <ProjectIllustration project={project} />
                  </div>

                  {/* Title & details */}
                  <div
                    className="relative z-10"
                    style={
                      isFront && !isMobile
                        ? {
                            transform: `translate3d(${tilt.x * 6}px, ${
                              tilt.y * 4
                            }px, 0)`,
                            transition: "transform 0.2s ease-out",
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                        {project.title}
                      </h3>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-[#4B8DFF] transition-transform duration-300 group-hover:translate-x-0.5">
                        Flip →
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#B6B6C2] sm:text-sm">
                      {project.subtitle}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#92929B] sm:text-sm">
                      {project.description}
                    </p>

                    <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-white/85"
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
        </motion.div>

        {/* Deck Controls */}
        <div className="mx-auto mt-12 flex max-w-md items-center justify-between gap-4">
          <button
            type="button"
            onClick={flipPrev}
            aria-label="Previous project card"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#101014] text-white transition-colors hover:border-[#4B8DFF]/60 hover:bg-[#4B8DFF]/15 cursor-pointer"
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
              {String(TOTAL).padStart(2, "0")}
            </span>
          </div>

          <button
            type="button"
            onClick={flipNext}
            aria-label="Next project card"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-[#101014] text-white transition-colors hover:border-[#4B8DFF]/60 hover:bg-[#4B8DFF]/15 cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
