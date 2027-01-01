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
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const pointerRef = useRef({ x: 0, y: 0, active: false, down: false });
  const modeRef = useRef<Mode>("orbit");
  const [mode, setMode] = useState<Mode>("orbit");
  const [count, setCount] = useState(55);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      const rect = canvas.getBoundingClientRect();
      particlesRef.current = Array.from({ length: 55 }, (_, i) => ({
        x: Math.random() * rect.width,
        y: Math.random() * rect.height,
        vx: (Math.random() - 0.5) * 0.9,
        vy: (Math.random() - 0.5) * 0.9,
        size: 1.8 + (i % 3) * 0.7,
        color: COLORS[i % COLORS.length],
      }));
      setCount(55);
    };

    resize();
    seed();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const particles = particlesRef.current;
      const pointer = pointerRef.current;
      const m = modeRef.current;

      ctx.fillStyle = "rgba(8, 8, 13, 0.28)";
      ctx.fillRect(0, 0, w, h);

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active) {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist < 190) {
            const force = (190 - dist) / 190;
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

        // Constellation lines
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 92) {
            ctx.strokeStyle = `rgba(75, 141, 255, ${(1 - d / 92) * 0.22})`;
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

    render();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const spawnAt = (clientX: number, clientY: number, amount = 4) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const next = [...particlesRef.current];
    for (let i = 0; i < amount; i++) {
      if (next.length >= 130) next.shift();
      next.push({
        x,
        y,
        vx: (Math.random() - 0.5) * 3.2,
        vy: (Math.random() - 0.5) * 3.2,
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
    const rect = canvas.getBoundingClientRect();
    particlesRef.current = Array.from({ length: 55 }, (_, i) => ({
      x: Math.random() * rect.width,
      y: Math.random() * rect.height,
      vx: (Math.random() - 0.5) * 0.9,
      vy: (Math.random() - 0.5) * 0.9,
      size: 1.8 + (i % 3) * 0.7,
      color: COLORS[i % COLORS.length],
    }));
    setCount(55);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08080D]">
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
          <span>{count} particles · click/drag</span>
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
          spawnAt(e.clientX, e.clientY, 6);
        }}
        onPointerUp={() => {
          pointerRef.current.down = false;
        }}
        onPointerLeave={() => {
          pointerRef.current.active = false;
          pointerRef.current.down = false;
        }}
        className="block h-[270px] w-full cursor-crosshair touch-none sm:h-[300px]"
      />
    </div>
  );
}
