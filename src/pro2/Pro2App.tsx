import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import './pro2.css';
import type { EnterpriseProject } from './pro2Data';
import { Pro2Navbar } from './Pro2Navbar';
import { Pro2Hero } from './Pro2Hero';
import { Pro2About } from './Pro2About';
import { Pro2Expertise } from './Pro2Expertise';
import { Pro2Projects } from './Pro2Projects';
import { Pro2Experience } from './Pro2Experience';
import { Pro2Contact } from './Pro2Contact';

const Pro2Modal = lazy(() =>
  import('./Pro2Modal').then((m) => ({ default: m.Pro2Modal }))
);

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ['p2-hero', 'p2-overview', 'p2-expertise', 'p2-projects', 'p2-experience', 'p2-contact'];

export function Pro2App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('p2-hero');
  const [selectedProject, setSelectedProject] = useState<EnterpriseProject | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number>(0);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3000);
  }, []);

  useEffect(() => {
    document.title = 'Abhay Patel — Web Developer | Backend Engineer';

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({
      duration: prefersReduced ? 0.01 : 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: { scroll: number; limit: number }) => {
      ScrollTrigger.update();
      const progress = e.limit > 0 ? e.scroll / e.limit : 0;
      setScrolled(e.scroll > 36);
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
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

  const navigateTo = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: id === 'p2-hero' ? 0 : -68 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="pro2-root">
      <div className="ent-progress-bar" aria-hidden="true">
        <div ref={progressRef} className="ent-progress-fill" />
      </div>

      <Pro2Navbar
        activeSection={activeSection}
        scrolled={scrolled}
        onNavigate={navigateTo}
      />

      <main>
        <Pro2Hero onNavigate={navigateTo} />
        <Pro2About />
        <Pro2Expertise />
        <Pro2Projects onSelectProject={setSelectedProject} />
        <Pro2Experience />
      </main>

      <Pro2Contact onNotify={showToast} onNavigate={navigateTo} />

      <Suspense fallback={null}>
        <Pro2Modal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onContact={() => {
            setSelectedProject(null);
            window.setTimeout(() => navigateTo('p2-contact'), 120);
          }}
        />
      </Suspense>

      {toast && (
        <div className="ent-toast" role="status" aria-live="polite">
          <Check size={15} color="#60a5fa" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default Pro2App;
