'use client';

import { useEffect, useRef } from 'react';

/**
 * Global animated background — crimson particle constellation on a dark canvas.
 * Sits fixed behind all content (z -10, pointer-events none). Performance-conscious:
 * particle count scales with viewport, capped, and pauses when tab is hidden.
 */
export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let running = true;

    type P = { x: number; y: number; vx: number; vy: number; r: number };
    let particles: P[] = [];

    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // particle count scales with area, capped for performance
      const count = Math.min(90, Math.floor((width * height) / 16000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.6 + 0.6,
      }));
    };

    const LINK_DIST = 130;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Move + draw particles
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // wrap around edges
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(239, 68, 68, 0.55)';
        ctx.fill();
      }

      // Draw links between nearby particles + mouse
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.35;
            ctx.strokeStyle = `rgba(139, 0, 0, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // link to cursor — gives an interactive "pull" feel
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        if (mdist < 160) {
          const alpha = (1 - mdist / 160) * 0.5;
          ctx.strokeStyle = `rgba(239, 68, 68, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    const onMouse = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    const onVisibility = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(rafId);
      } else if (!running) {
        running = true;
        rafId = requestAnimationFrame(draw);
      }
    };

    resize();
    rafId = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouse);
    window.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden
      style={{ position: 'fixed', inset: 0, zIndex: -10, pointerEvents: 'none', overflow: 'hidden' }}
    >
      {/* Base gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 20% 0%, #1a0508 0%, #0a0a0a 45%, #050505 100%)',
      }} />

      {/* Slow-drifting glow orbs */}
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      {/* Particle constellation */}
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0 }} />

      {/* Subtle moving grid overlay */}
      <div className="bg-grid-move" />

      {/* Vignette to keep edges dark */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.7) 100%)',
      }} />

      <style>{`
        .bg-orb {
          position: absolute;
          border-radius: 9999px;
          filter: blur(70px);
          opacity: 0.5;
          will-change: transform;
        }
        .bg-orb-1 {
          width: 420px; height: 420px;
          background: radial-gradient(circle, rgba(139,0,0,0.45), transparent 70%);
          top: -80px; left: -60px;
          animation: orbFloat1 22s ease-in-out infinite;
        }
        .bg-orb-2 {
          width: 360px; height: 360px;
          background: radial-gradient(circle, rgba(185,28,28,0.35), transparent 70%);
          bottom: -100px; right: -40px;
          animation: orbFloat2 28s ease-in-out infinite;
        }
        .bg-orb-3 {
          width: 300px; height: 300px;
          background: radial-gradient(circle, rgba(220,38,38,0.25), transparent 70%);
          top: 40%; left: 55%;
          animation: orbFloat3 25s ease-in-out infinite;
        }
        @keyframes orbFloat1 {
          0%,100% { transform: translate(0,0) scale(1); }
          50%     { transform: translate(120px, 80px) scale(1.15); }
        }
        @keyframes orbFloat2 {
          0%,100% { transform: translate(0,0) scale(1); }
          50%     { transform: translate(-100px, -90px) scale(1.2); }
        }
        @keyframes orbFloat3 {
          0%,100% { transform: translate(0,0) scale(1); }
          50%     { transform: translate(-80px, 70px) scale(0.85); }
        }
        .bg-grid-move {
          position: absolute;
          inset: -2px;
          background-image:
            linear-gradient(rgba(139,0,0,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139,0,0,0.05) 1px, transparent 1px);
          background-size: 48px 48px;
          animation: gridDrift 18s linear infinite;
          mask-image: radial-gradient(ellipse at center, black 40%, transparent 85%);
          -webkit-mask-image: radial-gradient(ellipse at center, black 40%, transparent 85%);
        }
        @keyframes gridDrift {
          0%   { background-position: 0 0; }
          100% { background-position: 48px 48px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .bg-orb, .bg-grid-move { animation: none; }
        }
      `}</style>
    </div>
  );
}
