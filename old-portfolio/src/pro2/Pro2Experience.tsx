import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Check, GraduationCap } from 'lucide-react';
import { ENT_EXPERIENCE } from './pro2Data';

gsap.registerPlugin(ScrollTrigger);

export function Pro2Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const fill = fillRef.current;
    if (!section || !fill) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      fill.style.transform = 'scaleY(1)';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ent-timeline',
            start: 'top 74%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );

      gsap.from('.ent-timeline-anim', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.ent-timeline',
          start: 'top 78%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="p2-experience" className="ent-section">
      <div className="ent-container">
        <div className="ent-kicker">04 // Experience &amp; Education</div>
        <h2 className="ent-heading">Corporate Experience &amp; Academic Credentials</h2>
        <p className="ent-lead">
          Verified career timeline across web application development, backend modernization, and
          postgraduate computer application studies.
        </p>

        <div className="ent-timeline">
          <div className="ent-timeline-rail" aria-hidden="true">
            <div ref={fillRef} className="ent-timeline-fill" />
          </div>

          {ENT_EXPERIENCE.map((item) => {
            const isWork = item.type === 'work';
            return (
              <article key={item.id} className="ent-timeline-card ent-timeline-anim">
                <span className="ent-timeline-dot" aria-hidden="true" />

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
                  <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--ent-blue)' }}>
                    {item.duration}
                  </span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 12,
                      fontWeight: 600,
                      color: 'var(--ent-muted)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {isWork ? <Briefcase size={13} /> : <GraduationCap size={14} />}
                    {isWork ? 'Work Experience' : 'Education'}
                  </span>
                </div>

                <h3 style={{ fontSize: 21, fontWeight: 700, color: 'var(--ent-navy)' }}>
                  {item.role}
                </h3>
                <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--ent-blue)', marginBottom: 10 }}>
                  {item.organization} &bull; {item.location}
                </div>
                <p style={{ fontSize: 14.5, color: 'var(--ent-body)', lineHeight: 1.65, marginBottom: 12 }}>
                  {item.summary}
                </p>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 14 }}>
                  {item.responsibilities.map((resp) => (
                    <li
                      key={resp}
                      style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 14, color: 'var(--ent-body)' }}
                    >
                      <Check size={15} color="#0052cc" style={{ flexShrink: 0, marginTop: 4 }} />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>

                <div className="ent-tech-tags" style={{ marginTop: 8 }}>
                  {item.technologies.map((tech) => (
                    <span key={tech} className="ent-tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
