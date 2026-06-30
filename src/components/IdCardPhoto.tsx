'use client';

import { useRef, useEffect } from 'react';
import Image from 'next/image';

export default function IdCardPhoto() {
  const pendulumRef = useRef<HTMLDivElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);
  const angle = useRef(8 * (Math.PI / 180)); // start slightly tilted
  const velocity = useRef(0);
  const isDragging = useRef(false);
  const prevAngle = useRef(0);
  const prevTime = useRef(0);
  const rafId = useRef<number>(0);

  const L = 180; // pendulum arm length px
  const G = 1400; // gravity (lower = easier to loop a full 360°)
  const DAMP = 0.993; // less damping so spins persist longer
  // No angle clamp — card can rotate a full 360° around the anchor

  const getAnchorCenter = () => {
    if (!anchorRef.current) return { x: 0, y: 0 };
    const r = anchorRef.current.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  const angleFromPointer = (clientX: number, clientY: number) => {
    const { x, y } = getAnchorCenter();
    return Math.atan2(clientX - x, clientY - y);
  };

  const applyTransform = (a: number) => {
    if (pendulumRef.current) {
      pendulumRef.current.style.transform = `rotate(${a}rad)`;
    }
  };

  useEffect(() => {
    let last = performance.now();

    const tick = (now: number) => {
      if (!isDragging.current) {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        const alpha = -(G / L) * Math.sin(angle.current);
        velocity.current = (velocity.current + alpha * dt) * DAMP;
        angle.current = angle.current + velocity.current * dt;
        applyTransform(angle.current);
      } else {
        last = now;
      }
      rafId.current = requestAnimationFrame(tick);
    };

    rafId.current = requestAnimationFrame(tick);
    return () => { if (rafId.current) cancelAnimationFrame(rafId.current); };
  }, []);

  // Mouse handlers
  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    isDragging.current = true;
    velocity.current = 0;
    prevAngle.current = angleFromPointer(e.clientX, e.clientY);
    prevTime.current = performance.now();
  };

    // Unwrap raw atan2 angle (range -π..π) so it stays continuous across the
    // ±180° seam — lets the user drag the card around in full circles.
    const unwrap = (raw: number) => {
      let delta = raw - prevAngle.current;
      while (delta > Math.PI) delta -= 2 * Math.PI;
      while (delta < -Math.PI) delta += 2 * Math.PI;
      return angle.current + delta;
    };

    const handleDrag = (clientX: number, clientY: number) => {
      const raw = angleFromPointer(clientX, clientY);
      const a = unwrap(raw);
      const now = performance.now();
      const dt = (now - prevTime.current) / 1000 || 0.016;
      velocity.current = (a - angle.current) / dt;
      prevAngle.current = raw;
      prevTime.current = now;
      angle.current = a;
      applyTransform(a);
    };

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      handleDrag(e.clientX, e.clientY);
    };

    const onUp = () => { isDragging.current = false; };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDragging.current) return;
      e.preventDefault();
      const t = e.touches[0];
      handleDrag(t.clientX, t.clientY);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onUp);
    };
  }, []);

  const onTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    velocity.current = 0;
    const t = e.touches[0];
    prevAngle.current = angleFromPointer(t.clientX, t.clientY);
    prevTime.current = performance.now();
  };

  return (
    <div className="flex flex-col items-center select-none" style={{ minHeight: 520, animation: 'dropIn 1s cubic-bezier(0.22,1,0.36,1) forwards' }}>
      <style>{`
        @keyframes dropIn {
          0%   { opacity: 0; transform: translateY(-120px); }
          60%  { opacity: 1; transform: translateY(12px); }
          80%  { transform: translateY(-6px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      {/* Anchor bolt */}
      <div ref={anchorRef} className="relative z-20">
        <div className="w-5 h-5 rounded-full bg-gradient-to-b from-gray-400 to-gray-600 border border-gray-500 shadow-lg" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gray-800" />
      </div>

      {/* Pendulum — rotates from top center */}
      <div
        ref={pendulumRef}
        onMouseDown={onMouseDown}
        onTouchStart={onTouchStart}
        style={{
          transformOrigin: 'top center',
          cursor: 'grab',
          willChange: 'transform',
          marginTop: -10,
        }}
      >
        {/* Lanyard strap */}
        <div className="flex flex-col items-center">
          {/* Lanyard text strip */}
          <div
            style={{
              width: 22,
              height: 200,
              background: 'linear-gradient(180deg, #1a1a1a 0%, #111 100%)',
              borderLeft: '1px solid #333',
              borderRight: '1px solid #333',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <span style={{
              fontSize: 7,
              fontFamily: 'monospace',
              color: '#666',
              letterSpacing: 2,
              writingMode: 'vertical-rl',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}>
              ID CARD · ID CARD · ID CARD
            </span>
          </div>

          {/* Clip/hook */}
          <div style={{
            width: 14,
            height: 10,
            background: '#888',
            borderRadius: '0 0 4px 4px',
            border: '1px solid #aaa',
          }} />

          {/* ID Card */}
          <div
            style={{
              width: 220,
              background: 'linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)',
              borderRadius: 14,
              padding: 14,
              boxShadow: '0 16px 48px rgba(0,0,0,0.7), 0 0 0 1px rgba(139,0,0,0.3)',
              border: '1px solid rgba(139,0,0,0.4)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Red accent top bar */}
            <div style={{
              height: 4,
              background: 'linear-gradient(90deg, #8b0000, #ef4444, #8b0000)',
              borderRadius: 2,
              marginBottom: 12,
            }} />

            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: 10 }}>
              <div style={{ fontSize: 8, color: '#ef4444', fontFamily: 'monospace', letterSpacing: 3, textTransform: 'uppercase' }}>
                ◆ IDENTITY CARD ◆
              </div>
            </div>

            {/* Photo */}
            <div style={{
              width: '100%',
              height: 210,
              position: 'relative',
              overflow: 'hidden',
              borderRadius: 8,
              border: '1px solid rgba(139,0,0,0.4)',
              filter: 'none',
            }}>
              <Image
                src="/images/Faras Perdana Subianto Putra_Foto Formal.jpeg"
                alt="Faras Perdana Subianto Putra"
                fill
                className="object-cover object-top"
              />
            </div>

            {/* Info */}
            <div style={{ textAlign: 'center', marginTop: 10, paddingTop: 8, borderTop: '1px solid rgba(139,0,0,0.2)' }}>
              <div style={{ fontSize: 11, fontWeight: 'bold', color: '#fff', fontFamily: 'monospace', letterSpacing: 1 }}>
                FARAS PERDANA
              </div>
              <div style={{ fontSize: 9, color: '#ef4444', fontFamily: 'monospace', marginTop: 2, letterSpacing: 2 }}>
                QA ENGINEER
              </div>
              <div style={{ fontSize: 8, color: '#555', fontFamily: 'monospace', marginTop: 4 }}>
                Telkom University · 2026
              </div>
            </div>

            {/* Barcode decoration */}
            <div style={{ display: 'flex', gap: 2, justifyContent: 'center', marginTop: 8 }}>
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} style={{
                  width: i % 3 === 0 ? 3 : 1.5,
                  height: 14,
                  background: i % 5 === 0 ? '#ef4444' : '#333',
                  borderRadius: 1,
                }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="text-gray-700 text-[10px] font-mono mt-4 animate-pulse">drag to spin ↻ 360°</p>
    </div>
  );
}
