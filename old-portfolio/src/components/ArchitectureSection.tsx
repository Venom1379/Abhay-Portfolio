import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Layers } from 'lucide-react';
import { PRODUCT_FLOWS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function ArchitectureSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState(PRODUCT_FLOWS[0].id);

  const activeFlow = PRODUCT_FLOWS.find((f) => f.id === activeId) || PRODUCT_FLOWS[0];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.arch-stage-anim', {
        y: 30,
        opacity: 0,
        duration: 0.75,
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

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.flow-node-anim', {
        y: 16,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [activeId]);

  return (
    <section ref={sectionRef} id="architecture" className="section-block">
      <div className="container">
        <div className="arch-stage-anim">
          <div className="section-kicker">
            <Layers size={14} />
            <span>01 // Engineering Workflow</span>
          </div>
          <h2 className="section-title">How I connect UI, APIs &amp; databases.</h2>
          <p className="section-desc">
            Across production teams, I build full-stack modules that link responsive interfaces
            with validated backend controllers, relational databases, and background workflows.
          </p>
        </div>

        <div className="flow-selector arch-stage-anim" role="tablist" aria-label="Product system flows">
          {PRODUCT_FLOWS.map((flow) => (
            <button
              key={flow.id}
              type="button"
              role="tab"
              aria-selected={flow.id === activeFlow.id}
              className={`flow-pill-btn ${flow.id === activeFlow.id ? 'active' : ''}`}
              onClick={() => setActiveId(flow.id)}
            >
              {flow.index} &middot; {flow.label}
            </button>
          ))}
        </div>

        <div className="architecture-canvas arch-stage-anim">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div>
              <h3 style={{ fontSize: 23, fontWeight: 700 }}>{activeFlow.title}</h3>
              <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', marginTop: 6, maxWidth: 680 }}>
                {activeFlow.description}
              </p>
            </div>
            <span
              className="font-mono"
              style={{
                fontSize: 11.5,
                padding: '6px 12px',
                borderRadius: 999,
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--accent-sky)',
              }}
            >
              {activeFlow.endpointHint}
            </span>
          </div>

          <div className="arch-nodes-row">
            {activeFlow.layers.map((layer, idx) => (
              <div key={layer.name} className="arch-node-card flow-node-anim">
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 12,
                  }}
                >
                  <span
                    className="font-mono"
                    style={{ fontSize: 11, color: 'var(--text-muted)' }}
                  >
                    0{idx + 1} // {layer.stage}
                  </span>
                  <span
                    className="font-mono"
                    style={{ fontSize: 10.5, color: 'var(--accent-emerald)' }}
                  >
                    {layer.status}
                  </span>
                </div>
                <h4 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>{layer.name}</h4>
                <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
