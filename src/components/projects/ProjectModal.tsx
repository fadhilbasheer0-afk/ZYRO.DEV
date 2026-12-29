"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Github, X } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { ProjectIllustration } from "./ProjectIllustration";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} details`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/12 bg-[#0D0D12] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white transition-colors hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-6 pr-12">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#4B8DFF]">
                <span>{project.index}</span>
                <span className="text-white/25">/</span>
                <span>{project.category}</span>
                <span className="text-white/25">/</span>
                <span className="text-[#92929B]">{project.year}</span>
              </div>
              <h3 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                {project.title}
              </h3>
              <p className="mt-1 text-base text-[#92929B]">{project.subtitle}</p>
            </div>

            <div className="mb-7 aspect-[16/9] w-full">
              <ProjectIllustration project={project} />
            </div>

            <p className="text-base leading-relaxed text-[#D8D8E0]">
              {project.description}
            </p>

            {/* Verified Highlights */}
            <div className="mt-7">
              <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#92929B]">
                Verified Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#D8D8E0]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4B8DFF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-7">
              <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#92929B]">
                Stack & Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-white/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.statusNote && (
              <p className="mt-5 font-mono text-[11px] text-[#92929B]">
                Note: {project.statusNote}
              </p>
            )}

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F5F5F5] px-6 py-3 text-sm font-semibold text-[#050505] transition-colors hover:bg-[#4B8DFF] hover:text-white"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#4B8DFF]/60 hover:bg-[#4B8DFF]/15"
              >
                <Github className="h-4 w-4" />
                <span>Source Code</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
