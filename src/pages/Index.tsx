import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import IntroScreen from "@/components/IntroScreen";
import ParticleBackground from "@/components/ParticleBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import TimelineSection from "@/components/TimelineSection";
import AchievementsSection from "@/components/AchievementsSection";
import StrengthsSection from "@/components/StrengthsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <div className="dark">
      <AnimatePresence>
        {showIntro && <IntroScreen onEnter={() => setShowIntro(false)} />}
      </AnimatePresence>

      {!showIntro && (
        <>
          <ParticleBackground />
          <Navbar />
          <main className="relative z-10">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <TimelineSection />
            <AchievementsSection />
            <StrengthsSection />
            <ContactSection />
            <footer className="py-8 text-center border-t border-border/30">
              <p className="text-muted-foreground font-body text-sm">
                © 2025 Saurabh Singh. Built with passion.
              </p>
            </footer>
          </main>
        </>
      )}
    </div>
  );
};

export default Index;
