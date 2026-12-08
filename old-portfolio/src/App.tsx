import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ProjectCaseStudy } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';

const ProjectModal = lazy(() =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }))
);

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['hero', 'architecture', 'projects', 'capabilities', 'experience', 'contact'];

export function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number>(0);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: prefersReduced ? 0.01 : 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { scroll: number; limit: number }) => {
      ScrollTrigger.update();
      const progress = e.limit > 0 ? e.scroll / e.limit : 0;
      setScrolled(e.scroll > 36);
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${progress})`;
      }
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const triggers = SECTION_IDS.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => setActiveSection(id),
        onEnterBack: () => setActiveSection(id),
      });
    }).filter(Boolean) as ScrollTrigger[];

    return () => {
      triggers.forEach((t) => t.kill());
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedProject) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedProject]);

  const scrollToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'hero' ? 0 : -72 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const scrollToY = useCallback((y: number, targetEl?: HTMLElement | null) => {
    if (targetEl) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(targetEl, { offset: -74 });
      } else {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(y);
    } else {
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  return (
    <>
      <div className="scroll-progress-bar" aria-hidden="true">
        <div ref={progressFillRef} className="scroll-progress-fill" />
      </div>

      <Navbar
        activeSection={activeSection}
        scrolled={scrolled}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSection onNavigate={scrollToSection} />
        <ArchitectureSection />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          onScrollToY={scrollToY}
        />
        <CapabilitiesSection />
        <ExperienceSection />
        <ContactSection onNotify={showToast} />
      </main>

      <Footer onNavigate={scrollToSection} />

      <Suspense fallback={null}>
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onDiscuss={() => {
            setSelectedProject(null);
            window.setTimeout(() => scrollToSection('contact'), 120);
          }}
        />
      </Suspense>

      <Toast message={toastMessage} />
    </>
  );
}

export default App;
