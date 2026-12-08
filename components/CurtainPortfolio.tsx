"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { NAV_SECTIONS } from "@/data/content";
import Sidebar from "./Sidebar";
import DotNavigation from "./DotNavigation";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import ExperienceSection from "./ExperienceSection";
import ContactSection from "./ContactSection";

gsap.registerPlugin(ScrollTrigger);

export default function CurtainPortfolio() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const [activeSection, setActiveSection] = useState(0);
  const activeSectionRef = useRef(0);

  const updateActiveSection = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(NAV_SECTIONS.length - 1, index));
    activeSectionRef.current = clamped;
    setActiveSection(clamped);
  }, []);

  const handlePauseLenis = useCallback((paused: boolean) => {
    if (!lenisRef.current) return;
    if (paused) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, []);

  const navigateToSection = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(NAV_SECTIONS.length - 1, index));
      const panels =
        containerRef.current?.querySelectorAll<HTMLElement>(".curtain-panel");
      if (!panels || !panels[clamped]) return;

      const isDesktop = window.innerWidth >= 1024;
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const targetY =
        isDesktop && !prefersReduced
          ? clamped * window.innerHeight
          : panels[clamped].offsetTop;

      if (lenisRef.current && !prefersReduced) {
        lenisRef.current.scrollTo(targetY, {
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        window.scrollTo({
          top: targetY,
          behavior: prefersReduced ? "auto" : "smooth",
        });
      }

      updateActiveSection(clamped);
    },
    [updateActiveSection]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let lenis: Lenis | null = null;
    let tickerCallback: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;

      lenis.on("scroll", ScrollTrigger.update);

      tickerCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".curtain-panel");
      const mm = gsap.matchMedia();

      // Desktop (>= 1024px) with motion enabled: Pinned Curtain Scroll
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          panels.forEach((panel, index) => {
            const inner = panel.querySelector<HTMLElement>(".curtain-inner");

            ScrollTrigger.create({
              trigger: panel,
              start: "top center",
              end: "bottom center",
              onEnter: () => updateActiveSection(index),
              onEnterBack: () => updateActiveSection(index),
            });

            if (index < panels.length - 1) {
              ScrollTrigger.create({
                trigger: panel,
                start: "top top",
                end: () => `+=${window.innerHeight}`,
                pin: true,
                pinSpacing: false,
                anticipatePin: 1,
                invalidateOnRefresh: true,
              });

              const nextPanel = panels[index + 1];
              if (inner && nextPanel) {
                gsap.fromTo(
                  inner,
                  { scale: 1, opacity: 1 },
                  {
                    scale: 0.92,
                    opacity: 0.3,
                    ease: "none",
                    scrollTrigger: {
                      trigger: nextPanel,
                      start: "top bottom",
                      end: "top top",
                      scrub: true,
                      invalidateOnRefresh: true,
                    },
                  }
                );
              }
            }
          });
        }
      );

      // Mobile / Tablet (< 1024px) or reduced-motion: Normal scroll tracking
      mm.add(
        "(max-width: 1023px), (prefers-reduced-motion: reduce)",
        () => {
          panels.forEach((panel, index) => {
            ScrollTrigger.create({
              trigger: panel,
              start: "top 45%",
              end: "bottom 45%",
              onEnter: () => updateActiveSection(index),
              onEnterBack: () => updateActiveSection(index),
            });
          });
        }
      );
    }, containerRef);

    // Keyboard navigation (ArrowDown, ArrowUp, PageDown, PageUp)
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        navigateToSection(activeSectionRef.current + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        navigateToSection(activeSectionRef.current - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      ctx.revert();
      if (tickerCallback) {
        gsap.ticker.remove(tickerCallback);
      }
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, [navigateToSection, updateActiveSection]);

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
      <Sidebar activeSection={activeSection} onNavigate={navigateToSection} />
      <DotNavigation
        activeSection={activeSection}
        onNavigate={navigateToSection}
      />

      <main ref={containerRef} className="relative lg:pl-[230px]">
        {NAV_SECTIONS.map((section, index) => {
          const isEven = index % 2 === 0;

          return (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              style={{ zIndex: (index + 1) * 10 }}
              className={`curtain-panel relative flex min-h-screen w-full items-center justify-center overflow-hidden border-t border-white/10 px-5 py-20 sm:px-8 lg:h-screen lg:pl-10 lg:pr-16 lg:py-8 ${
                isEven ? "bg-[#09090c]" : "bg-[#0d0d12]"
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
