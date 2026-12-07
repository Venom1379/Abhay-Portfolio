import { useEffect } from 'react';
import { Check, Github, Mail, X } from 'lucide-react';
import type { EnterpriseProject } from './pro2Data';

interface Pro2ModalProps {
  project: EnterpriseProject | null;
  onClose: () => void;
  onContact: () => void;
}

export function Pro2Modal({ project, onClose, onContact }: Pro2ModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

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
          <span>{project.urlLabel}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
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

        <div style={{ height: 240, overflow: 'hidden' }}>
          <img
            src={project.image}
            alt={project.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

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
            <div className="ent-detail-label">Business Requirements</div>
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
            My Responsibilities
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
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="ent-btn ent-btn-outline ent-btn-sm"
              >
                <Github size={14} />
                GitHub
              </a>
            )}
            <button type="button" className="ent-btn ent-btn-primary ent-btn-sm" onClick={onContact}>
              <Mail size={14} />
              Discuss This Project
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
