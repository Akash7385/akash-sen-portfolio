import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState('');
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target?.closest?.('[data-cursor]');
      setLabel(target ? target.getAttribute('data-cursor') || '' : '');
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const hasLabel = Boolean(label);

  return (
    <motion.div
      aria-hidden="true"
      className="custom-cursor-pill d-none d-lg-flex align-items-center justify-content-center"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
        opacity: visible ? 1 : 0,
        width: hasLabel ? 'auto' : 16,
        height: hasLabel ? 28 : 16,
        padding: hasLabel ? '0 12px' : 0,
        backgroundColor: hasLabel ? '#111315' : 'rgba(255, 77, 0, 0.14)',
        border: hasLabel ? '1px solid #111315' : '1.5px solid rgba(255, 77, 0, 0.65)',
        color: '#ffffff',
        fontFamily: 'var(--font-mono)',
        fontSize: '10px',
        fontWeight: 600,
        letterSpacing: '0.08em',
        boxShadow: hasLabel ? '0 8px 20px rgba(17, 19, 21, 0.25)' : 'none',
      }}
    >
      {label}
    </motion.div>
  );
}
