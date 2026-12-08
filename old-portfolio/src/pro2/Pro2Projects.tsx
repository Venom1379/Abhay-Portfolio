import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, ExternalLink, LayoutGrid, Puzzle } from 'lucide-react';
import { ENT_PROJECTS, type EnterpriseProject } from './pro2Data';
import { navigateToPath } from '../utils/navigation';

gsap.registerPlugin(ScrollTrigger);

interface Pro2ProjectsProps {
  onSelectProject: (project: EnterpriseProject) => void;
}

const FEATURED_ENT_PROJECTS = ENT_PROJECTS.filter((p) => p.featured);

export function Pro2Projects({ onSelectProject }: Pro2ProjectsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray<HTMLElement>('.ent-proj-anim');
      rows.forEach((row) => {
        gsap.from(row, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 82%',
            once: true,
          },
        });

        const img = row.querySelector<HTMLElement>('.ent-mockup-img');
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -8 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="p2-projects" className="ent-section ent-section-alt">
      <div className="ent-container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 18,
          }}
        >
          <div>
            <div className="ent-kicker">03 // Projects I Worked On</div>
            <h2 className="ent-heading">Production Projects &amp; Engineering Contributions</h2>
            <p className="ent-lead">
              Showing {FEATURED_ENT_PROJECTS.length} featured projects from {ENT_PROJECTS.length}{' '}
              production applications I built and maintained—covering requirements, live
              screenshots, and my technical contributions.
            </p>
          </div>

          <a
            href="/pro-2/projects"
            onClick={(e) => {
              e.preventDefault();
              navigateToPath('/pro-2/projects');
            }}
            className="ent-btn ent-btn-primary"
          >
            <LayoutGrid size={15} />
            View All {ENT_PROJECTS.length} Projects
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="ent-projects-stack">
          {FEATURED_ENT_PROJECTS.map((project, idx) => {
            const isAlt = idx % 2 === 1;
            return (
              <article
                key={project.id}
                className={`ent-project-row ent-proj-anim ${isAlt ? 'is-alt' : ''}`}
              >
                <div className="ent-proj-visual">
                  <div className="ent-mockup">
                    <div className="ent-mockup-bar">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: '#cbd5e1', display: 'inline-flex', alignItems: 'center', gap: 5 }}
                      >
                        <span>{project.urlLabel}</span>
                        <ExternalLink size={11} />
                      </a>
                      <span style={{ color: '#93c5fd', fontWeight: 600 }}>{project.index}</span>
                    </div>
                    <div className="ent-mockup-screen">
                      <img
                        src={project.image}
                        alt={project.name}
                        loading="lazy"
                        className="ent-mockup-img"
                        style={{ objectPosition: 'top center' }}
                      />
                    </div>
                  </div>

                  <div className="ent-tech-tags" style={{ marginTop: 14 }}>
                    {project.technologies.map((tech) => (
                      <span key={tech} className="ent-tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="ent-proj-body">
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ent-blue)', marginBottom: 4 }}>
                    {project.index} &mdash; {project.sector}
                  </div>

                  <h3 style={{ fontSize: 24, fontWeight: 700, color: 'var(--ent-navy)', marginBottom: 10 }}>
                    {project.name}
                  </h3>

                  <p style={{ fontSize: 14.5, color: 'var(--ent-body)', lineHeight: 1.65, marginBottom: 14 }}>
                    {project.overview}
                  </p>

                  <div className="ent-detail-box">
                    <div className="ent-detail-label">Project Context</div>
                    <p style={{ fontSize: 13.5, color: 'var(--ent-body)', lineHeight: 1.55 }}>
                      {project.businessRequirements}
                    </p>
                  </div>

                  <div className="ent-detail-box">
                    <div className="ent-detail-label">Technical Implementation</div>
                    <p style={{ fontSize: 13.5, color: 'var(--ent-body)', lineHeight: 1.55 }}>
                      {project.technicalImplementation}
                    </p>
                  </div>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6, margin: '12px 0 18px' }}>
                    {project.keyFunctionality.map((feat) => (
                      <li
                        key={feat}
                        style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13.5, color: 'var(--ent-body)' }}
                      >
                        <Check size={15} color="#0052cc" style={{ flexShrink: 0, marginTop: 4 }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <button
                      type="button"
                      className="ent-btn ent-btn-primary ent-btn-sm"
                      onClick={() => onSelectProject(project)}
                    >
                      {project.screenshots && project.screenshots.length > 1
                        ? `Project Details (${project.screenshots.length} Shots)`
                        : 'Project Details'}
                      <ArrowUpRight size={14} />
                    </button>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="ent-btn ent-btn-outline ent-btn-sm"
                    >
                      <ExternalLink size={14} />
                      Live Site
                    </a>

                    {project.extensionUrl && (
                      <a
                        href={project.extensionUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="ent-btn ent-btn-outline ent-btn-sm"
                      >
                        <Puzzle size={14} />
                        Extension
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="ent-more-banner">
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ent-blue)', letterSpacing: '0.06em' }}>
              FULL ENTERPRISE ARCHIVE &bull; +{ENT_PROJECTS.length - FEATURED_ENT_PROJECTS.length} MORE PROJECTS
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--ent-navy)', marginTop: 4 }}>
              Explore All {ENT_PROJECTS.length} Delivered Applications, Storefronts &amp; Portals
            </h3>
          </div>
          <a
            href="/pro-2/projects"
            onClick={(e) => {
              e.preventDefault();
              navigateToPath('/pro-2/projects');
            }}
            className="ent-btn ent-btn-navy"
          >
            <LayoutGrid size={15} />
            More Projects ({ENT_PROJECTS.length})
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
