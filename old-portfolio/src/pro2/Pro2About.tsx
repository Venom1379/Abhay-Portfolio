import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ENT_OVERVIEW } from './pro2Data';

gsap.registerPlugin(ScrollTrigger);

export function Pro2About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.ent-overview-anim', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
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
    <section ref={sectionRef} id="p2-overview" className="ent-section ent-section-alt">
      <div className="ent-container">
        <div className="ent-kicker ent-overview-anim">01 // Professional Overview</div>
        <h2 className="ent-heading ent-overview-anim">
          Structured software engineering for business-critical applications.
        </h2>

        <div className="ent-overview-grid">
          <div className="ent-overview-anim">
            <p
              style={{
                fontSize: 17.5,
                fontWeight: 500,
                color: 'var(--ent-navy)',
                lineHeight: 1.7,
                marginBottom: 18,
              }}
            >
              {ENT_OVERVIEW.lead}
            </p>
            <p style={{ fontSize: 15.5, color: 'var(--ent-body)', lineHeight: 1.75 }}>
              {ENT_OVERVIEW.body}
            </p>
          </div>

          <div className="ent-pillar-list">
            {ENT_OVERVIEW.pillars.map((pillar) => (
              <div key={pillar.title} className="ent-pillar-item ent-overview-anim">
                <div style={{ fontWeight: 700, fontSize: 15.5, color: 'var(--ent-navy)', marginBottom: 4 }}>
                  {pillar.title}
                </div>
                <div style={{ fontSize: 14, color: 'var(--ent-body)', lineHeight: 1.6 }}>
                  {pillar.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
