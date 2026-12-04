import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <div className="resume-modal-backdrop-wrap">
            <motion.div
              className="resume-modal-panel d-flex flex-column"
              initial={{ opacity: 0, scale: 0.97, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ type: 'spring', stiffness: 340, damping: 30 }}
              role="dialog"
              aria-label="Curriculum Vitae Preview"
            >
              {/* Header Bar */}
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 px-3 px-md-4 py-3 border-bottom bg-white">
                <div className="d-flex align-items-center gap-2">
                  <span
                    className="d-inline-flex align-items-center justify-content-center rounded-circle bg-light border"
                    style={{ width: 32, height: 32 }}
                  >
                    <FileText size={15} style={{ color: 'var(--accent-primary)' }} />
                  </span>
                  <div>
                    <div className="fw-bold small text-dark">{PROFILE.name} — CV</div>
                    <div className="font-mono-tech text-muted" style={{ fontSize: '0.68rem' }}>
                      {PROFILE.cvFileName}
                    </div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-2">
                  <a
                    href={PROFILE.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-light border rounded-pill d-inline-flex align-items-center gap-1 font-mono-tech"
                    style={{ fontSize: '0.73rem' }}
                  >
                    <ExternalLink size={13} />
                    <span className="d-none d-sm-inline">Open Tab</span>
                  </a>

                  <a
                    href={PROFILE.cvUrl}
                    download={PROFILE.cvFileName}
                    className="btn btn-sm btn-dark rounded-pill d-inline-flex align-items-center gap-1 font-mono-tech px-3"
                    style={{ fontSize: '0.73rem' }}
                  >
                    <Download size={13} />
                    <span>Download CV</span>
                  </a>

                  <button
                    type="button"
                    onClick={onClose}
                    className="btn btn-sm btn-light border rounded-circle p-2"
                    aria-label="Close CV preview"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Embedded PDF Preview */}
              <div className="flex-grow-1 bg-light position-relative" style={{ minHeight: 0 }}>
                <object
                  data={`${PROFILE.cvUrl}#view=FitH`}
                  type="application/pdf"
                  className="w-100 h-100 d-block border-0"
                >
                  <div className="d-flex flex-column align-items-center justify-content-center h-100 p-4 text-center">
                    <FileText size={36} className="text-muted mb-3" />
                    <p className="text-secondary small mb-3">
                      Inline PDF preview isn&apos;t supported in this browser view.
                    </p>
                    <div className="d-flex flex-wrap gap-2 justify-content-center">
                      <a
                        href={PROFILE.cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-outline-dark rounded-pill px-3"
                      >
                        Open PDF
                      </a>
                      <a
                        href={PROFILE.cvUrl}
                        download={PROFILE.cvFileName}
                        className="btn btn-sm btn-dark rounded-pill px-3"
                      >
                        Download CV
                      </a>
                    </div>
                  </div>
                </object>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
