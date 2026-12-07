import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (id: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        padding: '34px 0',
        background: 'var(--bg-surface)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>
            {PROFILE.name}{' '}
            <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>
              &mdash; {PROFILE.concept}
            </span>
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 4 }}>
            &copy; {year} {PROFILE.name}. {PROFILE.location}.
          </div>
        </div>

        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 18, fontSize: 13.5 }} aria-label="Footer navigation">
          {[
            { id: 'hero', label: 'Overview' },
            { id: 'architecture', label: 'Architecture' },
            { id: 'projects', label: 'Case Studies' },
            { id: 'capabilities', label: 'Capabilities' },
            { id: 'experience', label: 'Experience' },
            { id: 'contact', label: 'Contact' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                fontWeight: 500,
              }}
            >
              {item.label}
            </button>
          ))}
          <a href="/resume.html" style={{ color: 'var(--accent-sky)', fontWeight: 600 }}>
            Resume
          </a>
        </nav>
      </div>
    </footer>
  );
}
