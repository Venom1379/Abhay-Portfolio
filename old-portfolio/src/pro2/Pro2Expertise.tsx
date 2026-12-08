import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ENT_EXPERTISE } from './pro2Data';

gsap.registerPlugin(ScrollTrigger);

export function Pro2Expertise() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.ent-exp-box-anim', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="p2-expertise" className="ent-section">
      <div className="ent-container">
        <div className="ent-kicker">02 // Technical Expertise</div>
        <h2 className="ent-heading">Core engineering stack &amp; platforms.</h2>
        <p className="ent-lead">
          Production-proven technologies organized across backend services, frontend interfaces,
          relational/NoSQL databases, API integrations, and enterprise delivery tools.
        </p>

        <div className="ent-expertise-grid">
          {ENT_EXPERTISE.map((cat) => (
            <article key={cat.id} className="ent-exp-box ent-exp-box-anim">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 10,
                }}
              >
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ent-blue)' }}>
                  {cat.index} &mdash; {cat.domain}
                </span>
              </div>

              <h3 style={{ fontSize: 21, fontWeight: 700, color: 'var(--ent-navy)', marginBottom: 8 }}>
                {cat.title}
              </h3>

              <p style={{ fontSize: 14, color: 'var(--ent-body)', lineHeight: 1.6 }}>
                {cat.description}
              </p>

              <div className="ent-tech-tags">
                {cat.technologies.map((tech) => (
                  <span key={tech} className="ent-tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
