import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Check, FileText, GraduationCap } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const railFill = railFillRef.current;
    if (!section || !railFill) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      railFill.style.transform = 'scaleY(1)';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        railFill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-track',
            start: 'top 72%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.timeline-entry-anim', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.timeline-track',
          start: 'top 78%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="section-block">
      <div className="container">
        <div className="experience-split">
          <div className="experience-sticky">
            <div className="section-kicker">
              <span>04 // Experience &amp; Education</span>
            </div>
            <h2 className="section-title">Verified journey &amp; academic foundation.</h2>
            <p className="section-desc" style={{ marginBottom: 24 }}>
              2.5+ years of production engineering across Laravel, CodeIgniter 4, Node.js, Shopify,
              and n8n automation—grounded in MCA and BCA computer application degrees.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a href="/resume.html" className="btn btn-primary btn-sm">
                <FileText size={14} />
                Download Resume (With Link)
              </a>
              <a href="/resume2.html" className="btn btn-secondary btn-sm">
                <FileText size={14} />
                No-Link Version
              </a>
            </div>
          </div>

          <div className="timeline-track">
            <div className="timeline-line" aria-hidden="true">
              <div ref={railFillRef} className="timeline-line-fill" />
            </div>

            {EXPERIENCE.map((item) => {
              const isWork = item.type === 'work';
              return (
                <article key={item.id} className="timeline-entry timeline-entry-anim">
                  <span className="timeline-marker" aria-hidden="true" />

                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 10,
                      marginBottom: 8,
                    }}
                  >
                    <span
                      className="font-mono"
                      style={{ fontSize: 12, color: 'var(--accent-sky)', fontWeight: 500 }}
                    >
                      {item.duration}
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 11,
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {isWork ? <Briefcase size={13} /> : <GraduationCap size={14} />}
                      {isWork ? 'Work Experience' : 'Education'}
                    </span>
                  </div>

                  <h3 style={{ fontSize: 20, fontWeight: 700 }}>{item.role}</h3>
                  <div
                    style={{
                      fontSize: 14.5,
                      color: 'var(--accent-sky)',
                      fontWeight: 600,
                      marginBottom: 10,
                    }}
                  >
                    {item.organization} &bull; {item.location}
                  </div>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: 12 }}>
                    {item.summary}
                  </p>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
                    {item.responsibilities.map((resp) => (
                      <li
                        key={resp}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 8,
                          fontSize: 13.5,
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <Check
                          size={14}
                          color="var(--accent-sky)"
                          style={{ flexShrink: 0, marginTop: 4 }}
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="focus-pill"
                        style={{ fontSize: 11.5, padding: '4px 10px' }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
