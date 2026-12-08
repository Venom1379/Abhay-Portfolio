import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  scrolled: boolean;
  onNavigate: (id: string) => void;
}

const NAV_LINKS = [
  { id: 'hero', label: 'Overview' },
  { id: 'architecture', label: 'Systems' },
  { id: 'projects', label: 'Projects' },
  { id: 'capabilities', label: 'Skills' },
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
            <button
              type="button"
              className="btn btn-primary btn-sm nav-desktop-cta"
              onClick={() => go('contact')}
            >
              Hire / Contact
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
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ marginTop: 6 }}
              onClick={() => go('contact')}
            >
              Hire / Contact
              <ArrowUpRight size={14} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
