import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers3 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const CATEGORIES = ['All', 'AI & HRMS', 'Travel', 'Multi-Role', 'Real-Time'];

function MiniRolePreview({ project, activeRoleIdx, onSelectRole }) {
  const activeRole = project.roles[activeRoleIdx] || project.roles[0];

  return (
    <div
      className="p-3 rounded-4 border mt-3"
      style={{ backgroundColor: project.accentSoft, borderColor: 'rgba(17,19,21,0.08)' }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
        <span className="font-mono-tech text-uppercase fw-bold" style={{ fontSize: '0.66rem', color: project.accent }}>
          Role View
        </span>
        <div className="d-flex flex-wrap gap-1">
          {project.roles.map((role, idx) => (
            <button
              key={role.name}
              type="button"
              onClick={() => onSelectRole(idx)}
              className="btn btn-sm rounded-pill px-2 py-0 font-mono-tech"
              style={{
                fontSize: '0.68rem',
                height: 24,
                backgroundColor: activeRoleIdx === idx ? '#111315' : '#ffffff',
                color: activeRoleIdx === idx ? '#ffffff' : '#111315',
                border: '1px solid rgba(17,19,21,0.12)',
              }}
            >
              {role.name}
            </button>
          ))}
        </div>
      </div>

      <div className="row g-2">
        {activeRole.metrics.map((m) => (
          <div className="col-4" key={m.label}>
            <div className="bg-white rounded-3 p-2 border h-100">
              <div className="fw-bold text-dark lh-1 mb-1" style={{ fontSize: '0.84rem' }}>
                {m.value}
              </div>
              <div className="font-mono-tech text-muted" style={{ fontSize: '0.62rem' }}>
                {m.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [roleMap, setRoleMap] = useState({});

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="py-5 my-2">
      <div className="container">
        <div className="row align-items-end g-3 mb-4">
          <div className="col-lg-6">
            <span className="section-eyebrow mb-2">
              <Layers3 size={13} style={{ color: 'var(--accent-primary)' }} />
              Selected Work
            </span>
            <h2 className="font-display fw-bold display-6 mb-0">
              Shipped <span className="font-serif-italic fw-normal">production systems.</span>
            </h2>
          </div>

          <div className="col-lg-6 d-flex flex-wrap justify-content-lg-end gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`btn btn-sm rounded-pill px-3 font-mono-tech ${
                  selectedCategory === cat ? 'btn-dark text-white' : 'btn-light border text-secondary'
                }`}
                style={{ fontSize: '0.74rem' }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="row g-4">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isWide = selectedCategory === 'All' && idx === 0;
              const visibleStack = project.stack.slice(0, 4);
              const extraCount = project.stack.length - visibleStack.length;

              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28 }}
                  className={isWide ? 'col-12' : 'col-12 col-lg-6'}
                >
                  <article
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    className="surface-card surface-card-interactive p-4 h-100 d-flex flex-column justify-content-between"
                    style={{ cursor: 'pointer' }}
                    data-cursor="OPEN"
                  >
                    <div>
                      <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                        <div className="d-flex align-items-center gap-2">
                          <span
                            className="font-mono-tech fw-bold px-2 py-1 rounded-pill"
                            style={{
                              fontSize: '0.7rem',
                              backgroundColor: project.accentSoft,
                              color: project.accent,
                            }}
                          >
                            {project.number}
                          </span>
                          <span className="font-mono-tech text-muted small">{project.category}</span>
                        </div>
                        <span className="btn btn-sm btn-light border rounded-circle p-2 d-inline-flex">
                          <ArrowUpRight size={15} />
                        </span>
                      </div>

                      <div className={isWide ? 'row g-4 align-items-center' : ''}>
                        <div className={isWide ? 'col-lg-6' : ''}>
                          <h3 className="font-display fw-bold h3 mb-1">{project.title}</h3>
                          <div className="fw-semibold text-secondary small mb-2">{project.subtitle}</div>
                          <p className="text-secondary small mb-3" style={{ lineHeight: 1.55 }}>
                            {project.tagline}
                          </p>

                          <div className="d-flex flex-wrap gap-1">
                            {visibleStack.map((tech) => (
                              <span
                                key={tech}
                                className="badge bg-light text-dark border rounded-pill font-mono-tech fw-normal px-2 py-1"
                                style={{ fontSize: '0.7rem' }}
                              >
                                {tech}
                              </span>
                            ))}
                            {extraCount > 0 && (
                              <span
                                className="badge bg-light text-muted border rounded-pill font-mono-tech fw-normal px-2 py-1"
                                style={{ fontSize: '0.7rem' }}
                              >
                                +{extraCount}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className={isWide ? 'col-lg-6' : ''}>
                          <MiniRolePreview
                            project={project}
                            activeRoleIdx={roleMap[project.id] || 0}
                            onSelectRole={(roleIdx) =>
                              setRoleMap((prev) => ({ ...prev, [project.id]: roleIdx }))
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="d-flex align-items-center justify-content-between pt-3 mt-3 border-top small">
                      <span className="font-mono-tech text-muted" style={{ fontSize: '0.72rem' }}>
                        {project.roles.length} Roles · {project.architecture.layers.length} Layers
                      </span>
                      <span className="fw-semibold text-dark">Case Study →</span>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
