import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner">
        <div className="contact-monogram">
          <img src="/images/ign-logo.png" alt="IGN Logo" style={{ height: 26, width: 'auto' }} />
        </div>
        <h2 className="contact-title">
          <span className="contact-title-light">Contact</span>
          <span className="contact-title-heavy">Me</span>
        </h2>
        <p className="contact-desc">
          Let&apos;s collaborate. Whether it&apos;s industrial automation, robotics simulation, or
          smart control systems — feel free to reach out directly.
        </p>

        <div className="contact-pills">
          <button type="button" onClick={handleCopyEmail} className="contact-pill">
            {copied ? <Check size={16} color="var(--accent-teal)" /> : <Copy size={16} />}
            <span>{copied ? 'Copied email!' : PROFILE.email}</span>
          </button>

          <a href={`mailto:${PROFILE.email}`} className="contact-pill">
            <Mail size={16} />
            <span>Open Mail App</span>
          </a>

          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-pill"
          >
            <span>LinkedIn</span>
            <ExternalLink size={14} />
          </a>

          <a
            href={PROFILE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-pill"
          >
            <span>Instagram ({PROFILE.instagramHandle})</span>
            <ExternalLink size={14} />
          </a>
        </div>

        <form className="contact-form-card" onSubmit={handleSubmit}>
          <div className="subsection-label" style={{ marginBottom: 14 }}>
            Direct Engineering Inquiry
          </div>
          <div className="form-grid">
            <input
              type="text"
              required
              placeholder="Your Name"
              className="form-input"
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
            />
            <input
              type="email"
              required
              placeholder="Your Email"
              className="form-input"
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
            />
          </div>
          <textarea
            required
            placeholder="Tell me about your automation, robotics, or engineering project..."
            className="form-textarea"
            value={formState.message}
            onChange={(e) => setFormState({ ...formState, message: e.target.value })}
          />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              {sent ? 'Opening your email client...' : `${PROFILE.location} · ${PROFILE.timezone}`}
            </span>
            <button type="submit" className="btn-cream">
              Send Message <Send size={15} />
            </button>
          </div>
        </form>
      </div>

      <footer className="footer-bottom">
        <span>{PROFILE.fullName}</span>
        <span>Mechatronics Engineering · ATMI Polytechnic Surakarta</span>
        <span>© 2026</span>
      </footer>
    </section>
  );
}
