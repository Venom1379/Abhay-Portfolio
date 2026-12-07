import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Check, Github, Maximize2 } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
  onScrollToY: (y: number, targetEl?: HTMLElement | null) => void;
}

export function ProjectsSection({ onSelectProject, onScrollToY }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 961px)', () => {
      const getScrollAmount = () => Math.max(0, track.scrollWidth - window.innerWidth + 48);

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              PROJECTS.length - 1,
              Math.max(0, Math.round(self.progress * (PROJECTS.length - 1)))
            );
            setActiveIndex(idx);
          },
        },
      });

      stRef.current = tween.scrollTrigger ?? null;
    });

    return () => {
      stRef.current = null;
      mm.revert();
    };
  }, []);

  const jumpToSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, idx));
    setActiveIndex(clamped);

    if (window.innerWidth >= 961 && stRef.current) {
      const st = stRef.current;
      const ratio = PROJECTS.length > 1 ? clamped / (PROJECTS.length - 1) : 0;
      const targetY = st.start + (st.end - st.start) * ratio;
      onScrollToY(targetY);
      return;
    }

    const card = document.getElementById(`project-slide-${PROJECTS[clamped].id}`);
    if (card) {
      onScrollToY(0, card);
    }
  };

  return (
    <section ref={sectionRef} id="projects" className="projects-section">
      <div className="container">
        <div className="projects-top-bar">
          <div>
            <div className="section-kicker">
              <span>02 // Featured Case Studies</span>
            </div>
            <h2 className="section-title" style={{ marginBottom: 8 }}>
              Products Engineered in Production
            </h2>
            <p className="section-desc" style={{ fontSize: 15 }}>
              Scroll to move horizontally across verified platforms—each pairing visual browser
              mockups with business context and architectural execution.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => jumpToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
            >
              <ArrowLeft size={14} />
              Prev
            </button>
            <span
              className="font-mono"
              style={{ fontSize: 12, color: 'var(--accent-sky)', minWidth: 58, textAlign: 'center' }}
            >
              0{activeIndex + 1} / 0{PROJECTS.length}
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => jumpToSlide(activeIndex + 1)}
              disabled={activeIndex === PROJECTS.length - 1}
              aria-label="Next project"
            >
              Next
              <ArrowRight size={14} />
            </button>
          </div>
        </div>

        <nav className="projects-jump-bar" aria-label="Jump to project">
          {PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              className={`jump-chip ${activeIndex === idx ? 'active' : ''}`}
              onClick={() => jumpToSlide(idx)}
            >
              {project.index} &middot; {project.name.split('(')[0].trim()}
            </button>
          ))}
        </nav>
      </div>

      <div className="projects-viewport">
        <div ref={trackRef} className="projects-track">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              id={`project-slide-${project.id}`}
              className="project-showcase-slide"
            >
              <div>
                <div className="mockup-composition">
                  <div className="mockup-browser">
                    <div className="chrome-bar">
                      <div className="chrome-dots">
                        <span style={{ background: '#ef4444' }} />
                        <span style={{ background: '#f59e0b' }} />
                        <span style={{ background: '#10b981' }} />
                      </div>
                      <div className="chrome-url">{project.browserUrl}</div>
                    </div>
                    <div className="mockup-screen">
                      <img src={project.image} alt={project.name} loading="lazy" />
                    </div>
                  </div>

                  <div className="mockup-floating-module">
                    <div>
                      <div
                        className="font-mono"
                        style={{ fontSize: 10.5, color: 'var(--accent-sky)', marginBottom: 2 }}
                      >
                        {project.uiModuleLabel}
                      </div>
                      <div className="font-mono" style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>
                        {project.endpointHint}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 14 }}>
                      {project.uiModuleMetrics.map((m) => (
                        <div key={m.label} style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>{m.label}</div>
                          <div style={{ fontSize: 12.5, fontWeight: 700 }}>{m.value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="focus-pill"
                      style={{ fontSize: 11.5, padding: '4px 10px' }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div
                  className="font-mono"
                  style={{ fontSize: 11.5, color: 'var(--accent-sky)', marginBottom: 6 }}
                >
                  {project.index} // {project.category}
                </div>

                <h3 style={{ fontSize: 24, fontWeight: 700, marginBottom: 14 }}>{project.name}</h3>

                <div className="story-card">
                  <div className="story-label">Business Problem</div>
                  <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {project.businessProblem}
                  </p>
                </div>

                <div className="story-card">
                  <div className="story-label">Product &amp; System Solution</div>
                  <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {project.technicalSolution}
                  </p>
                </div>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6, margin: '12px 0 18px' }}>
                  {project.keyFeatures.map((feat) => (
                    <li
                      key={feat}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: 8,
                        fontSize: 13,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      <Check
                        size={14}
                        color="var(--accent-sky)"
                        style={{ flexShrink: 0, marginTop: 3 }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onSelectProject(project)}
                  >
                    <Maximize2 size={13} />
                    Explore Case Study
                  </button>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      <Github size={13} />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
