import { Briefcase, CheckCircle2, Copy, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { ENT_PROFILE } from './pro2Data';

interface Pro2ContactProps {
  onNotify: (msg: string) => void;
  onNavigate: (id: string) => void;
}

export function Pro2Contact({ onNotify, onNavigate }: Pro2ContactProps) {
  const copyField = async (val: string, label: string) => {
    try {
      await navigator.clipboard.writeText(val);
      onNotify(label);
    } catch {
      onNotify(`Copied: ${val}`);
    }
  };

  const year = new Date().getFullYear();

  return (
    <footer id="p2-contact" className="ent-contact-section">
      <div className="ent-container">
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#93c5fd', marginBottom: 10 }}>
          05 // Hiring &amp; Contact
        </div>
        <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 40px)', fontWeight: 700, marginBottom: 12 }}>
          Open to Web Developer &amp; Backend Engineering Roles.
        </h2>
        <p style={{ fontSize: 16, color: '#cbd5e1', maxWidth: 660, lineHeight: 1.7 }}>
          Available for full-time Web Developer, PHP / Laravel Developer, and Backend Engineer
          positions. Contact me directly by email, phone, or WhatsApp.
        </p>

        <div className="ent-contact-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              className="ent-dark-panel"
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', padding: '18px 20px', gap: 12 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                <Mail size={19} color="#93c5fd" style={{ flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 11.5, color: '#94a3b8' }}>Direct Email</div>
                  <a href={`mailto:${ENT_PROFILE.email}`} style={{ fontWeight: 600, fontSize: 15, wordBreak: 'break-word' }}>
                    {ENT_PROFILE.email}
                  </a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <a href={`mailto:${ENT_PROFILE.email}`} className="ent-btn ent-btn-primary ent-btn-sm">
                  Email
                </a>
                <button
                  type="button"
                  className="ent-btn ent-btn-outline ent-btn-sm"
                  style={{ padding: '7px 11px' }}
                  onClick={() => copyField(ENT_PROFILE.email, 'Email copied to clipboard')}
                  aria-label="Copy Email"
                >
                  <Copy size={14} />
                </button>
              </div>
            </div>

            <div
              className="ent-dark-panel"
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', padding: '18px 20px', gap: 12 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                <Phone size={19} color="#93c5fd" style={{ flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 11.5, color: '#94a3b8' }}>Phone &amp; WhatsApp</div>
                  <a href={`tel:${ENT_PROFILE.phoneRaw}`} style={{ fontWeight: 600, fontSize: 15 }}>
                    {ENT_PROFILE.phoneDisplay}
                  </a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <a
                  href={ENT_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ent-btn ent-btn-outline ent-btn-sm"
                >
                  <MessageSquare size={13} />
                  WhatsApp
                </a>
                <button
                  type="button"
                  className="ent-btn ent-btn-outline ent-btn-sm"
                  style={{ padding: '7px 11px' }}
                  onClick={() => copyField(ENT_PROFILE.phoneRaw, 'Phone number copied')}
                  aria-label="Copy Phone"
                >
                  <Copy size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="ent-dark-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: '#93c5fd', letterSpacing: '0.08em', marginBottom: 8 }}>
                CANDIDATE PROFILE
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: '#ffffff', marginBottom: 12 }}>
                {ENT_PROFILE.name} &mdash; {ENT_PROFILE.position}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14, color: '#cbd5e1' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Briefcase size={16} color="#93c5fd" />
                  <span>2.5+ years production experience (Laravel, CodeIgniter 3/4, Node.js, React)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CheckCircle2 size={16} color="#6ee7b7" />
                  <span>Target Roles: Web Developer, PHP / Laravel Developer, Backend Engineer</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <MapPin size={16} color="#93c5fd" />
                  <span>Based in {ENT_PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 56,
            paddingTop: 24,
            borderTop: '1px solid rgba(255, 255, 255, 0.14)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 14,
            fontSize: 13.5,
            color: '#cbd5e1',
          }}
        >
          <div>
            &copy; {year} {ENT_PROFILE.name} &mdash; {ENT_PROFILE.position} ({ENT_PROFILE.location})
          </div>

          <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }} aria-label="Footer navigation">
            {[
              { id: 'p2-overview', label: 'Overview' },
              { id: 'p2-expertise', label: 'Skills' },
              { id: 'p2-projects', label: 'Projects' },
              { id: 'p2-experience', label: 'Experience' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#cbd5e1',
                  cursor: 'pointer',
                  fontSize: 13.5,
                }}
              >
                {item.label}
              </button>
            ))}
            <a href="/" style={{ color: '#ffffff', fontWeight: 600 }}>
              Primary Portfolio
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
