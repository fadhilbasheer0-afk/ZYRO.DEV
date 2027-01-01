"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Scan, X } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { useXRay } from "@/components/layout/XRayProvider";
import { CipherText } from "@/components/ui/CipherText";

const NAV_ITEMS = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "projects", label: "PROJECTS" },
  { id: "stack", label: "STACK" },
  { id: "journey", label: "JOURNEY" },
  { id: "playground", label: "LAB" },
  { id: "contact", label: "CONTACT" },
];

export function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { xray, toggleXray } = useXRay();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        style={{ transform: "translateZ(0)" }}
        className={cn(
          "fixed inset-x-0 top-0 z-40 flex justify-center px-4 transition-all duration-300 sm:px-6",
          scrolled ? "pt-[max(0.75rem,env(safe-area-inset-top))]" : "pt-[max(1.25rem,env(safe-area-inset-top))]"
        )}
      >
        <nav
          aria-label="Primary navigation"
          className={cn(
            "glass-nav flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-5",
            scrolled ? "bg-[#08080C]/80" : "bg-[#08080C]/55"
          )}
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("home");
            }}
            className="flex items-center gap-2.5 text-sm font-semibold tracking-wider text-white transition-opacity hover:opacity-85"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#4B8DFF] to-[#8A5CFF] font-display text-xs font-extrabold text-white">
              Z
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em]">
              {PROFILE.brandName}
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.id);
                    }}
                    className={cn(
                      "relative block rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] transition-colors",
                      isActive
                        ? "text-white"
                        : "text-[#92929B] hover:text-white"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/[0.08]"
                      />
                    )}
                    <CipherText text={item.label} />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right action / X-Ray toggle / mobile toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleXray}
              aria-pressed={xray}
              title="Toggle X-Ray Blueprint Mode"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] transition-all cursor-pointer",
                xray
                  ? "border-[#4B8DFF] bg-[#4B8DFF]/25 text-white shadow-[0_0_18px_rgba(75,141,255,0.45)]"
                  : "border-white/12 bg-white/[0.04] text-[#92929B] hover:border-[#4B8DFF]/50 hover:text-white"
              )}
            >
              <Scan className="h-3 w-3" />
              <span>X-RAY</span>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-white transition-all hover:border-[#4B8DFF]/60 hover:bg-[#4B8DFF]/15 sm:inline-flex"
            >
              <span>GITHUB</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/[0.05] text-white transition-colors hover:border-white/30 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#050505]/95 px-6 pb-10 pt-28 backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {NAV_ITEMS.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ delay: idx * 0.05, duration: 0.35 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={cn(
                    "group flex items-baseline justify-between border-b border-white/10 py-3 font-display text-3xl font-bold tracking-tight",
                    active === item.id ? "text-[#4B8DFF]" : "text-white"
                  )}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#92929B]">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#92929B]">
                {PROFILE.location}
              </p>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-white"
              >
                GitHub Profile
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
