import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-5 my-2">
      <div className="container">
        <div className="row g-4 g-lg-5">
          <div className="col-lg-4">
            <div className="position-sticky" style={{ top: 96 }}>
              <span className="section-eyebrow mb-2">
                <Briefcase size={13} style={{ color: 'var(--accent-primary)' }} />
                Experience
              </span>
              <h2 className="font-display fw-bold display-6 mb-4">
                3.7+ years shipping <span className="font-serif-italic fw-normal">web apps.</span>
              </h2>

              <div className="surface-card p-4">
                <div className="d-flex align-items-center gap-2 mb-2">
                  <span
                    className="d-inline-flex align-items-center justify-content-center rounded-circle bg-light border"
                    style={{ width: 30, height: 30 }}
                  >
                    <GraduationCap size={15} />
                  </span>
                  <span className="font-mono-tech small text-muted">{EDUCATION.period}</span>
                </div>
                <h6 className="font-display fw-bold mb-1">{EDUCATION.degree}</h6>
                <div className="small text-secondary">{EDUCATION.institution}</div>
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            <div className="position-relative ps-3 ps-md-4 border-start border-2" style={{ borderColor: 'rgba(17,19,21,0.12)' }}>
              {EXPERIENCE.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={`position-relative ${idx === 0 ? 'mb-4' : ''}`}
                >
                  <span
                    className="position-absolute rounded-circle border border-2 border-white"
                    style={{
                      width: 14,
                      height: 14,
                      left: '-24px',
                      top: 28,
                      background: item.current ? 'var(--accent-primary)' : '#111315',
                      boxShadow: item.current ? '0 0 0 4px rgba(255, 77, 0, 0.2)' : '0 0 0 4px rgba(17, 19, 21, 0.08)',
                    }}
                  />

                  <div className="surface-card p-4">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                      <span
                        className="badge rounded-pill font-mono-tech px-3 py-1"
                        style={{
                          background: item.current ? 'rgba(255, 77, 0, 0.1)' : '#f2f0ea',
                          color: item.current ? 'var(--accent-primary)' : 'var(--ink-primary)',
                        }}
                      >
                        {item.period}
                      </span>
                      <span className="font-mono-tech text-muted small">
                        <MapPin size={12} className="me-1" />
                        {item.location}
                      </span>
                    </div>

                    <h3 className="font-display fw-bold h4 mb-1">{item.role}</h3>
                    <div className="fw-semibold text-primary small mb-3">{item.company}</div>

                    <div className="d-flex flex-wrap gap-1 mb-3">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="badge bg-light text-dark border rounded-pill font-mono-tech fw-normal px-2 py-1"
                          style={{ fontSize: '0.7rem' }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ul className="list-unstyled mb-0 d-flex flex-column gap-2">
                      {item.highlights.map((point) => (
                        <li key={point} className="small text-secondary d-flex align-items-start gap-2">
                          <span style={{ color: item.current ? 'var(--accent-primary)' : 'var(--ink-primary)' }}>•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
