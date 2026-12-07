import { useState } from 'react';
import { ArrowUpRight, Copy, FileText, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onNotify: (msg: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const copyText = async (val: string, label: string) => {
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
      onNotify('Please complete your name, email, and project message.');
      return;
    }

    const subject = encodeURIComponent(`Product Engineering Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    onNotify('Email draft opened in your mail client.');
  };

  return (
    <section id="contact" className="section-block">
      <div className="container">
        <div className="section-kicker">
          <span>05 // Contact &amp; Recruiter Access</span>
        </div>
        <h2 className="section-title">Have a product or role in mind? Let&apos;s connect.</h2>
        <p className="section-desc">
          Available for Web Developer, PHP / Laravel Developer, and Backend Engineer positions, as
          well as custom product and automation builds.
        </p>

        <div className="contact-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div
              className="surface-panel"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Mail size={18} color="var(--accent-sky)" />
                <div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Email</div>
                  <a href={`mailto:${PROFILE.email}`} style={{ fontWeight: 600, fontSize: 14.5 }}>
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => copyText(PROFILE.email, 'Email copied to clipboard')}
                aria-label="Copy Email"
              >
                <Copy size={14} />
              </button>
            </div>

            <div
              className="surface-panel"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 18px' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Phone size={18} color="#818cf8" />
                <div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>Phone &amp; WhatsApp</div>
                  <a href={`tel:${PROFILE.phoneRaw}`} style={{ fontWeight: 600, fontSize: 14.5 }}>
                    {PROFILE.phoneDisplay}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => copyText(PROFILE.phoneRaw, 'Phone number copied')}
                aria-label="Copy Phone"
              >
                <Copy size={14} />
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Github size={16} />
                GitHub
                <ArrowUpRight size={14} />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Linkedin size={16} />
                LinkedIn
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="surface-panel" style={{ padding: '18px 20px' }}>
              <div className="font-mono" style={{ fontSize: 11, color: 'var(--accent-sky)', marginBottom: 10 }}>
                ATS RESUME EXPORTS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a href="/resume.html" className="btn btn-primary btn-sm">
                  <FileText size={14} />
                  Resume (With Portfolio Link)
                </a>
                <a href="/resume2.html" className="btn btn-secondary btn-sm">
                  <FileText size={14} />
                  Resume (No Link)
                </a>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="surface-panel" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} noValidate>
            <div>
              <label htmlFor="contact-name" style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                className="field-input"
                placeholder="Recruiter or Founder Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="contact-email" style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                className="field-input"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label htmlFor="contact-msg" style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>
                Role or Product Scope
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                className="field-input"
                placeholder="Tell me about the product, engineering team, or role..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
              <button type="submit" className="btn btn-primary">
                <Send size={15} />
                Send Message
              </button>
              {sent && (
                <span style={{ fontSize: 13, color: 'var(--accent-emerald)' }}>
                  Mail draft opened &mdash; thank you!
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
