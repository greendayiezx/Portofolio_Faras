'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Terminal } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#8b0000]/40'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('#home')}
            className="flex items-center gap-2.5 group"
          >
            {/* Hexagon badge */}
            <div className="relative flex items-center justify-center w-9 h-9 transition-transform duration-300 group-hover:scale-110">
              <svg viewBox="0 0 40 40" fill="none" className="absolute inset-0 w-full h-full drop-shadow-[0_0_6px_rgba(239,68,68,0.5)]">
                <defs>
                  <linearGradient id="fpGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#ef4444" />
                    <stop offset="55%" stopColor="#8b0000" />
                    <stop offset="100%" stopColor="#4a0e17" />
                  </linearGradient>
                </defs>
                {/* Outer hexagon */}
                <polygon
                  points="20,2 36,11 36,29 20,38 4,29 4,11"
                  fill="url(#fpGrad)"
                  stroke="#ef4444"
                  strokeWidth="1.5"
                />
                {/* Inner hexagon ring */}
                <polygon
                  points="20,7 31,13.5 31,26.5 20,33 9,26.5 9,13.5"
                  fill="none"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="0.8"
                />
                {/* Rotating accent corner */}
                <circle cx="20" cy="2" r="1.6" fill="#fff" className="origin-center animate-spin-slow" style={{ transformBox: 'fill-box' }} />
              </svg>
              <span className="relative z-10 text-white font-black text-sm tracking-tighter leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                FP
              </span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-mono font-bold text-sm tracking-widest">
                FARAS
              </span>
              <span className="text-red-600 font-mono text-[9px] tracking-[0.2em] uppercase">
                Portfolio
              </span>
            </div>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="relative px-4 py-2 text-xs tracking-widest uppercase text-gray-400 hover:text-white transition-colors duration-200 group font-mono"
              >
                <span className="text-red-800 opacity-0 group-hover:opacity-100 transition-opacity">
                  [{' '}
                </span>
                {link.label}
                <span className="text-red-800 opacity-0 group-hover:opacity-100 transition-opacity">
                  {' '}]
                </span>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-red-700 group-hover:w-3/4 transition-all duration-300" />
              </button>
            ))}
          </div>


          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-400 hover:text-red-500 transition-colors"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-[#0d0d0d] border-t border-[#8b0000]/30 px-4 py-2">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.href)}
              className="w-full text-left px-2 py-3 text-xs tracking-widest uppercase text-gray-400 hover:text-red-500 transition-colors font-mono border-b border-[#8b0000]/10 last:border-0"
            >
              <span className="text-red-800 mr-2">&gt;</span>
              {link.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
