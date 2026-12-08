"use client";

import React, { useState } from "react";
import PresentationStage from "./PresentationStage";
import StoryProgress from "./StoryProgress";
import StoryChapterRail from "./StoryChapterRail";
import PersonalAura from "./PersonalAura";
import Navbar from "./Navbar";
import Hero from "./Hero";
import CrossedMarquee from "./CrossedMarquee";
import AboutSection from "./AboutSection";
import JourneySection from "./JourneySection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import ExperienceSection from "./ExperienceSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";

export default function PortfolioExperience() {
  const [mode, setMode] = useState<"presentation" | "scroll">("presentation");

  if (mode === "presentation") {
    return (
      <>
        <PersonalAura />
        <PresentationStage onSwitchToScroll={() => setMode("scroll")} />
      </>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <StoryProgress />
      <StoryChapterRail />
      <PersonalAura />
      <Navbar onSwitchToPresentation={() => setMode("presentation")} />
      <main className="flex-1">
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
