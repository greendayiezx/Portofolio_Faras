'use client';

import { useState, useEffect } from 'react';
import { ChevronRight, Mail, Activity, ChevronDown } from 'lucide-react';

const techBadgeGroups = [
  { label: 'Web Dev', labelColor: 'text-blue-400', color: 'border-blue-900/50 bg-blue-950/10 text-blue-400', badges: ['Laravel', 'Node.js', 'Next.js', 'MySQL', 'Bootstrap', 'TypeScript', 'Tailwind CSS'] },
  { label: 'QA', labelColor: 'text-green-400', color: 'border-green-900/50 bg-green-950/10 text-green-400', badges: ['Playwright', 'Robot Framework', 'Postman', 'Katalon', 'Selenium', 'JMeter'] },
  { label: 'Security', labelColor: 'text-red-400', color: 'border-red-900/50 bg-red-950/10 text-red-400', badges: ['Burp Suite', 'Nmap', 'SQLMap', 'Gobuster', 'OWASP Top 10'] },
];

const roles = [
  {
    title: 'Full Stack', sub: 'Developer', color: 'text-red-600',
    desc: 'Building end-to-end web applications with Laravel, Node.js, Next.js, and MySQL — from REST API backends to responsive, production-ready frontends.',
  },
  {
    title: 'QA', sub: 'Engineer', color: 'text-orange-500',
    desc: 'Automation & manual testing with Playwright, Robot Framework, and Postman — ensuring software quality through E2E testing, API testing, and regression testing.',
  },
  {
    title: 'Security', sub: 'Analyst', color: 'text-yellow-500',
    desc: 'OWASP Top 10 penetration testing with Burp Suite, Nmap, and SQLMap — identifying and documenting vulnerabilities before they can be exploited.',
  },
];

const terminalLines = [
  '> Initializing system...',
  '> Loading modules... OK',
  '> Connecting to server... OK',
  '> SYSTEM READY',
];

function TerminalPanel() {
  const [lines, setLines] = useState<string[]>([]);
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < terminalLines.length) {
        setLines((prev) => [...prev, terminalLines[i]]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setCursor((c) => !c), 500);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative bg-[#0d0d0d] border border-[#8b0000]/40 rounded-sm font-mono text-xs p-4 neon-border">
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[#8b0000]/20">
        <div className="w-2.5 h-2.5 rounded-full bg-red-900" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-900" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-900" />
        <span className="ml-2 text-gray-600 text-xs">C:\Shell — dev@portfolio</span>
      </div>
      <div className="space-y-1 min-h-[80px]">
        {lines.map((line, i) => (
          <div
            key={i}
            className={`${line?.includes('READY')
              ? 'text-red-500 neon-text font-bold'
              : 'text-green-500'
              }`}
          >
            {line}
          </div>
        ))}
        {lines.length === terminalLines.length && (
          <div className="text-gray-400">
            C:\Portfolio&gt;{' '}
            <span className={`${cursor ? 'opacity-100' : 'opacity-0'} text-red-500`}>█</span>
          </div>
        )}
      </div>
    </div>
  );
}

function RadarChart() {
  // Blips appear at fixed angles; they "light up" as the sweep passes over them
  const blips = [
    { angle: 35, r: 44 },
    { angle: 120, r: 30 },
    { angle: 200, r: 50 },
    { angle: 290, r: 22 },
    { angle: 330, r: 38 },
  ];
  const toXY = (deg: number, rad: number) => {
    const a = (deg - 90) * (Math.PI / 180);
    return { x: 60 + rad * Math.cos(a), y: 60 + rad * Math.sin(a) };
  };

  return (
    <div className="relative flex items-center justify-center">
      <svg width="120" height="120" viewBox="0 0 120 120">
        <defs>
          {/* Sweep gradient — a fading wedge of green light */}
          <radialGradient id="radarSweep" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(34,197,94,0.45)" />
            <stop offset="100%" stopColor="rgba(34,197,94,0)" />
          </radialGradient>
        </defs>

        {/* Static grid rings */}
        <circle cx="60" cy="60" r="55" stroke="#1f3d1f" strokeWidth="0.6" fill="none" />
        <circle cx="60" cy="60" r="40" stroke="#1f3d1f" strokeWidth="0.6" fill="none" />
        <circle cx="60" cy="60" r="25" stroke="#1f3d1f" strokeWidth="0.6" fill="none" />
        <line x1="60" y1="5" x2="60" y2="115" stroke="#1f3d1f" strokeWidth="0.6" />
        <line x1="5" y1="60" x2="115" y2="60" stroke="#1f3d1f" strokeWidth="0.6" />

        {/* Rotating sweep wedge */}
        <g style={{ transformOrigin: '60px 60px', animation: 'radarSpin 3s linear infinite' }}>
          <path d="M60 60 L60 5 A55 55 0 0 1 99 21 Z" fill="url(#radarSweep)" />
          <line x1="60" y1="60" x2="60" y2="5" stroke="rgba(34,197,94,0.8)" strokeWidth="1" />
        </g>

        {/* Blips — pulse as if detected */}
        {blips.map((b, i) => {
          const { x, y } = toXY(b.angle, b.r);
          return (
            <circle key={i} cx={x} cy={y} r="2.2" fill="#22c55e"
              style={{ animation: `blipPulse 3s ease-in-out infinite`, animationDelay: `${(b.angle / 360) * 3}s` }} />
          );
        })}

        <circle cx="60" cy="60" r="2" fill="#22c55e" />
      </svg>

      <div className="absolute text-center pointer-events-none">
        <div className="text-green-400 text-xs font-bold" style={{ textShadow: '0 0 8px rgba(34,197,94,0.8)' }}>SCAN</div>
        <div className="text-green-700 text-[10px] tracking-widest">ACTIVE</div>
      </div>

      <style>{`
        @keyframes radarSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes blipPulse {
          0%, 100% { opacity: 0.15; r: 1.5px; }
          50%      { opacity: 1; r: 2.6px; }
        }
      `}</style>
    </div>
  );
}

function MetricCard({ label, value, unit, live }: { label: string; value: string; unit: string; live?: boolean }) {
  return (
    <div className="bg-[#0f0f0f] border border-[#8b0000]/25 px-3 py-2 rounded-sm">
      <div className="flex items-center gap-1.5">
        <div className="text-gray-600 text-xs uppercase tracking-widest">{label}</div>
        {live && <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />}
      </div>
      <div className="text-red-500 text-sm font-bold font-mono">
        {value}
        <span className="text-gray-500 text-xs ml-1">{unit}</span>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [visible, setVisible] = useState(true);
  const [latency, setLatency] = useState<string>('--');
  const [uptime, setUptime] = useState<string>('0s');
  const [load, setLoad] = useState<string>('--');

  // Role cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setRoleIdx((i) => (i + 1) % roles.length);
        setVisible(true);
      }, 400);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Real-time latency: measure navigation timing on mount, then re-ping every 10s
  useEffect(() => {
    const measure = () => {
      try {
        const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        if (nav) {
          const ms = Math.round(nav.responseEnd - nav.requestStart);
          setLatency(ms > 0 ? String(ms) : '< 1');
        }
      } catch { }
    };
    measure();
    // Re-measure by fetching favicon as a lightweight ping
    const ping = async () => {
      const t0 = performance.now();
      try { await fetch('/favicon.ico', { cache: 'no-store', mode: 'no-cors' }); } catch { }
      const ms = Math.round(performance.now() - t0);
      setLatency(String(ms));
    };
    const t = setInterval(ping, 10000);
    return () => clearInterval(t);
  }, []);

  // Real-time uptime: count from page load
  useEffect(() => {
    const t0 = Date.now();
    const fmt = (s: number) => {
      if (s < 60) return `${s}s`;
      if (s < 3600) return `${Math.floor(s / 60)}m ${s % 60}s`;
      return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m`;
    };
    const t = setInterval(() => setUptime(fmt(Math.floor((Date.now() - t0) / 1000))), 1000);
    return () => clearInterval(t);
  }, []);

  // Real-time load: measure frame delta (high = heavy load)
  useEffect(() => {
    let last = performance.now();
    let samples: number[] = [];
    let raf: number;
    const tick = (now: number) => {
      const delta = now - last;
      last = now;
      samples.push(delta);
      if (samples.length > 10) samples.shift();
      const avg = samples.reduce((a, b) => a + b, 0) / samples.length;
      // Normalize: 16ms = ideal (1.0 load), >50ms = high load
      const loadVal = Math.min(+(avg / 16).toFixed(2), 9.99);
      setLoad(loadVal.toFixed(2));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const role = roles[roleIdx];

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center grid-bg overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-950/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-red-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT: Text content */}
          <div className="space-y-6 animate-float" style={{ animationDuration: '6s' }}>
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 border border-[#8b0000]/40 bg-[#2d0b0f]/30 px-3 py-1.5 rounded-sm">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
              <span className="text-xs font-mono text-red-400 tracking-widest uppercase">
                Available for Work
              </span>
            </div>

            {/* Headline */}
            <div>
              <div className="text-gray-600 text-xs font-mono tracking-widest uppercase mb-2">
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span
                  className="text-white transition-all duration-300"
                  style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(-8px)' }}
                >
                  {role.title}
                </span>
                <br />
                <span
                  className={`${role.color} neon-text transition-all duration-300`}
                  style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(8px)' }}
                >
                  {role.sub}
                </span>
              </h1>
              <div className="flex gap-1.5 mt-3">
                {roles.map((_, i) => (
                  <span
                    key={i}
                    className={`h-0.5 rounded-full transition-all duration-300 ${i === roleIdx ? 'w-6 bg-red-500' : 'w-2 bg-gray-700'}`}
                  />
                ))}
              </div>
            </div>

            {/* Description */}
            <p
              className="text-gray-400 text-sm leading-relaxed max-w-md font-mono transition-all duration-300"
              style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(6px)' }}
            >
              {role.desc}
            </p>

            {/* Tech badges */}
            <div className="space-y-3">
              <div className="text-red-500 text-base font-mono font-bold tracking-widest neon-text">STACK</div>
              {techBadgeGroups.map((group) => (
                <div key={group.label} className="flex items-start gap-3">
                  <span className={`text-[11px] font-mono font-bold uppercase tracking-widest pt-1 w-16 shrink-0 ${group.labelColor}`}>
                    {group.label}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.badges.map((tech) => (
                      <span
                        key={tech}
                        className={`text-xs font-mono px-2 py-0.5 border rounded-sm cursor-default transition-all duration-200 ${group.color}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => handleNavClick('#portfolio')}
                className="group relative flex items-center gap-2 bg-[#8b0000] hover:bg-red-700 text-white text-xs font-mono tracking-widest uppercase px-6 py-3 rounded-sm transition-all duration-200 neon-border overflow-hidden"
              >
                <span className="relative z-10">Projects</span>
                <ChevronRight size={14} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                <span className="absolute inset-0 bg-red-600 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              </button>
              <button
                onClick={() => handleNavClick('#contact')}
                className="flex items-center gap-2 border border-[#8b0000]/60 hover:border-red-700 text-gray-300 hover:text-white text-xs font-mono tracking-widest uppercase px-6 py-3 rounded-sm transition-all duration-200 hover:bg-[#8b0000]/10"
              >
                <Mail size={14} />
                Contact
              </button>
            </div>
          </div>

          {/* RIGHT: Dashboard panel */}
          <div className="space-y-3">
            {/* Header bar */}
            <div className="flex items-center justify-between border border-[#8b0000]/30 bg-[#0d0d0d] px-4 py-2 rounded-sm">
              <div className="flex items-center gap-2">
                <Activity size={14} className="text-red-600" />
                <span className="text-xs font-mono text-red-500 tracking-widest uppercase">
                  Command Center
                </span>
              </div>
              <span className="text-xs font-mono text-gray-600">v2.4.1</span>
            </div>

            {/* Metrics row */}
            <div className="grid grid-cols-3 gap-2">
              <MetricCard label="Latency" value={latency} unit="ms" live />
              <MetricCard label="Session" value={uptime} unit="" live />
              <MetricCard label="Load" value={load} unit="x" live />
            </div>

            {/* Terminal */}
            <TerminalPanel />

            {/* Radar + status */}
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-[#0d0d0d] border border-[#8b0000]/30 rounded-sm p-3 flex items-center justify-center neon-border">
                <RadarChart />
              </div>
              <div className="bg-[#0d0d0d] border border-[#8b0000]/30 rounded-sm p-3 space-y-2">
                <div className="text-xs font-mono text-gray-600 uppercase tracking-widest">
                  Status Log
                </div>
                {[
                  { dot: 'bg-green-500', text: 'QA Testing — ACTIVE' },
                  { dot: 'bg-green-500', text: 'Web Dev — ACTIVE' },
                  { dot: 'bg-yellow-500', text: 'Security — SCANNING' },
                  { dot: 'bg-red-500', text: 'Pentest — READY' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className={`w-1.5 h-1.5 rounded-full ${item.dot} animate-pulse`} />
                    <span className="text-xs font-mono text-gray-500">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Progress bars */}
            <div className="bg-[#0d0d0d] border border-[#8b0000]/30 rounded-sm p-3 space-y-2 neon-border">
              <div className="text-xs font-mono text-gray-600 uppercase tracking-widest mb-1">
                Skill Matrix
              </div>
              {[
                { label: 'QA / Automation', pct: 88 },
                { label: 'Web Development', pct: 82 },
                { label: 'Security Testing', pct: 70 },
              ].map((s) => (
                <div key={s.label} className="space-y-0.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-gray-500">{s.label}</span>
                    <span className="text-red-600">{s.pct}%</span>
                  </div>
                  <div className="h-1 bg-[#1a0a0a] rounded-full">
                    <div
                      className="h-1 bg-gradient-to-r from-red-900 to-red-600 rounded-full"
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Simple scroll hint */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 z-10 pointer-events-none">
        <ChevronDown size={18} className="text-gray-700 animate-bounce" />
        <span className="text-[10px] font-mono text-gray-700 tracking-widest uppercase">scroll</span>
      </div>
    </section>
  );
}
