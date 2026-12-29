"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useEnvironment";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 11) % 96}%`,
        top: `${(i * 53 + 7) % 92}%`,
        size: 1.5 + (i % 3),
        delay: (i % 6) * 0.18,
      })),
    []
  );

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      setVisible(false);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;
    let exitTimer: ReturnType<typeof setTimeout> | null = null;

    const frame = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Ease out cubic for crisp acceleration
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        exitTimer = setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      if (exitTimer) clearTimeout(exitTimer);
    };
  }, [onComplete, reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050505]"
          aria-label="Loading portfolio"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[480px] w-[480px] rounded-full bg-[#4B8DFF]/15 blur-[130px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute translate-x-24 translate-y-16 h-[320px] w-[320px] rounded-full bg-[#8A5CFF]/15 blur-[120px]"
          />

          {/* Subtle floating particles */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {particles.map((p) => (
              <motion.span
                key={p.id}
                className="absolute rounded-full bg-white/40"
                style={{
                  left: p.left,
                  top: p.top,
                  width: p.size,
                  height: p.size,
                }}
                animate={{
                  y: [0, -18, 0],
                  opacity: [0.15, 0.65, 0.15],
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  delay: p.delay,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* Center monogram */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-6"
          >
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-[#101014]/80 shadow-[0_0_60px_rgba(75,141,255,0.2)]">
              <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                FB
              </span>
              <span className="absolute -inset-px rounded-2xl bg-gradient-to-br from-[#4B8DFF]/40 via-transparent to-[#8A5CFF]/40 opacity-60 pointer-events-none" />
            </div>

            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.38em] text-[#92929B]">
                ZYRO.DEV
              </p>
              <p className="mt-1.5 text-sm text-white/80">
                Initializing 3D Experience
              </p>
            </div>

            {/* Progress bar + numeric readout */}
            <div className="mt-2 flex w-56 flex-col gap-2">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#4B8DFF] to-[#8A5CFF]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#92929B]">
                <span>LOADING</span>
                <span className="text-white">{String(progress).padStart(3, "0")}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
