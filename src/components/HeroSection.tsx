import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  CheckCircle2,
  Database,
  FileText,
  Layers,
  Mail,
  Webhook,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const compositionRef = useRef<HTMLDivElement>(null);
  const browserLayerRef = useRef<HTMLDivElement>(null);
  const apiLayerRef = useRef<HTMLDivElement>(null);
  const dbLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from([browserLayerRef.current, apiLayerRef.current, dbLayerRef.current], {
        y: 42,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        delay: 0.2,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Scroll-controlled layered separation on scroll
      if (browserLayerRef.current && apiLayerRef.current && dbLayerRef.current) {
        gsap.to(browserLayerRef.current, {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
        gsap.to(apiLayerRef.current, {
          y: -70,
          x: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
        gsap.to(dbLayerRef.current, {
          y: -85,
          x: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.75,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!compositionRef.current || window.innerWidth < 1040) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -6;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 7;
    compositionRef.current.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const handleMouseLeave = () => {
    if (!compositionRef.current) return;
    compositionRef.current.style.transform = 'rotateX(0deg) rotateY(0deg)';
  };

  return (
    <section ref={sectionRef} id="hero" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-eyebrow hero-reveal">
              <span className="live-dot" />
              <span>
                {PROFILE.concept} &bull; {PROFILE.role}
              </span>
            </div>

            <div className="hero-mask">
              <h1 className="hero-headline hero-reveal">
                {PROFILE.headlineTop}
                <br />
                <span className="hero-headline-muted">{PROFILE.headlineBottom}</span>
              </h1>
            </div>

            <p className="hero-intro hero-reveal">{PROFILE.introduction}</p>

            <div className="hero-cta-row hero-reveal">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigate('projects')}
              >
                Explore Case Studies
                <ArrowRight size={16} />
              </button>

              <a href="/resume.html" className="btn btn-secondary">
                <FileText size={15} />
                Download Resume
              </a>

              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onNavigate('contact')}
              >
                <Mail size={15} />
                Contact
              </button>
            </div>

            <div className="hero-focus-strip hero-reveal" aria-label="Core capabilities">
              {PROFILE.coreFocus.map((item) => (
                <span key={item} className="focus-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div
            className="product-stage"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div ref={compositionRef} className="product-composition">
              <svg
                className="stage-connectors"
                viewBox="0 0 600 470"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path className="connector-path" d="M 420 95 C 360 140, 320 180, 260 220" />
                <path className="connector-path" d="M 190 340 C 240 295, 310 270, 390 250" />
              </svg>

              {/* Layer 1: Application Browser Interface */}
              <div ref={browserLayerRef} className="layer-browser">
                <div className="chrome-bar">
                  <div className="chrome-dots">
                    <span style={{ background: '#ef4444' }} />
                    <span style={{ background: '#f59e0b' }} />
                    <span style={{ background: '#10b981' }} />
                  </div>
                  <div className="chrome-url">app.product-architecture.io / overview</div>
                  <span className="font-mono" style={{ fontSize: 10.5, color: 'var(--accent-emerald)' }}>
                    LIVE
                  </span>
                </div>

                <div className="dashboard-preview-body">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: 12,
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>
                        Operations &amp; Booking Console
                      </div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
                        Unified web storefront, approval workflow &amp; queue dispatch
                      </div>
                    </div>
                    <Layers size={16} color="var(--accent-sky)" />
                  </div>

                  <div className="dashboard-kpi-row">
                    <div className="kpi-tile">
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Applications</div>
                      <div style={{ fontWeight: 700, fontSize: 14, marginTop: 2 }}>
                        Web &amp; SaaS
                      </div>
                    </div>
                    <div className="kpi-tile">
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Architecture</div>
                      <div style={{ fontWeight: 700, fontSize: 14, marginTop: 2 }}>
                        Laravel / Node
                      </div>
                    </div>
                    <div className="kpi-tile">
                      <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Commerce</div>
                      <div style={{ fontWeight: 700, fontSize: 14, marginTop: 2 }}>
                        Shopify Liquid
                      </div>
                    </div>
                  </div>

                  <div className="dashboard-rows">
                    <div className="dash-row">
                      <span>Artist Registration &amp; Approval</span>
                      <span
                        className="font-mono"
                        style={{ fontSize: 11, color: 'var(--accent-emerald)' }}
                      >
                        Approved &rarr; Notified
                      </span>
                    </div>
                    <div className="dash-row">
                      <span>Theatre Seat Capacity &amp; Waitlist</span>
                      <span
                        className="font-mono"
                        style={{ fontSize: 11, color: 'var(--accent-sky)' }}
                      >
                        Locked TX &bull; Queued
                      </span>
                    </div>
                    <div className="dash-row">
                      <span>Shopify Order &amp; Warehouse Sync</span>
                      <span
                        className="font-mono"
                        style={{ fontSize: 11, color: 'var(--accent)' }}
                      >
                        Webhook &rarr; n8n
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Layer 2: Connected API & Webhook Gateway */}
              <div ref={apiLayerRef} className="layer-api-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 8,
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 7,
                      fontSize: 12.5,
                      fontWeight: 700,
                    }}
                  >
                    <Webhook size={15} color="var(--accent-sky)" />
                    API &amp; Webhook Gateway
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      fontSize: 11,
                      color: 'var(--accent-emerald)',
                    }}
                  >
                    <CheckCircle2 size={12} />
                    200 OK
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Connects REST endpoints, OAuth 2.0 integrations (Slack, Jira, Monday), and
                  Stripe/Razorpay payment webhooks.
                </div>
                <div
                  className="font-mono"
                  style={{
                    marginTop: 9,
                    padding: '6px 9px',
                    borderRadius: 7,
                    background: 'var(--bg-page)',
                    border: '1px solid var(--border-subtle)',
                    fontSize: 11,
                    color: 'var(--accent-sky)',
                  }}
                >
                  POST /api/v1/reservations &rarr; queued
                </div>
              </div>

              {/* Layer 3: Database & Stored Procedure Engine */}
              <div ref={dbLayerRef} className="layer-db-card">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 7,
                    fontSize: 12.5,
                    fontWeight: 700,
                    marginBottom: 6,
                  }}
                >
                  <Database size={15} color="#818cf8" />
                  <span>Data &amp; Queues</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  MySQL stored procedures, MongoDB schemas &amp; Laravel background jobs.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
