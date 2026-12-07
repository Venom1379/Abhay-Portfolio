import { useState } from 'react';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  scrolled: boolean;
  onNavigate: (id: string) => void;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'projects', label: 'Case Studies' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, scrolled, onNavigate }: NavbarProps) {
  const [open, setOpen] = useState(false);

  const go = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header className={`site-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="nav-row">
          <button
            type="button"
            className="nav-brand"
            onClick={() => go('hero')}
            aria-label="Back to top"
          >
            <span className="nav-mark">{PROFILE.initials}</span>
            <span>{PROFILE.name}</span>
          </button>

          <ul className="nav-links">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`nav-link-btn ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => go(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a href="/resume.html" className="btn btn-secondary btn-sm nav-desktop-cta">
              <FileText size={14} />
              Resume
            </a>
            <button
              type="button"
              className="btn btn-primary btn-sm nav-desktop-cta"
              onClick={() => go('contact')}
            >
              Let&apos;s Talk
              <ArrowUpRight size={14} />
            </button>

            <button
              type="button"
              className="mobile-toggle"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle Menu"
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="mobile-drawer">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link-btn ${activeSection === item.id ? 'active' : ''}`}
                style={{ textAlign: 'left' }}
                onClick={() => go(item.id)}
              >
                {item.label}
              </button>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
              <a href="/resume.html" className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                <FileText size={14} />
                Resume
              </a>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ flex: 1 }}
                onClick={() => go('contact')}
              >
                Let&apos;s Talk
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
