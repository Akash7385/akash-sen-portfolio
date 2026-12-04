import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Layers, X } from 'lucide-react';

export default function ProjectDrawer({ project, onClose }) {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    setRoleIdx(0);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.aside
            className="drawer-panel p-4 p-md-5"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            role="dialog"
            aria-label={`${project.title} Details`}
          >
            <div className="d-flex align-items-start justify-content-between gap-3 pb-3 mb-4 border-bottom">
              <div>
                <span
                  className="badge rounded-pill font-mono-tech mb-2"
                  style={{ backgroundColor: project.accentSoft, color: project.accent }}
                >
                  {project.number} · {project.category}
                </span>
                <h2 className="font-display fw-bold h2 mb-1">{project.title}</h2>
                <div className="text-secondary fw-semibold small">{project.subtitle}</div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="btn btn-light border rounded-circle p-2"
                aria-label="Close drawer"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-secondary mb-4" style={{ fontSize: '0.98rem' }}>
              {project.tagline}
            </p>

            {/* Interactive Role Switcher */}
            <div className="p-3 p-md-4 rounded-4 border mb-4" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <span className="font-mono-tech fw-bold small text-uppercase text-dark">
                  Role Preview
                </span>
                <div className="d-flex flex-wrap gap-1">
                  {project.roles.map((r, idx) => (
                    <button
                      key={r.name}
                      type="button"
                      onClick={() => setRoleIdx(idx)}
                      className={`btn btn-sm rounded-pill font-mono-tech ${
                        roleIdx === idx ? 'btn-dark text-white' : 'btn-light border'
                      }`}
                      style={{ fontSize: '0.72rem' }}
                    >
                      {r.name}
                    </button>
                  ))}
                </div>
              </div>

              {(() => {
                const role = project.roles[roleIdx] || project.roles[0];
                return (
                  <>
                    <div className="row g-2 mb-3">
                      {role.metrics.map((m) => (
                        <div className="col-4" key={m.label}>
                          <div className="p-3 rounded-3 bg-light border">
                            <div className="fw-bold font-display fs-5" style={{ color: project.accent }}>
                              {m.value}
                            </div>
                            <div className="font-mono-tech text-muted" style={{ fontSize: '0.68rem' }}>
                              {m.label}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="small text-secondary">{role.workflow}</div>
                  </>
                );
              })()}
            </div>

            {/* Architecture Layers */}
            <div className="p-3 rounded-4 border bg-light mb-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <Layers size={15} style={{ color: project.accent }} />
                <span className="font-mono-tech fw-bold small text-uppercase">
                  {project.architecture.pattern}
                </span>
              </div>

              <div className="row g-2">
                {project.architecture.layers.map((layer, idx) => (
                  <div className="col-12 col-sm-6" key={layer}>
                    <div className="bg-white border rounded-3 p-2 px-3 h-100 d-flex align-items-center gap-2">
                      <span
                        className="font-mono-tech fw-bold rounded-circle d-inline-flex align-items-center justify-content-center flex-shrink-0"
                        style={{
                          width: 24,
                          height: 24,
                          fontSize: '0.68rem',
                          backgroundColor: project.accentSoft,
                          color: project.accent,
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span className="fw-semibold small text-dark">{layer}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Contributions */}
            <div className="mb-4">
              <h6 className="font-mono-tech text-muted small text-uppercase mb-3">Key Contributions</h6>
              <div className="d-flex flex-column gap-2">
                {project.highlights.map((bullet) => (
                  <div key={bullet} className="d-flex align-items-start gap-2 p-2 px-3 rounded-3 bg-light border">
                    <CheckCircle2 size={15} className="mt-1 flex-shrink-0" style={{ color: project.accent }} />
                    <span className="small text-dark">{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stack Tags */}
            <div>
              <div className="font-mono-tech small text-muted mb-2">STACK</div>
              <div className="d-flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="badge bg-white text-dark border rounded-pill px-3 py-2 font-mono-tech">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
