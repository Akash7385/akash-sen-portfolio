import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Check, Copy, Download, FileText, MapPin } from 'lucide-react';
import profilePhoto from '../assets/akash-sen.jpg';
import { PROFILE } from '../data/portfolioData';
import AmbientGridCanvas from './AmbientGridCanvas';
import MagneticButton from './MagneticButton';

export default function HeroSection({ onCopyText, onOpenCmdk, onOpenCv }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, mx: '50%', my: '30%' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCardMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 10,
      rotateY: (px - 0.5) * 12,
      mx: `${(px * 100).toFixed(1)}%`,
      my: `${(py * 100).toFixed(1)}%`,
    });
  };

  const resetTilt = () => {
    setTilt({ rotateX: 0, rotateY: 0, mx: '50%', my: '30%' });
  };

  const handleCopyEmail = () => {
    onCopyText(PROFILE.email, 'Email copied');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <section
      id="top"
      className="position-relative overflow-hidden pt-4 pt-lg-5 pb-5"
    >
      <AmbientGridCanvas />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4 pb-3 border-bottom"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="d-flex align-items-center gap-2">
            <span className="live-pulse" />
            <span className="font-mono-tech small fw-semibold text-dark">
              OPEN TO FRONTEND ROLES
            </span>
          </div>

          <span className="d-inline-flex align-items-center gap-1 font-mono-tech small text-muted">
            <MapPin size={13} /> {PROFILE.location}
          </span>
        </motion.div>

        <div className="row g-4 g-lg-5 align-items-center">
          <div className="col-lg-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06 }}
            >
              <span className="section-eyebrow mb-3">
                <span className="section-eyebrow-dot" />
                3.7+ Yrs · React · Next.js · TypeScript
              </span>

              <h1
                className="font-display fw-bold mb-3"
                style={{
                  fontSize: 'clamp(2.55rem, 5.4vw, 4.45rem)',
                  lineHeight: 1.03,
                  color: 'var(--ink-primary)',
                }}
              >
                Building interfaces that feel{' '}
                <span className="font-serif-italic fw-normal" style={{ color: 'var(--accent-primary)' }}>
                  effortless
                </span>{' '}
                at scale.
              </h1>

              <p className="lead text-secondary mb-4" style={{ maxWidth: '52ch', fontSize: '1.05rem', lineHeight: 1.6 }}>
                I&apos;m <strong className="text-dark">{PROFILE.name}</strong>, a Frontend Developer crafting fast{' '}
                <strong className="text-dark">React, Next.js &amp; AI-driven</strong> web products.
              </p>

              <div className="d-flex flex-wrap align-items-center gap-2 gap-sm-3 mb-4">
                <MagneticButton
                  href="#projects"
                  className="btn-ink text-decoration-none"
                  cursorLabel="WORK"
                >
                  <span>View Work</span>
                  <ArrowDownRight size={17} />
                </MagneticButton>

                <MagneticButton
                  onClick={onOpenCv}
                  className="btn-paper text-decoration-none"
                  cursorLabel="CV"
                >
                  <FileText size={16} />
                  <span>View CV</span>
                </MagneticButton>

                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFileName}
                  className="btn-paper text-decoration-none"
                  data-cursor="DOWNLOAD"
                >
                  <Download size={16} />
                  <span>Download CV</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn btn-link text-decoration-none text-dark fw-semibold px-2 d-inline-flex align-items-center gap-2 font-mono-tech"
                  style={{ fontSize: '0.82rem' }}
                  data-cursor="COPY"
                >
                  {copiedEmail ? <Check size={15} className="text-success" /> : <Copy size={15} />}
                  <span>{copiedEmail ? 'Copied!' : PROFILE.email}</span>
                </button>
              </div>

              <div className="row g-2 g-md-3 pt-1">
                {PROFILE.highlights.map((item, idx) => (
                  <div className="col-6 col-sm-3" key={item.label}>
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: 0.18 + idx * 0.05 }}
                      className="surface-card p-3 h-100 rounded-4"
                    >
                      <div className="font-display fw-bold fs-4 lh-1 mb-1">{item.value}</div>
                      <div className="font-mono-tech text-muted" style={{ fontSize: '0.72rem' }}>
                        {item.label}
                      </div>
                    </motion.div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="col-lg-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              style={{ perspective: 1100 }}
            >
              <motion.div
                ref={cardRef}
                onMouseMove={handleCardMove}
                onMouseLeave={resetTilt}
                animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                className="portrait-stage mx-auto"
                style={{ maxWidth: 400, '--mx': tilt.mx, '--my': tilt.my }}
                data-cursor="AKASH"
              >
                <div className="portrait-img-wrap">
                  <img src={profilePhoto} alt="Akash Sen — Frontend Developer" />
                  <div className="portrait-sheen" />

                  <div
                    className="position-absolute start-0 end-0 bottom-0 m-3 p-3 rounded-4"
                    style={{
                      background: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(14px)',
                      border: '1px solid rgba(17, 19, 21, 0.1)',
                    }}
                  >
                    <div className="d-flex align-items-center justify-content-between">
                      <div>
                        <div className="fw-bold text-dark" style={{ fontSize: '0.95rem' }}>
                          {PROFILE.name}
                        </div>
                        <div className="font-mono-tech text-muted" style={{ fontSize: '0.72rem' }}>
                          {PROFILE.role}
                        </div>
                      </div>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-light border rounded-pill d-inline-flex align-items-center gap-1 font-mono-tech"
                        style={{ fontSize: '0.7rem' }}
                      >
                        LinkedIn <ArrowUpRight size={12} />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center justify-content-between px-2 pt-2 pb-1">
                  <span className="font-mono-tech text-muted" style={{ fontSize: '0.7rem' }}>
                    React · Next.js · TypeScript
                  </span>
                  <button
                    type="button"
                    onClick={onOpenCmdk}
                    className="btn btn-sm btn-light border rounded-pill font-mono-tech py-0 px-2"
                    style={{ fontSize: '0.68rem', height: 24 }}
                  >
                    ⌘K
                  </button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
