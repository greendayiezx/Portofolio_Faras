'use client';

import { useState, useEffect } from 'react';

const NAME_LETTERS = 'FARAS PERDANA'.split('');

export default function WelcomeIntro({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  // step 0 = black screen
  // step 1 = curtain lines appear
  // step 2 = name letters drop in
  // step 3 = subtitle + scroll hint appear
  // step 4 = exit (curtains slide out, content reveals)
  const [exiting, setExiting] = useState(false);
  const [letterIdx, setLetterIdx] = useState(0);
  const [strike, setStrike] = useState(false); // lightning flash on the name

  const dismiss = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => { document.body.style.overflow = ''; onDone(); }, 900);
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    const t1 = setTimeout(() => setStep(1), 200);
    const t2 = setTimeout(() => setStep(2), 700);

    // Stagger letters
    let letterTimer: ReturnType<typeof setTimeout>;
    const startLetters = () => {
      let i = 0;
      const tick = () => {
        setLetterIdx(i + 1);
        i++;
        if (i < NAME_LETTERS.length) {
          letterTimer = setTimeout(tick, 60);
        }
      };
      letterTimer = setTimeout(tick, 0);
    };
    const t3 = setTimeout(startLetters, 700);
    const t4 = setTimeout(() => setStep(3), 1700);

    // Lightning strike on the name right after the letters land
    const strikeTimers: ReturnType<typeof setTimeout>[] = [];
    const fireStrike = () => {
      setStrike(true);
      strikeTimers.push(setTimeout(() => setStrike(false), 650));
    };
    strikeTimers.push(setTimeout(fireStrike, 1500));
    // Re-strike periodically while the user lingers on the welcome screen
    const strikeInterval = setInterval(fireStrike, 3800);

    const onScroll = (e: Event) => { e.preventDefault(); dismiss(); };
    window.addEventListener('wheel', onScroll, { once: true, passive: false });
    window.addEventListener('touchmove', onScroll, { once: true, passive: false });

    return () => {
      [t1, t2, t3, t4].forEach(clearTimeout);
      strikeTimers.forEach(clearTimeout);
      clearInterval(strikeInterval);
      clearTimeout(letterTimer);
      document.body.style.overflow = '';
      window.removeEventListener('wheel', onScroll);
      window.removeEventListener('touchmove', onScroll);
    };
  }, []);

  return (
    <div
      onClick={step >= 3 ? dismiss : undefined}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: '#000',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden', cursor: step >= 3 ? 'pointer' : 'default',
      }}
    >
      <style>{`
        @keyframes lineSlideIn {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        @keyframes letterDrop {
          0%   { opacity: 0; transform: translateY(-60px) rotateX(90deg); }
          60%  { opacity: 1; transform: translateY(6px) rotateX(-10deg); }
          100% { opacity: 1; transform: translateY(0) rotateX(0deg); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes roleIn {
          from { opacity: 0; transform: translateX(-16px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes curtainLeft {
          from { transform: translateX(0); }
          to   { transform: translateX(-100%); }
        }
        @keyframes curtainRight {
          from { transform: translateX(0); }
          to   { transform: translateX(100%); }
        }
        @keyframes scanline {
          0%   { top: -4px; }
          100% { top: 100%; }
        }
        @keyframes glitchH {
          0%,100% { transform: translate(0); opacity:1; }
          20%     { transform: translate(-3px, 0); opacity:0.8; }
          40%     { transform: translate(3px, 0);  opacity:0.9; }
          60%     { transform: translate(-2px, 0); opacity:1; }
          80%     { transform: translate(2px, 0);  opacity:0.8; }
        }
        @keyframes blinkCaret {
          0%,100% { opacity:1; } 50% { opacity:0; }
        }
        @keyframes pulseGlow {
          0%,100% { box-shadow: 0 0 14px rgba(139,0,0,0.35); border-color: #8b0000; }
          50%     { box-shadow: 0 0 26px rgba(239,68,68,0.7); border-color: #ef4444; }
        }
        @keyframes bounceDown {
          0%,100% { transform: translateY(0); opacity: 0.6; }
          50%     { transform: translateY(8px); opacity: 1; }
        }
        @keyframes boltFlicker {
          0%   { opacity: 0; }
          8%   { opacity: 1; }
          16%  { opacity: 0; }
          24%  { opacity: 1; }
          40%  { opacity: 0.2; }
          52%  { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes nameShake {
          0%,100% { transform: translate(0,0); }
          20%     { transform: translate(-2px, 1px); }
          40%     { transform: translate(2px, -1px); }
          60%     { transform: translate(-1px, 1px); }
          80%     { transform: translate(1px, 0); }
        }
        @keyframes screenFlash {
          0%   { opacity: 0; }
          6%   { opacity: 0.55; }
          14%  { opacity: 0; }
          26%  { opacity: 0.3; }
          36%  { opacity: 0; }
          100% { opacity: 0; }
        }
        @keyframes barsIn {
          from { opacity:0; height:0; }
          to   { opacity:1; height:3px; }
        }
        .curtain-exit-left  { animation: curtainLeft  0.8s cubic-bezier(0.76,0,0.24,1) forwards; }
        .curtain-exit-right { animation: curtainRight 0.8s cubic-bezier(0.76,0,0.24,1) forwards; }
      `}</style>

      {/* Lightning screen flash */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 18, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at 50% 38%, rgba(220,235,255,0.9), rgba(147,197,253,0.25) 40%, transparent 70%)',
        opacity: 0,
        animation: strike ? 'screenFlash 0.65s steps(1) both' : 'none',
      }} />

      {/* Scanline */}
      <div style={{
        position: 'absolute', left: 0, right: 0, height: 3, zIndex: 20,
        background: 'linear-gradient(transparent, rgba(239,68,68,0.15), transparent)',
        animation: 'scanline 2.5s linear infinite',
        pointerEvents: 'none',
      }} />

      {/* Grid */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        opacity: step >= 1 ? 1 : 0,
        transition: 'opacity 0.8s ease',
      }} />

      {/* Vignette */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.85) 100%)',
      }} />

      {/* Left curtain */}
      <div
        className={exiting ? 'curtain-exit-left' : ''}
        style={{
          position: 'absolute', inset: 0, right: '50%',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #0d0d0d 100%)',
          zIndex: 10,
        }}
      />
      {/* Right curtain */}
      <div
        className={exiting ? 'curtain-exit-right' : ''}
        style={{
          position: 'absolute', inset: 0, left: '50%',
          background: 'linear-gradient(225deg, #0a0a0a 0%, #0d0d0d 100%)',
          zIndex: 10,
        }}
      />

      {/* Corner brackets */}
      {[
        { top: 28, left: 28, bt: '2px solid #8b0000', bl: '2px solid #8b0000' },
        { top: 28, right: 28, bt: '2px solid #8b0000', br: '2px solid #8b0000' },
        { bottom: 28, left: 28, bb: '2px solid #8b0000', bl: '2px solid #8b0000' },
        { bottom: 28, right: 28, bb: '2px solid #8b0000', br: '2px solid #8b0000' },
      ].map(({ bt, bl, br, bb, ...pos }, i) => (
        <div key={i} style={{
          position: 'absolute', width: 28, height: 28, zIndex: 15,
          borderTop: bt, borderLeft: bl, borderRight: br, borderBottom: bb,
          opacity: step >= 1 ? 1 : 0,
          transform: step >= 1 ? 'scale(1)' : 'scale(0.5)',
          transition: `all 0.5s cubic-bezier(0.22,1,0.36,1) ${0.1 + i * 0.07}s`,
          ...pos,
        }} />
      ))}

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 15, textAlign: 'center', padding: '0 24px' }}>

        {/* Top accent line */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 16, marginBottom: 28,
          opacity: step >= 1 ? 1 : 0,
          transition: 'opacity 0.5s ease 0.3s',
        }}>
          <div style={{
            flex: 1, height: 1,
            background: 'linear-gradient(90deg, transparent, #8b0000)',
            transformOrigin: 'right',
            animation: step >= 1 ? 'lineSlideIn 0.7s cubic-bezier(0.22,1,0.36,1) 0.3s both' : 'none',
          }} />
          <span style={{ color: '#8b0000', fontFamily: 'monospace', fontSize: 10, letterSpacing: 5, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
            ◆ Portfolio ◆
          </span>
          <div style={{
            flex: 1, height: 1,
            background: 'linear-gradient(90deg, #8b0000, transparent)',
            transformOrigin: 'left',
            animation: step >= 1 ? 'lineSlideIn 0.7s cubic-bezier(0.22,1,0.36,1) 0.3s both' : 'none',
          }} />
        </div>

        {/* Name letters + lightning */}
        <div style={{
          position: 'relative',
          display: 'flex', justifyContent: 'center', flexWrap: 'wrap',
          gap: 2, marginBottom: 4, perspective: 800,
          animation: strike ? 'nameShake 0.45s ease' : 'none',
        }}>
          {NAME_LETTERS.map((char, i) => (
            <span key={i} style={{
              display: 'inline-block',
              fontSize: 'clamp(2rem, 6vw, 4.5rem)',
              fontWeight: 900,
              color: char === ' ' ? 'transparent' : '#fff',
              letterSpacing: '-0.01em',
              fontFamily: 'system-ui, sans-serif',
              opacity: i < letterIdx ? 1 : 0,
              animation: i < letterIdx ? `letterDrop 0.5s cubic-bezier(0.22,1,0.36,1) both` : 'none',
              textShadow: strike ? '0 0 12px #fff, 0 0 28px #93c5fd, 0 0 48px #3b82f6' : 'none',
              transition: 'text-shadow 0.1s ease',
              minWidth: char === ' ' ? 16 : 'auto',
            }}>
              {char === ' ' ? ' ' : char}
            </span>
          ))}

          {/* Lightning bolt striking the name */}
          <svg
            viewBox="0 0 200 260"
            preserveAspectRatio="none"
            style={{
              position: 'absolute', left: '50%', top: '-130%',
              transform: 'translateX(-30%)',
              width: 120, height: '230%',
              pointerEvents: 'none',
              opacity: strike ? 1 : 0,
              animation: strike ? 'boltFlicker 0.65s steps(1) both' : 'none',
              filter: 'drop-shadow(0 0 8px #93c5fd) drop-shadow(0 0 18px #3b82f6)',
            }}
          >
            <polyline
              points="120,0 80,90 110,100 60,200 95,150 70,155 130,60 100,70 140,10"
              fill="none"
              stroke="#eaf3ff"
              strokeWidth="4"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Subtitle line */}
        <div style={{
          height: 3,
          background: 'linear-gradient(90deg, transparent, #ef4444, #8b0000, transparent)',
          marginBottom: 20,
          opacity: step >= 3 ? 1 : 0,
          transform: step >= 3 ? 'scaleX(1)' : 'scaleX(0)',
          transition: 'all 0.6s cubic-bezier(0.22,1,0.36,1)',
        }} />

        {/* Welcome text */}
        <div style={{
          opacity: step >= 3 ? 1 : 0,
          transform: step >= 3 ? 'translateY(0)' : 'translateY(16px)',
          transition: 'all 0.6s ease 0.1s',
        }}>
          <p style={{
            color: '#777', fontFamily: 'monospace', fontSize: 12,
            letterSpacing: 5, textTransform: 'uppercase', margin: 0,
          }}>
            Welcome to my Portfolio
          </p>
        </div>

        {/* Scroll hint — prominent call to action */}
        <div style={{
          marginTop: 56,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
          opacity: step >= 3 ? 1 : 0,
          transform: step >= 3 ? 'translateY(0)' : 'translateY(12px)',
          transition: 'opacity 0.6s ease 0.6s, transform 0.6s ease 0.6s',
        }}>
          <span style={{
            color: '#fff', fontFamily: 'monospace', fontSize: 14, fontWeight: 700,
            letterSpacing: 6, textTransform: 'uppercase',
            padding: '12px 28px',
            border: '1px solid #8b0000',
            borderRadius: 4,
            background: 'rgba(139,0,0,0.12)',
            boxShadow: '0 0 18px rgba(139,0,0,0.4)',
            animation: 'pulseGlow 1.8s ease-in-out infinite',
          }}>
            Scroll to Enter
          </span>
          {/* Bouncing chevron */}
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
            stroke="#ef4444" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
            style={{ animation: 'bounceDown 1.4s ease-in-out infinite' }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>

      {/* Bottom progress bar */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 15 }}>
        <div style={{
          height: 2,
          background: 'linear-gradient(90deg, #8b0000, #ef4444, #ff6b6b, #ef4444, #8b0000)',
          backgroundSize: '200% 100%',
          opacity: step >= 1 ? 1 : 0,
          transition: 'opacity 0.3s',
          animation: step >= 1 ? 'barsIn 0.3s ease both, shimmer 2s linear infinite' : 'none',
        }} />
      </div>

      <style>{`
        @keyframes shimmer {
          0%   { background-position: 0% 0%; }
          100% { background-position: 200% 0%; }
        }
      `}</style>
    </div>
  );
}
