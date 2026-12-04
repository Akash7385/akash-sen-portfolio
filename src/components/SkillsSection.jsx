import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { PROJECTS, SKILL_CATEGORIES, SOFT_SKILLS } from '../data/portfolioData';

export default function SkillsSection({ onSelectProject }) {
  const [selectedSkill, setSelectedSkill] = useState(null);

  const matchingProjects = selectedSkill
    ? PROJECTS.filter((p) => selectedSkill.projects.includes(p.id))
    : [];

  return (
    <section id="skills" className="py-5 my-2">
      <div className="container">
        <div className="row align-items-end g-3 mb-4">
          <div className="col-lg-8">
            <span className="section-eyebrow mb-2">
              <Cpu size={13} style={{ color: 'var(--accent-secondary)' }} />
              Skills
            </span>
            <h2 className="font-display fw-bold display-6 mb-0">
              Click any skill to see <span className="font-serif-italic fw-normal">where it shipped.</span>
            </h2>
          </div>
          {selectedSkill && (
            <div className="col-lg-4 text-lg-end">
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="btn btn-sm btn-outline-dark rounded-pill font-mono-tech"
              >
                Clear ({selectedSkill.name}) ×
              </button>
            </div>
          )}
        </div>

        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="surface-card p-3 px-4 mb-4 d-flex flex-wrap align-items-center justify-content-between gap-2"
              style={{ borderColor: 'var(--ink-primary)' }}
            >
              <span className="font-mono-tech small text-muted">
                Used <strong className="text-dark">{selectedSkill.name}</strong> in:
              </span>
              <div className="d-flex flex-wrap gap-2">
                {matchingProjects.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => onSelectProject(proj)}
                    className="btn btn-sm btn-light border rounded-pill px-3 fw-semibold"
                  >
                    {proj.title} →
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="row g-4 mb-4">
          {SKILL_CATEGORIES.map((category, idx) => (
            <div className="col-md-6" key={category.id}>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="surface-card p-4 h-100"
              >
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h5 className="font-display fw-bold mb-0">{category.title}</h5>
                  <span
                    className="rounded-circle"
                    style={{ width: 9, height: 9, backgroundColor: category.accent }}
                  />
                </div>

                <div className="d-flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const isSelected = selectedSkill?.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setSelectedSkill(isSelected ? null : skill)}
                        className="btn btn-sm rounded-pill px-3 py-2 d-inline-flex align-items-center gap-2 transition-all"
                        style={{
                          backgroundColor: isSelected ? category.accent : '#f7f6f2',
                          color: isSelected ? '#ffffff' : '#111315',
                          border: isSelected ? `1px solid ${category.accent}` : '1px solid rgba(17,19,21,0.1)',
                          fontSize: '0.82rem',
                          fontWeight: 600,
                        }}
                        data-cursor="TRACE"
                      >
                        <span>{skill.name}</span>
                        <span
                          className="font-mono-tech"
                          style={{ fontSize: '0.66rem', opacity: isSelected ? 0.9 : 0.55 }}
                        >
                          {skill.projects.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        <div className="surface-card p-3 px-4 d-flex flex-wrap align-items-center justify-content-between gap-2">
          <span className="font-mono-tech small text-muted">Strengths</span>
          <div className="d-flex flex-wrap gap-2">
            {SOFT_SKILLS.map((label) => (
              <span
                key={label}
                className="badge bg-light text-dark border rounded-pill px-3 py-2 fw-semibold"
                style={{ fontSize: '0.76rem' }}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
