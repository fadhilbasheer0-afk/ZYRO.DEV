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
  // #8 Global lightweight cursor spotlight updater for .spotlight-card borders
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const cards = document.querySelectorAll<HTMLElement>(".spotlight-card");
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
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
