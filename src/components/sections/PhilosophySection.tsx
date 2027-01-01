"use client";

import { motion } from "framer-motion";
import { ScrollText } from "@/components/animations/ScrollText";

const PRINCIPLES = [
  "Solving real institutional & user problems",
  "Building useful, maintainable products",
  "Learning continuously across web, mobile & 3D",
  "Turning raw ideas into working software",
];

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#050505] py-16 sm:py-20"
    >
      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
        <ScrollText driftX={0} driftY={-20} scrubReveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#8A5CFF]">
            05 / PHILOSOPHY
          </p>

          <h2 className="mx-auto mt-6 max-w-5xl font-display text-[clamp(2rem,4.8vw,4.2rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F5F5F5]">
            I DON&apos;T JUST BUILD WEBSITES.{" "}
            <span className="text-gradient-electric">
              I BUILD DIGITAL SOLUTIONS.
            </span>
          </h2>
        </ScrollText>

        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {PRINCIPLES.map((text, idx) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-[#101014]/70 px-5 py-4 text-left"
            >
              <span className="font-mono text-xs text-[#4B8DFF]">
                0{idx + 1}
              </span>
              <span className="text-sm text-[#D8D8E0]">{text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
