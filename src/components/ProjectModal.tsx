import { useEffect } from 'react';
import { Check, Github, Mail, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onDiscuss: () => void;
}

export function ProjectModal({ project, onClose, onDiscuss }: ProjectModalProps) {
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
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <div className="modal-dialog">
        <div className="chrome-bar" style={{ justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
            <div className="chrome-dots">
              <span style={{ background: '#ef4444' }} />
              <span style={{ background: '#f59e0b' }} />
              <span style={{ background: '#10b981' }} />
            </div>
            <div className="chrome-url">{project.browserUrl}</div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="btn btn-ghost btn-sm"
            style={{ padding: '4px 9px' }}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ height: 240, overflow: 'hidden', borderBottom: '1px solid var(--border-subtle)' }}>
          <img
            src={project.image}
            alt={project.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div style={{ padding: '26px 28px 30px' }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 10,
              marginBottom: 6,
            }}
          >
            <span className="font-mono" style={{ fontSize: 12, color: 'var(--accent-sky)' }}>
              {project.index} // {project.category}
            </span>
            <span className="font-mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
              {project.endpointHint}
            </span>
          </div>

          <h3 style={{ fontSize: 25, fontWeight: 700, marginBottom: 16 }}>{project.name}</h3>

          <div className="story-card">
            <div className="story-label">Business Problem</div>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {project.businessProblem}
            </p>
          </div>

          <div className="story-card">
            <div className="story-label">Technical Solution</div>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {project.technicalSolution}
            </p>
          </div>

          <div className="story-card" style={{ marginBottom: 18 }}>
            <div className="story-label">My Contribution</div>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {project.contribution}
            </p>
          </div>

          <div className="story-label" style={{ marginBottom: 8 }}>
            Key Product Capabilities
          </div>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 20 }}>
            {project.keyFeatures.map((item) => (
              <li
                key={item}
                style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13.8, color: 'var(--text-secondary)' }}
              >
                <Check size={14} color="var(--accent-sky)" style={{ flexShrink: 0, marginTop: 4 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="story-label" style={{ marginBottom: 8 }}>
            Technology Stack
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 24 }}>
            {project.technologies.map((tech) => (
              <span key={tech} className="focus-pill">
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
                className="btn btn-secondary btn-sm"
              >
                <Github size={14} />
                GitHub Profile
              </a>
            )}
            <button type="button" className="btn btn-primary btn-sm" onClick={onDiscuss}>
              <Mail size={14} />
              Discuss Similar Product
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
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
