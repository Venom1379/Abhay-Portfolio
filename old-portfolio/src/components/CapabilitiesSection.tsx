import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CAPABILITY_PILLARS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.cap-card-anim', {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="capabilities" className="section-block">
      <div className="container">
        <div className="section-kicker">
          <span>03 // Technical Skills</span>
        </div>
        <h2 className="section-title">Core Web Development &amp; Backend Skills.</h2>
        <p className="section-desc">
          Hands-on production skills across backend frameworks, frontend UI, relational and NoSQL
          databases, and workflow automation.
        </p>

        <div className="capabilities-grid">
          {CAPABILITY_PILLARS.map((pillar) => (
            <article key={pillar.id} className="capability-card cap-card-anim">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  marginBottom: 12,
                }}
              >
                <span className="font-mono" style={{ fontSize: 12, color: 'var(--accent-sky)' }}>
                  {pillar.index}
                </span>
                <span className="font-mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                  {pillar.microTag}
                </span>
              </div>

              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>{pillar.title}</h3>
              <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                {pillar.summary}
              </p>

              <div className="capability-skills-list">
                {pillar.skills.map((skill) => (
                  <div key={skill.name} className="capability-skill-item">
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{skill.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                      {skill.role}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
