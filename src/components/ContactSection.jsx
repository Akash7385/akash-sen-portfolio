import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Download, FileText, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function ContactSection({ onCopyText, onOpenCv }) {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    const subject = encodeURIComponent(`[Portfolio] Message from ${formState.name}`);
    const body = encodeURIComponent(
      `Hi Akash,\n\n${formState.message}\n\nFrom: ${formState.name} (${formState.email})`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-5 mt-2 mb-4">
      <div className="container">
        <div className="surface-card p-4 p-md-5">
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <span className="section-eyebrow mb-3">
                <span className="section-eyebrow-dot" />
                Contact
              </span>
              <h2 className="font-display fw-bold display-5 mb-3">
                Let&apos;s build something <span className="font-serif-italic fw-normal">great.</span>
              </h2>
              <p className="text-secondary mb-4" style={{ maxWidth: '42ch' }}>
                Open to Frontend / React &amp; Next.js roles and product collaborations.
              </p>

              <div className="d-flex flex-column gap-2 mb-4">
                <div className="d-flex align-items-center justify-content-between gap-2 p-3 rounded-4 bg-light border">
                  <div className="d-flex align-items-center gap-2 text-truncate">
                    <Mail size={16} style={{ color: 'var(--accent-primary)' }} />
                    <span className="fw-semibold small text-truncate">{PROFILE.email}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCopyText(PROFILE.email, 'Email copied')}
                    className="btn btn-sm bg-white border rounded-pill font-mono-tech flex-shrink-0"
                    style={{ fontSize: '0.72rem' }}
                  >
                    <Copy size={12} className="me-1" /> Copy
                  </button>
                </div>

                <div className="d-flex align-items-center justify-content-between gap-2 p-3 rounded-4 bg-light border">
                  <div className="d-flex align-items-center gap-2">
                    <Phone size={16} style={{ color: 'var(--accent-secondary)' }} />
                    <span className="fw-semibold small">{PROFILE.phoneFormatted}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCopyText(PROFILE.phone, 'Phone copied')}
                    className="btn btn-sm bg-white border rounded-pill font-mono-tech flex-shrink-0"
                    style={{ fontSize: '0.72rem' }}
                  >
                    <Copy size={12} className="me-1" /> Copy
                  </button>
                </div>
              </div>

              <div className="d-flex flex-wrap gap-2">
                <MagneticButton
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-paper text-decoration-none"
                  cursorLabel="LINKEDIN"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight size={15} />
                </MagneticButton>

                <MagneticButton
                  onClick={onOpenCv}
                  className="btn-paper text-decoration-none"
                  cursorLabel="CV"
                >
                  <FileText size={15} />
                  <span>View CV</span>
                </MagneticButton>

                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFileName}
                  className="btn-paper text-decoration-none"
                  data-cursor="PDF"
                >
                  <Download size={15} />
                  <span>Download CV</span>
                </a>
              </div>
            </div>

            <div className="col-lg-6">
              <motion.form
                onSubmit={handleSubmit}
                className="p-4 rounded-4 border bg-light"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h5 className="font-display fw-bold mb-3">Send a Message</h5>

                <div className="mb-3">
                  <input
                    required
                    type="text"
                    className="form-control rounded-3 border bg-white"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <input
                    required
                    type="email"
                    className="form-control rounded-3 border bg-white"
                    placeholder="Your email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  />
                </div>

                <div className="mb-3">
                  <textarea
                    required
                    rows="3"
                    className="form-control rounded-3 border bg-white"
                    placeholder="Tell me about the role or project..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn-ink w-100 justify-content-center border-0">
                  {sent ? (
                    <>
                      <Check size={16} />
                      <span>Email Draft Opened</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </motion.form>
            </div>
          </div>
        </div>

        <footer className="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-4 mt-2 text-muted small">
          <span className="font-mono-tech">
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </span>
          <span className="font-mono-tech">Press ⌘K / Ctrl+K</span>
        </footer>
      </div>
    </section>
  );
}
