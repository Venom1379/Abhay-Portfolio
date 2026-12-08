import { Briefcase, CheckCircle2, Copy, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onNotify: (msg: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const copyText = async (val: string, label: string) => {
    try {
      await navigator.clipboard.writeText(val);
      onNotify(label);
    } catch {
      onNotify(`Copied: ${val}`);
    }
  };

  return (
    <section id="contact" className="section-block">
      <div className="container">
        <div className="section-kicker">
          <span>05 // Hiring &amp; Direct Contact</span>
        </div>
        <h2 className="section-title">Open to Web Developer &amp; Backend Engineering Roles.</h2>
        <p className="section-desc">
          Actively looking for full-time Web Developer, PHP / Laravel Developer, and Backend
          Engineer opportunities. Reach out directly via email, phone, or WhatsApp.
        </p>

        <div className="contact-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              className="surface-panel"
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', padding: '18px 20px', gap: 12 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                <Mail size={19} color="var(--accent-sky)" style={{ flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Direct Email</div>
                  <a href={`mailto:${PROFILE.email}`} style={{ fontWeight: 600, fontSize: 15, wordBreak: 'break-word' }}>
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <a href={`mailto:${PROFILE.email}`} className="btn btn-primary btn-sm">
                  Email
                </a>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => copyText(PROFILE.email, 'Email copied to clipboard')}
                  aria-label="Copy Email"
                >
                  <Copy size={14} />
                </button>
              </div>
            </div>

            <div
              className="surface-panel"
              style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', padding: '18px 20px', gap: 12 }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                <Phone size={19} color="#818cf8" style={{ flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Phone &amp; WhatsApp</div>
                  <a href={`tel:${PROFILE.phoneRaw}`} style={{ fontWeight: 600, fontSize: 15 }}>
                    {PROFILE.phoneDisplay}
                  </a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  <MessageSquare size={13} />
                  WhatsApp
                </a>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => copyText(PROFILE.phoneRaw, 'Phone number copied')}
                  aria-label="Copy Phone"
                >
                  <Copy size={14} />
                </button>
              </div>
            </div>
          </div>

          <div className="surface-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <div className="font-mono" style={{ fontSize: 11, color: 'var(--accent-sky)', marginBottom: 8 }}>
                CANDIDATE SUMMARY
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12 }}>
                {PROFILE.name} &mdash; {PROFILE.concept}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14, color: 'var(--text-secondary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Briefcase size={16} color="var(--accent-sky)" />
                  <span>2.5+ years production experience (Laravel, CodeIgniter 3/4, Node.js, React)</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <CheckCircle2 size={16} color="var(--accent-emerald)" />
                  <span>Target Roles: Web Developer, PHP / Laravel Developer, Backend Engineer</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <MapPin size={16} color="#818cf8" />
                  <span>Based in {PROFILE.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
