import React from "react";
import VishnuWebGL from "@/components/VishnuWebGL";
import StoryProgress from "@/components/StoryProgress";
import StoryChapterRail from "@/components/StoryChapterRail";
import PersonalAura from "@/components/PersonalAura";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CrossedMarquee from "@/components/CrossedMarquee";
import AboutSection from "@/components/AboutSection";
import JourneySection from "@/components/JourneySection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <VishnuWebGL />
      <StoryProgress />
      <StoryChapterRail />
      <PersonalAura />
      <Navbar />
      <main className="relative z-10 flex-1">
        <Hero />
        <CrossedMarquee />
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
