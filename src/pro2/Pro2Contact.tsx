import { useState } from 'react';
import { ArrowUpRight, Copy, FileText, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { ENT_PROFILE } from './pro2Data';

interface Pro2ContactProps {
  onNotify: (msg: string) => void;
  onNavigate: (id: string) => void;
}

export function Pro2Contact({ onNotify, onNavigate }: Pro2ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const copyField = async (val: string, label: string) => {
    try {
      await navigator.clipboard.writeText(val);
      onNotify(label);
    } catch {
      onNotify(`Copied: ${val}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      onNotify('Please complete your name, email, and inquiry details.');
      return;
    }

    const subject = encodeURIComponent(`Enterprise Role / Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${ENT_PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    onNotify('Email draft opened in your mail client.');
  };

  const year = new Date().getFullYear();

  return (
    <footer id="p2-contact" className="ent-contact-section">
      <div className="ent-container">
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#93c5fd', marginBottom: 10 }}>
          05 // Contact &amp; Recruitment
        </div>
        <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 40px)', fontWeight: 700, marginBottom: 12 }}>
          Ready for Enterprise Web &amp; Backend Engineering Roles.
        </h2>
        <p style={{ fontSize: 16, color: '#cbd5e1', maxWidth: 660, lineHeight: 1.7 }}>
          Available for Web Developer, PHP / Laravel Developer, and Backend Engineer positions.
          Download my formal ATS resume or get in touch directly.
        </p>

        <div className="ent-contact-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              className="ent-dark-panel"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Mail size={18} color="#93c5fd" />
                <div>
                  <div style={{ fontSize: 11.5, color: '#94a3b8' }}>Email</div>
                  <a href={`mailto:${ENT_PROFILE.email}`} style={{ fontWeight: 600, fontSize: 14.5 }}>
                    {ENT_PROFILE.email}
                  </a>
                </div>
              </div>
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

            <div
              className="ent-dark-panel"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Phone size={18} color="#93c5fd" />
                <div>
                  <div style={{ fontSize: 11.5, color: '#94a3b8' }}>Phone</div>
                  <a href={`tel:${ENT_PROFILE.phoneRaw}`} style={{ fontWeight: 600, fontSize: 14.5 }}>
                    {ENT_PROFILE.phoneDisplay}
                  </a>
                </div>
              </div>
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

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <a
                href={ENT_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="ent-btn ent-btn-outline"
              >
                <Linkedin size={16} />
                LinkedIn
                <ArrowUpRight size={14} />
              </a>

              <a
                href={ENT_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="ent-btn ent-btn-outline"
              >
                <Github size={16} />
                GitHub
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="ent-dark-panel" style={{ padding: '18px 20px' }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: '#93c5fd', letterSpacing: '0.08em', marginBottom: 10 }}>
                ATS RESUME DOWNLOADS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a href="/resume.html" className="ent-btn ent-btn-primary ent-btn-sm">
                  <FileText size={14} />
                  Resume (With Portfolio Link)
                </a>
                <a href="/resume2.html" className="ent-btn ent-btn-outline ent-btn-sm">
                  <FileText size={14} />
                  Resume (Without Link)
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="ent-dark-panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} noValidate>
            <div>
              <label htmlFor="ent-name" style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#e2e8f0', marginBottom: 6 }}>
                Your Name
              </label>
              <input
                id="ent-name"
                type="text"
                className="ent-input"
                placeholder="Recruiter or Hiring Manager Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="ent-email" style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#e2e8f0', marginBottom: 6 }}>
                Corporate Email
              </label>
              <input
                id="ent-email"
                type="email"
                className="ent-input"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="ent-msg" style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#e2e8f0', marginBottom: 6 }}>
                Inquiry Details
              </label>
              <textarea
                id="ent-msg"
                rows={4}
                className="ent-input"
                placeholder="Share role specifications, team requirements, or interview schedule..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
              <button type="submit" className="ent-btn ent-btn-primary">
                <Send size={15} />
                Send Message
              </button>
              {sent && (
                <span style={{ fontSize: 13, color: '#6ee7b7' }}>
                  Email draft prepared &mdash; thank you!
                </span>
              )}
            </div>
          </form>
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
              { id: 'p2-expertise', label: 'Expertise' },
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
            <a href="/resume.html" style={{ color: '#93c5fd', fontWeight: 600 }}>
              Resume
            </a>
            <a href="/" style={{ color: '#ffffff', fontWeight: 600 }}>
              Primary Portfolio
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
