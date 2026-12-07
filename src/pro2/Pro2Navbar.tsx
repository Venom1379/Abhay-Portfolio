import { useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { ENT_PROFILE } from './pro2Data';

interface Pro2NavbarProps {
  activeSection: string;
  scrolled: boolean;
  onNavigate: (id: string) => void;
}

const LINKS = [
  { id: 'p2-overview', label: 'Overview' },
  { id: 'p2-expertise', label: 'Expertise' },
  { id: 'p2-projects', label: 'Projects' },
  { id: 'p2-experience', label: 'Experience' },
  { id: 'p2-contact', label: 'Contact' },
];

export function Pro2Navbar({ activeSection, scrolled, onNavigate }: Pro2NavbarProps) {
  const [open, setOpen] = useState(false);

  const go = (id: string) => {
    setOpen(false);
    onNavigate(id);
  };

  return (
    <header className={`ent-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="ent-container">
        <div className="ent-nav-row">
          <button
            type="button"
            className="ent-brand"
            onClick={() => go('p2-hero')}
            aria-label="Scroll to top"
          >
            <span className="ent-brand-mark">{ENT_PROFILE.initials}</span>
            <span>{ENT_PROFILE.name}</span>
          </button>

          <ul className="ent-nav-links">
            {LINKS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`ent-nav-link ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => go(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="ent-nav-actions">
            <a href="/resume.html" className="ent-btn ent-btn-outline ent-btn-sm ent-desktop-cta">
              <FileText size={14} />
              Download Resume
            </a>
            <button
              type="button"
              className="ent-btn ent-btn-primary ent-btn-sm ent-desktop-cta"
              onClick={() => go('p2-contact')}
            >
              Contact Me
            </button>

            <button
              type="button"
              className="ent-mobile-btn"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle Navigation"
            >
              {open ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="ent-mobile-drawer">
            {LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`ent-nav-link ${activeSection === item.id ? 'active' : ''}`}
                style={{ textAlign: 'left', padding: '6px 0' }}
                onClick={() => go(item.id)}
              >
                {item.label}
              </button>
            ))}
            <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
              <a href="/resume.html" className="ent-btn ent-btn-outline ent-btn-sm" style={{ flex: 1 }}>
                <FileText size={14} />
                Resume
              </a>
              <button
                type="button"
                className="ent-btn ent-btn-primary ent-btn-sm"
                style={{ flex: 1 }}
                onClick={() => go('p2-contact')}
              >
                Contact Me
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
