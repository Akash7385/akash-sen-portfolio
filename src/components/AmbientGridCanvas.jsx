import { useEffect, useRef } from 'react';

export default function AmbientGridCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    let animationId;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || 720;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handleLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mouseleave', handleLeave);
    

    let tick = 0;
    const spacing = 34;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      tick += 0.018;

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const baseX = i * spacing;
          const baseY = j * spacing;

          let drawX = baseX;
          let drawY = baseY;
          let radius = 1.15;
          let alpha = 0.14;
          let fill = '17, 19, 21';

          if (pointer.active && !prefersReduced) {
            const dx = pointer.x - baseX;
            const dy = pointer.y - baseY;
            const dist = Math.hypot(dx, dy);
            const maxDist = 175;

            if (dist < maxDist) {
              const force = (1 - dist / maxDist);
              const angle = Math.atan2(dy, dx);
              drawX -= Math.cos(angle) * force * 10;
              drawY -= Math.sin(angle) * force * 10;
              radius = 1.15 + force * 1.9;
              alpha = 0.16 + force * 0.45;
              fill = force > 0.45 ? '255, 77, 0' : '15, 98, 254';
            }
          } else if (!prefersReduced) {
            const wave = Math.sin(i * 0.25 + tick) * Math.cos(j * 0.25 + tick);
            alpha = 0.09 + (wave + 1) * 0.045;
          }

          ctx.beginPath();
          ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${fill}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        animationId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        maskImage: 'radial-gradient(ellipse 85% 85% at 50% 45%, black 55%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 85% 85% at 50% 45%, black 55%, transparent 100%)',
      }}
    />
  );
}
