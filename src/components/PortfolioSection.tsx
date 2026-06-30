'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ExternalLink, ArrowRight, Globe, Palette, Award, X, ZoomIn, Layers, Lock } from 'lucide-react';

type Tab = 'Project' | 'Design' | 'Certificates' | 'Tech Stack';

// Save state before navigating to a detail page so we can restore it on "Back":
//  - scroll position
//  - which portfolio tab was active
//  - a flag telling the home page to SKIP the welcome intro on return
function saveNavState(tab: string) {
  try {
    sessionStorage.setItem('fp_scroll_y', String(window.scrollY));
    sessionStorage.setItem('fp_portfolio_tab', tab);
    sessionStorage.setItem('fp_skip_intro', '1');
  } catch {}
}

const tabIcons = {
  Project: <Globe size={12} />,
  Design: <Palette size={12} />,
  Certificates: <Award size={12} />,
  'Tech Stack': <Layers size={12} />,
};

const techStackGroups = [
  {
    label: 'Languages & Frontend',
    color: 'border-blue-800/40 text-blue-400',
    dot: 'bg-blue-500',
    items: [
      { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
      { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
      { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
      { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
      { name: 'Bootstrap', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg' },
      { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
    ],
  },
  {
    label: 'Backend & Database',
    color: 'border-green-800/40 text-green-400',
    dot: 'bg-green-500',
    items: [
      { name: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg' },
      { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg' },
      { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
      { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg' },
      { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
      { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg' },
    ],
  },
  {
    label: 'QA & Testing',
    color: 'border-orange-800/40 text-orange-400',
    dot: 'bg-orange-500',
    items: [
      { name: 'Playwright', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg' },
      { name: 'Selenium', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/selenium/selenium-original.svg' },
      { name: 'Robot Framework', icon: 'https://www.google.com/s2/favicons?domain=robotframework.org&sz=64' },
      { name: 'Katalon', icon: 'https://www.google.com/s2/favicons?domain=katalon.com&sz=64' },
      { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg' },
      { name: 'JMeter', icon: 'https://www.google.com/s2/favicons?domain=jmeter.apache.org&sz=64' },
      { name: 'Jira', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jira/jira-original.svg' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
    ],
  },
  {
    label: 'Security Tools',
    color: 'border-red-800/40 text-red-400',
    dot: 'bg-red-500',
    items: [
      { name: 'Linux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
      { name: 'Bash', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bash/bash-original.svg' },
      { name: 'Nmap', icon: 'https://www.google.com/s2/favicons?domain=nmap.org&sz=64' },
      { name: 'Burp Suite', icon: 'https://www.google.com/s2/favicons?domain=portswigger.net&sz=64' },
      { name: 'SQLMap', icon: 'https://www.google.com/s2/favicons?domain=sqlmap.org&sz=64' },
      { name: 'Gobuster', icon: 'https://www.google.com/s2/favicons?domain=kali.org&sz=64' },
    ],
  },
];

const projectData: Record<string, {
  id: string;
  title: string;
  desc: string;
  tech: string[];
  img: string;
  liveUrl?: string;
  confidential?: boolean;
}[]> = {
  Project: [
    {
      id: 'fa2son-company',
      title: 'FA2SON Sales Management',
      desc: 'Web-based charcoal briquette sales management system — multi-role (Sales, Admin, Manager), transaction verification, and automated commission reports.',
      tech: ['Node.js', 'Express.js', 'MySQL', 'Vercel', 'Railway'],
      img: '/images/fa2son-thumbnail.png',
      liveUrl: 'https://fa2son-company.vercel.app',
    },
    {
      id: 'company-website',
      title: 'GMM Telkomsel Dashboard',
      desc: 'Corporate website for CV Global Mandiri Mobilindo — Telkomsel & IndiHome Agency Partner, 235 Sales Force, 7 WOK.',
      tech: ['Next.js', 'TypeScript', 'Tailwind', 'Sanity'],
      img: '/images/landing-page-telkom-gmm.png',
      liveUrl: 'https://gmm-telkom.vercel.app/',
    },
    {
      id: 'dibishop-pentest',
      title: 'Dibishop Security Pentest',
      desc: 'Authorized penetration testing on the Dibishop e-commerce platform — discovered exposed admin credentials in a public GitHub repo.',
      tech: ['Burp Suite', 'SQLMap', 'Nmap', 'Gobuster', 'OWASP Top 10'],
      img: '/images/cybersec-ss-1.jpg',
      liveUrl: 'http://dibishop.duckdns.org/',
    },
    {
      id: 'lqa-game-tester',
      title: 'LQA Game Tester',
      desc: 'Localization QA & EN→ID translator for an unreleased mobile strategy game — found text bugs, typos, and untranslated content.',
      tech: ['LQA Testing', 'EN→ID Translation', 'Bug Reporting'],
      img: '/images/lqa-game-tester.png',
      confidential: true,
    },
    {
      id: 'attendance-app',
      title: 'Attendance Present App',
      desc: 'Web-based digital attendance system for Telkom University — admins create attendance forms with access codes, participants fill them in without logging in.',
      tech: ['Laravel 11', 'PHP 8', 'MySQL', 'Bootstrap 5', 'SweetAlert2'],
      img: '/images/attendance-app.png',
      liveUrl: 'https://attendance-present-app-production.up.railway.app',
    },
    {
      id: 'gains-moto-gadai',
      title: 'GAINS Moto Gadai',
      desc: 'E2E automation testing for Autopedia\'s digital motorcycle pawn platform using Playwright, Robot Framework & Postman.',
      tech: ['Playwright', 'Robot Framework', 'Postman'],
      img: '/images/gains-moto-gadai.png',
      confidential: true,
    },
  ],
  Design: [
    {
      id: 'wedding-invitation',
      title: 'Digital Wedding Invitation',
      desc: 'Digital wedding invitation UI in an elegant sage green & cream theme — cover, couple profiles, event countdown, ceremony & reception details, venue (Google Maps), photo gallery, RSVP confirmation, wedding gift, and guest wishes.',
      tech: ['Figma', 'Mobile UI', 'UI/UX Design'],
      img: '/images/design-figma.png',
    },
    {
      id: 'finance-dashboard',
      title: 'Personal Finance App',
      desc: 'Personal finance app UI in a "Vibrant Joy" theme (violet & mint) — multi-screen: savings Dashboard, Add Expense form, and Expense History with a per-category donut chart.',
      tech: ['Figma', 'Mobile UI', 'UI/UX Design'],
      img: '/images/design-finance-dashboard.png',
    },
  ],
  Certificates: [],
};

const certificateData = [
  {
    img: '/images/cert-magang.jpg',
    title: 'WRAP Internship Certificate',
    issuer: 'CAATIS — Telkom University',
    date: '2024/2025',
    desc: 'Fullstack Developer on the Electronic Signature project through the Kampus Merdeka program.',
    badge: 'Kampus Merdeka',
  },
  {
    img: '/images/cert-eprt.jpg',
    title: 'EPrT English Proficiency Test',
    issuer: 'Telkom University Language Center',
    date: 'January 20, 2025',
    desc: 'Total Score 513 — Listening 46, Grammar 58, Reading 50. Valid until January 20, 2027.',
    badge: 'Score 513',
  },
  {
    img: '/images/cert-digitalskola.jpg',
    title: 'QA Engineer: Basic Automation & Testing',
    issuer: 'DigitalSkola',
    date: 'July 17, 2025',
    desc: 'QA Engineer Mini Bootcamp covering the fundamentals of automation testing and quality assurance.',
    badge: 'QA Engineer',
  },
  {
    img: '/images/cert-micro1.jpg',
    title: 'Certified Quality Assurance',
    issuer: 'micro1',
    date: 'January 2, 2026',
    desc: 'Passed the micro1 AI Interview and officially certified as a Quality Assurance Engineer.',
    badge: 'micro1 Certified',
  },
  {
    img: '/images/cert-autopedia.jpg',
    title: 'QA Intern Internship Certificate',
    issuer: 'PT Autopedia Sukses Lestari Tbk',
    date: 'June 3, 2026',
    desc: 'Graduate Internship Program as a Quality Assurance (QA) Intern — November 24, 2025 to May 23, 2026, rated Excellent.',
    badge: 'QA Intern',
  },
];

function CertificateCard({ cert, onClick }: { cert: typeof certificateData[0]; onClick: () => void }) {
  return (
    <div
      className="group relative bg-[#0d0d0d] border border-[#8b0000]/25 rounded-sm overflow-hidden transition-all duration-300 hover:border-[#8b0000]/60 cursor-pointer flex flex-col"
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative h-48 flex-shrink-0 bg-gradient-to-br from-[#1a0505] to-[#0a0a0a] overflow-hidden">
        {cert.img && (
          <Image
            src={cert.img}
            alt={cert.title}
            fill
            className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="bg-[#0a0a0a]/80 border border-[#8b0000]/50 px-3 py-2 flex items-center gap-2">
            <ZoomIn size={14} className="text-red-500" />
            <span className="text-xs font-mono text-gray-300">Click to view</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="space-y-0.5">
          <h3 className="text-sm font-bold text-white font-mono leading-snug">
            {cert.title}
          </h3>
          <p className="text-red-800 text-xs font-mono">{cert.issuer}</p>
          <p className="text-gray-600 text-xs font-mono">{cert.date}</p>
        </div>
        <p className="text-gray-500 text-xs leading-relaxed font-mono flex-1">
          {cert.desc}
        </p>
      </div>
    </div>
  );
}

function ProjectCard({ project, activeTab }: { project: (typeof projectData.Project)[0]; activeTab: string }) {
  const router = useRouter();
  const goToDetail = () => {
    saveNavState(activeTab);
    router.push(`/projects/${project.id}`);
  };
  return (
    <div
      onClick={goToDetail}
      className="group relative bg-[#0d0d0d] border border-[#8b0000]/25 rounded-sm overflow-hidden transition-all duration-300 hover:border-red-700 neon-border-hover flex flex-col h-full cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-44 flex-shrink-0 bg-gradient-to-br from-[#1a0505] to-[#0a0a0a] overflow-hidden">
        {project.img ? (
          <Image
            src={project.img}
            alt={project.title}
            fill
            className="object-cover object-top opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-1">
              <div className="text-[#8b0000]/40 text-5xl font-mono font-bold select-none">
                {project.title.charAt(0)}
              </div>
              <div className="text-gray-700 text-xs font-mono">PREVIEW</div>
            </div>
          </div>
        )}
        <div className="absolute inset-0 bg-[#8b0000]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <div>
          <h3 className="text-sm font-bold text-white font-mono group-hover:text-red-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-gray-500 text-xs mt-1 leading-relaxed font-mono">
            {project.desc}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {project.tech.map((t) => (
            <span key={t} className="text-xs font-mono px-2 py-0.5 border border-[#8b0000]/20 bg-[#8b0000]/5 text-red-900 rounded-sm">
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-2 pt-4 mt-auto">
          {/* View App → go straight to live demo when available & not confidential.
              Confidential / no-demo projects fall back to the detail page. */}
          {project.liveUrl && !project.confidential ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-1 flex items-center justify-center gap-1.5 bg-[#8b0000]/80 hover:bg-red-700 text-white text-xs font-mono uppercase tracking-wider py-2 rounded-sm transition-all duration-200"
            >
              <ExternalLink size={11} />
              Live Demo
            </a>
          ) : project.confidential ? (
            <span
              onClick={(e) => e.stopPropagation()}
              className="flex-1 flex items-center justify-center gap-1.5 bg-[#1a1a1a] border border-[#8b0000]/40 text-gray-500 text-xs font-mono uppercase tracking-wider py-2 rounded-sm cursor-default"
              title="Confidential project"
            >
              <Lock size={11} />
              Confidential
            </span>
          ) : (
            <Link
              href={`/projects/${project.id}`}
              onClick={(e) => { e.stopPropagation(); saveNavState(activeTab); }}
              className="flex-1 flex items-center justify-center gap-1.5 bg-[#8b0000]/80 hover:bg-red-700 text-white text-xs font-mono uppercase tracking-wider py-2 rounded-sm transition-all duration-200"
            >
              <ExternalLink size={11} />
              View App
            </Link>
          )}
          <Link
            href={`/projects/${project.id}`}
            onClick={(e) => { e.stopPropagation(); saveNavState(activeTab); }}
            className="flex-1 flex items-center justify-center gap-1 border border-[#8b0000]/40 hover:border-red-600 text-gray-400 hover:text-red-400 text-xs font-mono uppercase tracking-wider py-2 rounded-sm transition-all duration-200"
          >
            Details
            <ArrowRight size={11} />
          </Link>
        </div>
      </div>
    </div>
  );
}

function TechStackGrid() {
  return (
    <div className="space-y-6">
      {techStackGroups.map((group) => (
        <div key={group.label}>
          <div className="flex items-center gap-2 mb-3">
            <span className={`w-1.5 h-1.5 rounded-full ${group.dot}`} />
            <span className={`text-xs font-mono font-bold uppercase tracking-widest ${group.color.split(' ')[1]}`}>
              {group.label}
            </span>
            <div className="flex-1 h-px bg-[#8b0000]/10" />
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {group.items.map((item) => (
              <div
                key={item.name}
                className={`group flex flex-col items-center gap-2 bg-[#0d0d0d] border ${group.color.split(' ')[0]} rounded-sm p-3 hover:bg-[#141414] hover:border-opacity-70 transition-all duration-200 cursor-default`}
              >
                <div className="w-10 h-10 flex items-center justify-center">
                  {item.icon ? (
                    <Image src={item.icon} alt={item.name} width={36} height={36} className="object-contain" />
                  ) : (
                    <div className={`w-10 h-10 flex items-center justify-center rounded-sm bg-[#1a0505] border ${group.color.split(' ')[0]}`}>
                      <span className={`text-[9px] font-mono font-bold text-center leading-tight ${group.color.split(' ')[1]}`}>
                        {'label' in item ? (item as {label: string}).label : item.name}
                      </span>
                    </div>
                  )}
                </div>
                <span className="text-[10px] font-mono text-gray-500 group-hover:text-gray-300 transition-colors text-center leading-tight">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState<Tab>('Project');
  const [lightboxCert, setLightboxCert] = useState<typeof certificateData[0] | null>(null);
  const [mounted, setMounted] = useState(false);
  const tabs: Tab[] = ['Project', 'Design', 'Certificates', 'Tech Stack'];

  useEffect(() => {
    setMounted(true);
    // Restore the tab the user was on before navigating into a detail page
    try {
      const savedTab = sessionStorage.getItem('fp_portfolio_tab');
      if (savedTab && tabs.includes(savedTab as Tab)) {
        setActiveTab(savedTab as Tab);
      }
      sessionStorage.removeItem('fp_portfolio_tab');
    } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Lock body scroll when lightbox is open
  useEffect(() => {
    if (lightboxCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [lightboxCert]);

  // Listen for events from About section to switch tabs
  useEffect(() => {
    const handleCert = () => setActiveTab('Certificates');
    const handleProject = () => setActiveTab('Project');
    window.addEventListener('openCertificatesTab', handleCert);
    window.addEventListener('openProjectsTab', handleProject);
    return () => {
      window.removeEventListener('openCertificatesTab', handleCert);
      window.removeEventListener('openProjectsTab', handleProject);
    };
  }, []);

  const isCertTab = activeTab === 'Certificates';
  const isTechTab = activeTab === 'Tech Stack';
  const items = isCertTab ? certificateData : isTechTab ? [] : (projectData[activeTab] ?? []);

  return (
    <section id="portfolio" className="relative py-24 overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-72 h-72 bg-red-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="text-red-500 font-mono text-lg font-bold tracking-widest neon-text">&gt; PORTFOLIO</span>
          <div className="flex-1 h-px bg-gradient-to-r from-[#8b0000]/40 to-transparent" />
        </div>

        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Portfolio <span className="text-red-600 neon-text">Showcase</span>
          </h2>
          <p className="text-gray-500 text-sm font-mono mt-2">
            // A collection of my best work — web, design, and certifications
          </p>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 mb-8 border-b border-[#8b0000]/20 pb-0">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative flex items-center gap-2 px-5 py-2.5 text-xs font-mono uppercase tracking-widest transition-all duration-200 rounded-t-sm ${activeTab === tab
                  ? 'bg-[#8b0000] text-white border border-[#8b0000] border-b-0 -mb-px'
                  : 'text-gray-500 hover:text-gray-300 border border-transparent hover:border-[#8b0000]/30'
                }`}
            >
              {tabIcons[tab]}
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-px bg-[#0a0a0a]" />
              )}
            </button>
          ))}
          <div className="flex-1 border-b border-[#8b0000]/20" />
        </div>

        {/* Content */}
        {isTechTab ? (
          <div className="pt-2">
            <TechStackGrid />
          </div>
        ) : (
          <div className="pt-2">
            <div className={`grid gap-6 ${isCertTab ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
              {isCertTab
                ? certificateData.map((cert, i) => <CertificateCard key={i} cert={cert} onClick={() => setLightboxCert(cert)} />)
                : (projectData[activeTab] ?? []).map((project) => <ProjectCard key={project.id} project={project} activeTab={activeTab} />)
              }
              {items.length === 0 && (
                <div className="col-span-3 text-center py-16 text-gray-700 font-mono text-sm">
                  &gt; No data found. More coming soon...
                </div>
              )}
            </div>
            <div className="mt-8 text-center">
              <span className="text-xs font-mono text-gray-700">
                — {items.length} {isCertTab ? 'certificate(s)' : 'project(s)'} loaded —
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Certificate Lightbox — rendered via portal to document.body to escape
          any transformed ancestor (transform breaks position:fixed) */}
      {mounted && lightboxCert && createPortal(
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.97)', overflowY: 'auto' }}
          onClick={() => setLightboxCert(null)}
        >
          {/* Close button */}
          <button
            style={{ position: 'fixed', top: 16, right: 16, zIndex: 10000 }}
            className="bg-[#0a0a0a] border border-[#8b0000]/50 hover:border-red-600 text-gray-400 hover:text-white p-2 rounded-sm transition-all"
            onClick={(e) => { e.stopPropagation(); setLightboxCert(null); }}
          >
            <X size={18} />
          </button>

          {/* Inner wrapper — always starts at top, image constrained by both axes */}
          <div
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '72px 16px 40px' }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightboxCert.img}
              alt={lightboxCert.title}
              style={{
                display: 'block',
                maxWidth: '100%',
                maxHeight: 'calc(100vh - 160px)',
                width: 'auto',
                height: 'auto',
                objectFit: 'contain',
                borderRadius: 4,
                border: '1px solid rgba(139,0,0,0.3)',
                boxShadow: '0 24px 64px rgba(0,0,0,0.8)',
              }}
            />
            <div style={{ textAlign: 'center', marginTop: 20 }}>
              <p className="text-white text-sm font-mono font-bold">{lightboxCert.title}</p>
              <p className="text-red-700 text-xs font-mono mt-1">{lightboxCert.issuer} — {lightboxCert.date}</p>
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
}
