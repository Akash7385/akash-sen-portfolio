import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, Copy, Download, FileText, FolderGit2, Mail, Phone, Search } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

export default function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onOpenCv,
  onCopyText,
}) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  const actions = useMemo(() => {
    const base = [
      {
        id: 'view-cv',
        group: 'Resume',
        label: 'View CV / Resume',
        hint: 'Preview PDF',
        icon: FileText,
        run: () => {
          onOpenCv();
          onClose();
        },
      },
      {
        id: 'download-cv',
        group: 'Resume',
        label: 'Download CV (PDF)',
        hint: PROFILE.cvFileName,
        icon: Download,
        run: () => {
          const link = document.createElement('a');
          link.href = PROFILE.cvUrl;
          link.download = PROFILE.cvFileName;
          link.click();
          onClose();
        },
      },
      {
        id: 'copy-email',
        group: 'Contact',
        label: `Copy ${PROFILE.email}`,
        hint: 'Clipboard',
        icon: Copy,
        run: () => {
          onCopyText(PROFILE.email, 'Email copied');
          onClose();
        },
      },
      {
        id: 'copy-phone',
        group: 'Contact',
        label: `Copy ${PROFILE.phoneFormatted}`,
        hint: 'Clipboard',
        icon: Phone,
        run: () => {
          onCopyText(PROFILE.phone, 'Phone copied');
          onClose();
        },
      },
      {
        id: 'linkedin',
        group: 'Contact',
        label: 'LinkedIn Profile',
        hint: 'External',
        icon: ArrowUpRight,
        run: () => {
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'nav-exp',
        group: 'Navigate',
        label: 'Experience',
        hint: '#experience',
        icon: Briefcase,
        run: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact',
        hint: '#contact',
        icon: Mail,
        run: () => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
    ];

    const projectActions = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: `${p.title} — ${p.subtitle}`,
      hint: p.category,
      icon: FolderGit2,
      run: () => {
        onSelectProject(p);
        onClose();
      },
    }));

    return [...base.slice(0, 2), ...projectActions, ...base.slice(2)];
  }, [onOpenCv, onClose, onCopyText, onSelectProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="cmdk-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="cmdk-dialog"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="Command Palette"
          >
            <div className="d-flex align-items-center gap-2 px-3 py-3 border-bottom">
              <Search size={17} className="text-muted" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search CV, projects, or contact..."
                className="form-control border-0 shadow-none p-0 bg-transparent"
                style={{ fontSize: '0.95rem' }}
              />
              <button
                type="button"
                onClick={onClose}
                className="btn btn-sm btn-light border font-mono-tech"
                style={{ fontSize: '0.7rem' }}
              >
                ESC
              </button>
            </div>

            <div className="p-2" style={{ maxHeight: '55vh', overflowY: 'auto' }}>
              {filtered.length === 0 ? (
                <div className="text-center text-muted py-4 small">
                  No results for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={item.run}
                      className="w-100 btn btn-light bg-transparent border-0 text-start d-flex align-items-center justify-content-between px-3 py-2 rounded-3 mb-1"
                      style={{ transition: 'background-color 0.14s ease' }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f4f3ee')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <div className="d-flex align-items-center gap-2 overflow-hidden">
                        <span
                          className="d-inline-flex align-items-center justify-content-center rounded-2 bg-light border flex-shrink-0"
                          style={{ width: 28, height: 28 }}
                        >
                          <Icon size={14} />
                        </span>
                        <div className="text-truncate">
                          <div className="fw-semibold text-dark text-truncate" style={{ fontSize: '0.88rem' }}>
                            {item.label}
                          </div>
                          <div className="font-mono-tech text-muted" style={{ fontSize: '0.68rem' }}>
                            {item.group}
                          </div>
                        </div>
                      </div>
                      <span className="badge bg-light text-secondary border font-mono-tech ms-2">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
