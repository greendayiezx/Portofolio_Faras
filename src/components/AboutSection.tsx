'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Download, FolderOpen, X, FileText, Eye } from 'lucide-react';
import IdCardPhoto from './IdCardPhoto';

const stats = [
  { value: '6', label: 'Total Projects', icon: '⬡', onClick: 'projects' },
  { value: '5', label: 'Certificates', icon: '◈', onClick: 'certificates' },
  { value: '1+ Yr', label: 'Experience', icon: '◉', onClick: null },
];

export default function AboutSection() {
  const [showCvModal, setShowCvModal] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Lock background scroll while CV modal is open
  useEffect(() => {
    document.body.style.overflow = showCvModal ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showCvModal]);

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewCertificates = () => {
    window.dispatchEvent(new CustomEvent('openCertificatesTab'));
    const el = document.getElementById('portfolio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleViewProjects = () => {
    window.dispatchEvent(new CustomEvent('openProjectsTab'));
    const el = document.getElementById('portfolio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-80 h-80 bg-red-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-red-500 font-mono text-lg font-bold tracking-widest neon-text">&gt; ABOUT</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#8b0000]/60 to-transparent" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT: Text */}
          <div className="space-y-6 order-2 lg:order-1">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                About <span className="text-red-600 neon-text">Me</span>
              </h2>
              <p className="text-red-400 text-sm font-mono mt-2 tracking-wider neon-text">
                [ Web Developer &amp; Quality Assurance &amp; Security Analyst ]
              </p>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed font-mono">
              <span className="text-red-400">Bachelor of Information Technology</span> graduate from
              Telkom University with professional experience as a Web Developer and
              Software Quality Assurance across education and technology industries.
            </p>
            <p className="text-gray-500 text-sm leading-relaxed font-mono">
              Skilled in end-to-end web application development using{' '}
              <span className="text-red-400">Laravel, JavaScript, MySQL, HTML, and CSS</span>,
              with hands-on experience in automation testing using{' '}
              <span className="text-red-400">Robot Framework</span> and{' '}
              <span className="text-red-400">Playwright</span>. Currently focused on
              advancing a career in <span className="text-red-400">Quality Assurance (QA)</span>.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => setShowCvModal(true)}
                className="group flex items-center gap-2 bg-[#8b0000] hover:bg-red-700 text-white text-xs font-mono tracking-widest uppercase px-5 py-2.5 rounded-sm transition-all duration-200 neon-border"
              >
                <Eye size={13} />
                View CV
              </button>
              <button
                onClick={() => handleNavClick('#portfolio')}
                className="flex items-center gap-2 border border-[#8b0000]/50 hover:border-red-700 text-gray-300 hover:text-white text-xs font-mono tracking-widest uppercase px-5 py-2.5 rounded-sm transition-all duration-200 hover:bg-[#8b0000]/10"
              >
                <FolderOpen size={13} />
                View Projects
              </button>
            </div>
          </div>

          {/* RIGHT: ID Card Photo */}
          <div className="flex justify-center order-1 lg:order-2">
            <div className="relative">
              <IdCardPhoto />
              {/* invisible placeholder to maintain space — Badge */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0">
                <span className="text-xs font-mono text-red-600 border border-[#8b0000]/40 bg-[#0a0a0a] px-3 py-1 rounded-sm">
                  &lt; QA Engineer /&gt;
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              onClick={stat.onClick === 'certificates' ? handleViewCertificates : stat.onClick === 'projects' ? handleViewProjects : undefined}
              className={`relative bg-[#0d0d0d] border border-[#8b0000]/30 rounded-sm p-6 text-center group hover:border-red-700 transition-all duration-300 neon-border-hover corner-bracket overflow-hidden ${stat.onClick ? 'cursor-pointer' : ''}`}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-[#8b0000]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="text-red-800 text-2xl mb-2">{stat.icon}</div>
              <div className="text-3xl sm:text-4xl font-bold text-red-500 font-mono neon-text">
                {stat.value}
              </div>
              <div className="text-gray-500 text-xs font-mono uppercase tracking-widest mt-1">
                {stat.label}
              </div>
              {stat.onClick && (
                <div className="text-[10px] font-mono text-red-900 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  click to view →
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CV Modal — portal to document.body so it escapes any transformed ancestor
          (transform breaks position:fixed) and truly covers the viewport */}
      {mounted && showCvModal && createPortal(
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.92)', display: 'flex', flexDirection: 'column' }}
          onClick={() => setShowCvModal(false)}
        >
          {/* Header — fixed at top, never scrolls away */}
          <div
            className="flex items-center justify-between px-5 py-3 border-b border-[#8b0000]/30 bg-[#0a0a0a] flex-shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <FileText size={15} className="text-red-600" />
              <span className="text-white text-sm font-mono">CV — Faras Perdana Subianto Putra</span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="/cv.pdf"
                download
                className="flex items-center gap-1.5 border border-[#8b0000]/40 hover:border-red-600 text-gray-400 hover:text-white text-xs font-mono uppercase px-3 py-1.5 rounded-sm transition-all"
              >
                <Download size={12} />
                Download
              </a>
              <button
                onClick={() => setShowCvModal(false)}
                className="border border-[#8b0000]/40 hover:border-red-600 text-gray-400 hover:text-white p-1.5 rounded-sm transition-all"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* PDF iframe — fills remaining height; scrolling happens INSIDE the
              iframe, so it stops naturally when the CV ends */}
          <div className="flex-1 min-h-0 p-4" onClick={(e) => e.stopPropagation()}>
            <iframe
              src="/cv.pdf#view=FitH"
              className="w-full h-full rounded-sm border border-[#8b0000]/20 bg-white"
              title="CV Faras Perdana Subianto Putra"
            />
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
