import { useEffect, useState } from 'react';
import { Check, ExternalLink, Mail, Puzzle, X } from 'lucide-react';
import type { EnterpriseProject } from './pro2Data';

interface Pro2ModalProps {
  project: EnterpriseProject | null;
  onClose: () => void;
  onContact: () => void;
}

export function Pro2Modal({ project, onClose, onContact }: Pro2ModalProps) {
  const [activeShotIdx, setActiveShotIdx] = useState(0);

  useEffect(() => {
    setActiveShotIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const shots =
    project.screenshots && project.screenshots.length > 0
      ? project.screenshots
      : [{ label: 'Live Preview', image: project.image, sourceUrl: project.liveUrl }];
  const currentShot = shots[Math.min(activeShotIdx, shots.length - 1)];

  return (
    <div
      className="ent-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <div className="ent-modal-dialog">
        <div className="ent-mockup-bar" style={{ padding: '11px 16px' }}>
          <a
            href={currentShot.sourceUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              color: '#e2e8f0',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              textDecoration: 'none',
            }}
          >
            <span>{currentShot.sourceUrl.replace(/^https?:\/\//, '')}</span>
            <ExternalLink size={12} />
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.25)',
              color: '#ffffff',
              borderRadius: 4,
              padding: '4px 8px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <X size={15} />
          </button>
        </div>

        <div style={{ height: 290, overflow: 'hidden', background: '#f8fafc' }}>
          <img
            src={currentShot.image}
            alt={`${project.name} — ${currentShot.label}`}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }}
          />
        </div>

        {shots.length > 1 && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              padding: '10px 28px',
              background: 'var(--ent-surface)',
              borderTop: '1px solid var(--ent-border)',
              borderBottom: '1px solid var(--ent-border)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {shots.map((shot, idx) => (
                <button
                  key={shot.label}
                  type="button"
                  onClick={() => setActiveShotIdx(idx)}
                  className={`ent-shot-tab ${activeShotIdx === idx ? 'active' : ''}`}
                >
                  {shot.label}
                </button>
              ))}
            </div>
            <a
              href={currentShot.sourceUrl}
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: 12,
                fontWeight: 600,
                color: 'var(--ent-blue)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              Open URL
              <ExternalLink size={12} />
            </a>
          </div>
        )}

        <div style={{ padding: '26px 28px 30px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ent-blue)', marginBottom: 4 }}>
            {project.index} &mdash; {project.sector}
          </div>
          <h3 style={{ fontSize: 25, fontWeight: 700, color: 'var(--ent-navy)', marginBottom: 12 }}>
            {project.name}
          </h3>
          <p style={{ fontSize: 15, color: 'var(--ent-body)', lineHeight: 1.7, marginBottom: 18 }}>
            {project.overview}
          </p>

          <div className="ent-detail-box">
            <div className="ent-detail-label">Project Context</div>
            <p style={{ fontSize: 14, color: 'var(--ent-body)', lineHeight: 1.6 }}>
              {project.businessRequirements}
            </p>
          </div>

          <div className="ent-detail-box" style={{ marginBottom: 16 }}>
            <div className="ent-detail-label">Technical Implementation</div>
            <p style={{ fontSize: 14, color: 'var(--ent-body)', lineHeight: 1.6 }}>
              {project.technicalImplementation}
            </p>
          </div>

          <div className="ent-detail-label" style={{ marginBottom: 8 }}>
            My Role &amp; Responsibilities
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 18 }}>
            {project.responsibilities.map((item) => (
              <li
                key={item}
                style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13.8, color: 'var(--ent-body)' }}
              >
                <Check size={15} color="#0052cc" style={{ flexShrink: 0, marginTop: 4 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="ent-detail-label" style={{ marginBottom: 8 }}>
            Key Functionality
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 18 }}>
            {project.keyFunctionality.map((item) => (
              <li
                key={item}
                style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13.8, color: 'var(--ent-body)' }}
              >
                <Check size={15} color="#047857" style={{ flexShrink: 0, marginTop: 4 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="ent-tech-tags" style={{ marginBottom: 22 }}>
            {project.technologies.map((tech) => (
              <span key={tech} className="ent-tech-tag">
                {tech}
              </span>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="ent-btn ent-btn-primary ent-btn-sm"
            >
              <ExternalLink size={14} />
              Visit Live Site
            </a>
            {project.extensionUrl && (
              <a
                href={project.extensionUrl}
                target="_blank"
                rel="noreferrer"
                className="ent-btn ent-btn-outline ent-btn-sm"
              >
                <Puzzle size={14} />
                Chrome Extension
              </a>
            )}
            <button type="button" className="ent-btn ent-btn-navy ent-btn-sm" onClick={onContact}>
              <Mail size={14} />
              Contact for Role
            </button>
            <button
              type="button"
              className="ent-btn ent-btn-outline ent-btn-sm"
              style={{ marginLeft: 'auto' }}
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
