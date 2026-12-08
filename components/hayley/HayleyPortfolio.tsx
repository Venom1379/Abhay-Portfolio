"use client";

import { useRef, useState } from "react";
import { NAV_SECTIONS } from "@/data/content";
import { useCurtainScroll } from "@/hooks/useCurtainScroll";
import BackgroundDecor from "./BackgroundDecor";
import TopBar from "./TopBar";
import MenuOverlay from "./MenuOverlay";
import SideRail from "./SideRail";
import DotNav from "./DotNav";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import ExperienceSection from "./ExperienceSection";
import ContactSection from "./ContactSection";

export default function HayleyPortfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const { activeSection, navigateToSection, handlePauseLenis } =
    useCurtainScroll(containerRef, NAV_SECTIONS.length);

  const isDarkSurface = activeSection === 3;

  const renderSection = (sectionId: string, index: number) => {
    const isActive = activeSection === index;

    switch (sectionId) {
      case "home":
        return <HeroSection onViewProjects={() => navigateToSection(3)} />;
      case "about":
        return (
          <AboutSection
            isActive={isActive}
            onContactClick={() => navigateToSection(5)}
          />
        );
      case "skills":
        return <SkillsSection isActive={isActive} />;
      case "projects":
        return (
          <ProjectsSection
            isActive={isActive}
            onPauseLenis={handlePauseLenis}
          />
        );
      case "experience":
        return <ExperienceSection isActive={isActive} />;
      case "contact":
        return <ContactSection isActive={isActive} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen">
      <BackgroundDecor />

      <TopBar
        onLogoClick={() => navigateToSection(0)}
        onOpenMenu={() => setMenuOpen(true)}
        menuOpen={menuOpen}
        menuButtonRef={menuBtnRef}
        isDarkSurface={isDarkSurface}
      />

      <MenuOverlay
        isOpen={menuOpen}
        activeSection={activeSection}
        onClose={() => setMenuOpen(false)}
        onSelectSection={navigateToSection}
        onPauseLenis={handlePauseLenis}
        returnFocusRef={menuBtnRef}
      />

      <SideRail activeSection={activeSection} isDarkSurface={isDarkSurface} />
      <DotNav
        activeSection={activeSection}
        onNavigate={navigateToSection}
        isDarkSurface={isDarkSurface}
      />

      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-6 right-8 z-30 hidden text-right text-[10px] font-bold uppercase leading-tight tracking-[0.18em] transition-colors duration-300 lg:block ${
          isDarkSurface ? "text-white/80" : "text-[#6c6a63]"
        }`}
      >
        <span className="block">&copy; 2026 ABHAY PATEL</span>
        <span className="block">ALL RIGHTS RESERVED</span>
      </div>

      <main ref={containerRef} className="relative">
        {NAV_SECTIONS.map((section, index) => {
          const isEven = index % 2 === 0;
          const isProjects = section.id === "projects";
          return (
            <section
              key={section.id}
              id={`hayley-${section.id}`}
              aria-labelledby={`hayley-${section.id}-heading`}
              style={{ zIndex: (index + 1) * 10 }}
              className={`curtain-panel relative flex min-h-screen w-full items-center justify-center overflow-hidden border-t border-[#111111]/10 px-5 pb-14 pt-24 sm:px-8 lg:h-screen lg:px-24 lg:pb-10 lg:pt-20 ${
                isProjects
                  ? "hayley-terracotta-bg text-white"
                  : isEven
                  ? "bg-[#f6f4ef]"
                  : "bg-[#efece4]"
              }`}
            >
              <div className="curtain-inner relative z-10 mx-auto w-full max-w-6xl">
                {renderSection(section.id, index)}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
