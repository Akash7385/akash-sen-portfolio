import { useEffect, useState } from 'react';
import { Command, Download, FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function NavbarDock({ onOpenCv, onOpenCmdk, activeSection }) {
  const [istTime, setIstTime] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('IST');
      }
    };
    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="studio-navbar container px-3 px-md-4">
      <div className="studio-navbar-inner d-flex align-items-center justify-content-between gap-2">
        <a
          href="#top"
          className="d-flex align-items-center gap-2 text-decoration-none text-dark ps-1"
          data-cursor="TOP"
        >
          <span
            className="d-inline-flex align-items-center justify-content-center fw-bold font-mono-tech"
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: '#111315',
              color: '#ffffff',
              fontSize: '0.78rem',
            }}
          >
            AS
          </span>
          <div className="d-flex flex-column lh-1">
            <span className="fw-bold" style={{ fontSize: '0.9rem' }}>
              {PROFILE.name}
            </span>
            <span className="font-mono-tech text-muted" style={{ fontSize: '0.67rem' }}>
              {istTime}
            </span>
          </div>
        </a>

        <nav className="d-none d-lg-flex align-items-center gap-1" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-pill-link ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            onClick={onOpenCv}
            className="btn btn-sm btn-outline-secondary rounded-pill d-inline-flex align-items-center gap-1 font-mono-tech"
            style={{ fontSize: '0.73rem', padding: '0.38rem 0.78rem' }}
            data-cursor="CV"
          >
            <FileText size={13} />
            <span className="d-none d-sm-inline">View CV</span>
          </button>

          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFileName}
            className="btn btn-sm btn-light border rounded-circle d-none d-sm-inline-flex align-items-center justify-content-center"
            style={{ width: 32, height: 32 }}
            title="Download CV (PDF)"
            aria-label="Download CV"
            data-cursor="PDF"
          >
            <Download size={13} />
          </a>

          <button
            type="button"
            onClick={onOpenCmdk}
            className="btn btn-sm btn-light border rounded-pill d-none d-md-inline-flex align-items-center gap-1 font-mono-tech"
            style={{ fontSize: '0.73rem', padding: '0.38rem 0.75rem' }}
            data-cursor="CMD+K"
          >
            <Command size={13} />
            <span>K</span>
          </button>

          <a
            href="#contact"
            className="btn-ink d-none d-sm-inline-flex text-decoration-none"
            style={{ padding: '0.42rem 0.95rem', fontSize: '0.8rem' }}
            data-cursor="HIRE"
          >
            Contact
          </a>

          <button
            type="button"
            className="btn btn-sm btn-light border rounded-circle d-lg-none p-2"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="surface-card mt-2 p-3 d-lg-none">
          <div className="d-flex flex-column gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="nav-pill-link d-flex justify-content-between align-items-center"
              >
                <span>{item.label}</span>
                <span className="font-mono-tech text-muted small">→</span>
              </a>
            ))}
            <div className="d-flex gap-2 mt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCv();
                }}
                className="btn btn-outline-dark btn-sm rounded-pill flex-grow-1 font-mono-tech"
              >
                View CV
              </button>
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFileName}
                onClick={() => setMobileOpen(false)}
                className="btn btn-dark btn-sm rounded-pill flex-grow-1 font-mono-tech"
              >
                Download CV
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCmdk();
              }}
              className="btn btn-light border btn-sm rounded-pill mt-2 font-mono-tech"
            >
              ⌘K / Ctrl+K
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
