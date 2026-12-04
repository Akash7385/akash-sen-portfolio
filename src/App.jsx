import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import CommandPalette from './components/CommandPalette';
import ContactSection from './components/ContactSection';
import CustomCursor from './components/CustomCursor';
import ExperienceSection from './components/ExperienceSection';
import HeroSection from './components/HeroSection';
import NavbarDock from './components/NavbarDock';
import ProjectDrawer from './components/ProjectDrawer';
import ProjectsSection from './components/ProjectsSection';
import ResumeModal from './components/ResumeModal';
import SkillsSection from './components/SkillsSection';

const MARQUEE_ITEMS = [
  'REACT.JS',
  'NEXT.JS',
  'TYPESCRIPT',
  'REDUX TOOLKIT',
  'AI API UI',
  'BOOTSTRAP 5',
  'NODE.JS & MONGODB',
  'JEST & RTL',
  'SOCKET.IO & FIREBASE',
];

export default function App() {
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSection, setActiveSection] = useState('top');
  const [toast, setToast] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdkOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdkOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const sectionIds = ['top', 'projects', 'experience', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleCopyText = useCallback(async (text, message) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard fallback ignored if blocked
    }
    setToast(message);
    setTimeout(() => setToast(''), 2400);
  }, []);

  return (
    <div className="architectural-grid-bg min-vh-100 position-relative">
      <CustomCursor />

      <motion.div className="scroll-progress-bar" style={{ scaleX }} />

      <NavbarDock
        onOpenCv={() => setCvOpen(true)}
        onOpenCmdk={() => setCmdkOpen(true)}
        activeSection={activeSection}
      />

      <main>
        <HeroSection
          onCopyText={handleCopyText}
          onOpenCmdk={() => setCmdkOpen(true)}
          onOpenCv={() => setCvOpen(true)}
        />

        <div className="kinetic-marquee py-3 my-2" aria-label="Core Stack">
          <div className="kinetic-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="d-inline-flex align-items-center gap-3 px-4 font-mono-tech fw-semibold"
                style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)' }}
              >
                <span style={{ color: 'var(--accent-primary)' }}>✦</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <ProjectsSection onSelectProject={setSelectedProject} />
        <ExperienceSection />
        <SkillsSection onSelectProject={setSelectedProject} />
        <ContactSection onCopyText={handleCopyText} onOpenCv={() => setCvOpen(true)} />
      </main>

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />

      <ResumeModal open={cvOpen} onClose={() => setCvOpen(false)} />

      <CommandPalette
        open={cmdkOpen}
        onClose={() => setCmdkOpen(false)}
        onSelectProject={setSelectedProject}
        onOpenCv={() => setCvOpen(true)}
        onCopyText={handleCopyText}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="position-fixed bottom-0 end-0 m-4 px-3 py-2 rounded-pill bg-dark text-white shadow-lg d-inline-flex align-items-center gap-2 font-mono-tech small"
            style={{ zIndex: 1100 }}
          >
            <CheckCircle2 size={15} className="text-success" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
