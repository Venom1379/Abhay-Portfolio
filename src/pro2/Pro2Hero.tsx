import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Building2, FileText, Layers, Mail, ShieldCheck } from 'lucide-react';
import { ENT_PROFILE } from './pro2Data';

gsap.registerPlugin(ScrollTrigger);

interface Pro2HeroProps {
  onNavigate: (id: string) => void;
}

export function Pro2Hero({ onNavigate }: Pro2HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const visual = visualRef.current;
    if (!section || !visual) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.ent-hero-anim', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from(visual, {
        y: 34,
        opacity: 0,
        duration: 0.85,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.to(visual, {
        y: -28,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.75,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="p2-hero" className="ent-hero">
      <div className="ent-container">
        <div className="ent-hero-grid">
          <div>
            <div className="ent-role-bar ent-hero-anim">
              <Building2 size={14} color="#0052cc" />
              <span>{ENT_PROFILE.position}</span>
            </div>

            <p className="ent-hero-name ent-hero-anim">{ENT_PROFILE.name}</p>

            <h1 className="ent-hero-title ent-hero-anim">{ENT_PROFILE.headline}</h1>

            <p className="ent-hero-desc ent-hero-anim">{ENT_PROFILE.description}</p>

            <div className="ent-hero-actions ent-hero-anim">
              <button
                type="button"
                className="ent-btn ent-btn-primary"
                onClick={() => onNavigate('p2-projects')}
              >
                View Projects
                <ArrowRight size={16} />
              </button>

              <a href="/resume.html" className="ent-btn ent-btn-outline">
                <FileText size={15} />
                Download Resume
              </a>

              <button
                type="button"
                className="ent-btn ent-btn-navy"
                onClick={() => onNavigate('p2-contact')}
              >
                <Mail size={15} />
                Contact Me
              </button>
            </div>

            <div className="ent-hero-meta ent-hero-anim">
              <div>
                <div style={{ fontSize: 12, color: 'var(--ent-muted)', fontWeight: 600 }}>
                  EXPERIENCE
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ent-navy)' }}>
                  2.5+ Years Production
                </div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--ent-muted)', fontWeight: 600 }}>
                  CORE SPECIALTY
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ent-navy)' }}>
                  PHP, Laravel &amp; Node.js
                </div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--ent-muted)', fontWeight: 600 }}>
                  EDUCATION
                </div>
                <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--ent-navy)' }}>
                  MCA &amp; BCA
                </div>
              </div>
            </div>
          </div>

          <div ref={visualRef} className="ent-visual-wrap">
            <div className="ent-app-window">
              <div className="ent-window-bar">
                <span style={{ fontWeight: 600 }}>Enterprise Application &amp; Integration Suite</span>
                <span style={{ fontSize: 11, color: '#93c5fd', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <ShieldCheck size={13} />
                  Verified Production Stack
                </span>
              </div>

              <div className="ent-kpi-strip">
                <div className="ent-kpi-cell">
                  <div style={{ fontSize: 11, color: 'var(--ent-muted)', fontWeight: 600 }}>
                    BACKEND SYSTEMS
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ent-navy)', marginTop: 3 }}>
                    Laravel &amp; CI 4
                  </div>
                </div>
                <div className="ent-kpi-cell">
                  <div style={{ fontSize: 11, color: 'var(--ent-muted)', fontWeight: 600 }}>
                    INTEGRATIONS
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ent-navy)', marginTop: 3 }}>
                    REST &amp; OAuth 2.0
                  </div>
                </div>
                <div className="ent-kpi-cell">
                  <div style={{ fontSize: 11, color: 'var(--ent-muted)', fontWeight: 600 }}>
                    COMMERCE &amp; UI
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--ent-navy)', marginTop: 3 }}>
                    React &amp; Shopify
                  </div>
                </div>
              </div>

              <div className="ent-table-wrap">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                  }}
                >
                  <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--ent-navy)' }}>
                    Delivered Enterprise Modules
                  </span>
                  <Layers size={15} color="#0052cc" />
                </div>

                <div className="ent-table-row">
                  <span style={{ fontWeight: 600, color: 'var(--ent-navy)' }}>
                    TNCA Sports Administration
                  </span>
                  <span style={{ color: 'var(--ent-muted)' }}>CodeIgniter 4 &bull; MySQL</span>
                  <span className="ent-status-tag">Migrated</span>
                </div>

                <div className="ent-table-row">
                  <span style={{ fontWeight: 600, color: 'var(--ent-navy)' }}>
                    Reserve My Table Engine
                  </span>
                  <span style={{ color: 'var(--ent-muted)' }}>Laravel 10 &bull; Queues</span>
                  <span className="ent-status-tag">Active</span>
                </div>

                <div className="ent-table-row">
                  <span style={{ fontWeight: 600, color: 'var(--ent-navy)' }}>
                    Artist &amp; Theatre Systems
                  </span>
                  <span style={{ color: 'var(--ent-muted)' }}>Approval &amp; Waitlist</span>
                  <span className="ent-status-tag">Delivered</span>
                </div>

                <div className="ent-table-row">
                  <span style={{ fontWeight: 600, color: 'var(--ent-navy)' }}>
                    Shakebug &amp; Shopify Sync
                  </span>
                  <span style={{ color: 'var(--ent-muted)' }}>OAuth 2.0 &bull; Webhooks</span>
                  <span className="ent-status-tag">Connected</span>
                </div>
              </div>
            </div>

            <div className="ent-sub-panel">
              <div>
                <div style={{ fontSize: 11, color: '#93c5fd', fontWeight: 600 }}>DATABASE</div>
                <div style={{ fontSize: 13.5, fontWeight: 600, marginTop: 2 }}>
                  MySQL Stored Procs &amp; MongoDB
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: '#93c5fd', fontWeight: 600 }}>AUTOMATION</div>
                <div style={{ fontSize: 13.5, fontWeight: 600, marginTop: 2 }}>
                  n8n Workflows &amp; AI APIs
                </div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: '#93c5fd', fontWeight: 600 }}>INFRASTRUCTURE</div>
                <div style={{ fontSize: 13.5, fontWeight: 600, marginTop: 2 }}>
                  Nginx, Apache &amp; cPanel
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
