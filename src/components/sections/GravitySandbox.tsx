"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

type Mode = "orbit" | "repel" | "wave";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

const COLORS = ["#4B8DFF", "#8A5CFF", "#DCE8FF"];

export function GravitySandbox() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const pointerRef = useRef({ x: 0, y: 0, active: false, down: false });
  const modeRef = useRef<Mode>("orbit");
  const visibleRef = useRef(false);
  const [mode, setMode] = useState<Mode>("orbit");
  const [count, setCount] = useState(40);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const initialCount = isMobile ? 28 : 50;
    const maxParticles = isMobile ? 64 : 110;
    const linkDist = isMobile ? 76 : 92;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      const rect = canvas.getBoundingClientRect();
      particlesRef.current = Array.from({ length: initialCount }, (_, i) => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 0.9,
        vy: (Math.random() - 0.5) * 0.9,
        size: 1.8 + (i % 3) * 0.7,
        color: COLORS[i % COLORS.length],
      }));
      setCount(initialCount);
    };

    resize();
    seed();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const render = () => {
      if (!visibleRef.current) {
        rafId = 0;
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const particles = particlesRef.current;
      const pointer = pointerRef.current;
      const m = modeRef.current;

      ctx.fillStyle = "rgba(8, 8, 13, 0.34)";
      ctx.fillRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 175) {
            const force = (175 - dist) / 175;
            if (m === "orbit") {
              p.vx += (dx / dist) * force * 0.22 - (dy / dist) * force * 0.14;
              p.vy += (dy / dist) * force * 0.22 + (dx / dist) * force * 0.14;
            } else if (m === "repel") {
              p.vx -= (dx / dist) * force * 0.55;
              p.vy -= (dy / dist) * force * 0.55;
            } else if (m === "wave") {
              p.vx += Math.sin(p.y * 0.04) * force * 0.25;
              p.vy += Math.cos(p.x * 0.04) * force * 0.25;
            }
          }
        }

        p.vx *= 0.965;
        p.vy *= 0.965;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > w) p.vx *= -0.9;
        if (p.y < 0 || p.y > h) p.vy *= -0.9;
        p.x = Math.max(0, Math.min(w, p.x));
        p.y = Math.max(0, Math.min(h, p.y));

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < linkDist) {
            ctx.strokeStyle = `rgba(75, 141, 255, ${(1 - d / linkDist) * 0.24})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    // Pause simulation completely when off-screen -> 0% CPU while scrolling elsewhere!
    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting && !rafId) {
          rafId = requestAnimationFrame(render);
        }
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(container);

    // Save cap for spawning
    canvas.dataset.maxParticles = String(maxParticles);

    return () => {
      visibleRef.current = false;
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  const spawnAt = (clientX: number, clientY: number, amount = 4) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const cap = Number(canvas.dataset.maxParticles || 80);
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const next = [...particlesRef.current];
    for (let i = 0; i < amount; i++) {
      if (next.length >= cap) next.shift();
      next.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 3.0,
        vy: (Math.random() - 0.5) * 3.0,
        size: 1.8 + Math.random() * 1.4,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      });
    }
    particlesRef.current = next;
    setCount(next.length);
  };

  const reset = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const initialCount = isMobile ? 28 : 50;
    const rect = canvas.getBoundingClientRect();
    particlesRef.current = Array.from({ length: initialCount }, (_, i) => ({
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      size: 1.8 + (i % 3) * 0.7,
      color: COLORS[i % COLORS.length],
    }));
    setCount(initialCount);
  };

  return (
    <div
      ref={containerRef}
      className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08080D]"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          {(["orbit", "repel", "wave"] as Mode[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                mode === m
                  ? "bg-[#4B8DFF]/20 text-white border border-[#4B8DFF]/50"
                  : "text-[#92929B] hover:text-white border border-transparent"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 font-mono text-[10px] text-[#92929B]">
          <span>{count} particles · tap/drag</span>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset gravity sandbox"
            className="inline-flex items-center gap-1 rounded-md border border-white/10 px-2 py-1 text-white/80 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          pointerRef.current.x = e.clientX - rect.left;
          pointerRef.current.y = e.clientY - rect.top;
          pointerRef.current.active = true;
          if (pointerRef.current.down) {
            spawnAt(e.clientX, e.clientY, 2);
          }
        }}
        onPointerDown={(e) => {
          pointerRef.current.down = true;
          spawnAt(e.clientX, e.clientY, 5);
        }}
        onPointerUp={() => {
          pointerRef.current.down = false;
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
          pointerRef.current.down = false;
        }}
        className="block h-[260px] w-full cursor-crosshair touch-none sm:h-[300px]"
      />
    </div>
  );
}
