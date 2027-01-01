"use client";

import { useEffect } from "react";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { XRayProvider } from "@/components/layout/XRayProvider";
import { Navbar } from "@/components/navigation/Navbar";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { StackSection } from "@/components/sections/StackSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { InteractiveSection } from "@/components/sections/InteractiveSection";
import { ContactSection } from "@/components/sections/ContactSection";

export function PortfolioApp() {
  // #8 Zero-reflow spotlight border updater (desktop fine-pointer only)
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let rafId = 0;
    const onMove = (e: PointerEvent) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const target = e.target as HTMLElement | null;
        const card = target?.closest<HTMLElement>(".spotlight-card");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <XRayProvider>
      <SmoothScrollProvider>
        <ScrollProgressBar />
        <CustomCursor />
        <Navbar />

        <main className="relative bg-[#050505]">
          <HeroSection ready />
          <AboutSection />
          <ProjectsSection />
          <StackSection />
          <JourneySection />
          <PhilosophySection />
          <InteractiveSection />
        </main>

        <ContactSection />
      </SmoothScrollProvider>
    </XRayProvider>
  );
}
