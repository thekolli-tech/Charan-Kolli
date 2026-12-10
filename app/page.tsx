import React from "react";
import ScrollDepthCanvas from "@/components/ScrollDepthCanvas";
import StoryProgress from "@/components/StoryProgress";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import JourneySection from "@/components/JourneySection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#fafafa] transition-colors duration-300 dark:bg-[#09090b]">
      <ScrollDepthCanvas />
      <StoryProgress />
      <Navbar />
      <main className="relative z-10 flex-1">
        <Hero />
        <AboutSection />
        <JourneySection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
