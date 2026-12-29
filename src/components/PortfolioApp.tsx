"use client";

import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { Navbar } from "@/components/navigation/Navbar";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { HeroSection } from "@/components/hero/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/projects/ProjectsSection";
import { StackSection } from "@/components/sections/StackSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { ContactSection } from "@/components/sections/ContactSection";

export function PortfolioApp() {
  return (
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
      </main>

      <ContactSection />
    </SmoothScrollProvider>
  );
}
