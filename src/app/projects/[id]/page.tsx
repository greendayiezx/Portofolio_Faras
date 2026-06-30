import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Eye, Code2, CheckCircle2, Lock, FileText, Download, Sheet } from 'lucide-react';
import ImageCarousel from '@/components/ImageCarousel';
import PdfViewerModal from '@/components/PdfViewerModal';
import DesignGalleryModal from '@/components/DesignGalleryModal';
import FullscreenImage from '@/components/FullscreenImage';
import ScrollReset from '@/components/ScrollReset';

const projectsData: Record<string, {
  title: string;
  description: string;
  longDesc: string;
  tech: string[];
  features: string[];
  liveUrl: string;
  githubUrl: string;
  img?: string;
  reportUrl?: string;
  playwrightReportUrl?: string;
  videoUrl?: string;
  isConfidential?: boolean;
  isDesign?: boolean;
  pdfUrl?: string;
  screenshots?: { src: string; caption: string }[];
  documents?: { label: string; url: string; pdfUrl?: string; icon: 'pdf' | 'doc' | 'xls' }[];
}> = {
  'attendance-app': {
    title: 'Attendance Present App',
    description: 'Web-based digital attendance system for Telkom University — admins create attendance forms with access codes, participants fill them in without logging in.',
    longDesc: `A digital attendance management application designed specifically for the Telkom University campus environment.
    The core concept resembles Google Forms but is focused on structured attendance recording and data collection.
    Admins (lecturers/staff) can create new attendance forms, set access codes so only participants who know the code
    can fill them in, and monitor all responses through a centralized dashboard. Participants (students) access the form
    via a shared link without needing to create an account — they simply enter the access code if the form is secured, then submit their attendance.
    Built with Laravel 11 (PHP 8) as the backend using MVC architecture, the Argon Dashboard admin template based on
    Bootstrap 5 for a responsive, professional UI, and MySQL as the database.`,
    tech: ['Laravel 11', 'PHP 8', 'MySQL', 'Bootstrap 5', 'Argon Dashboard', 'SweetAlert2', 'MVC Architecture'],
    features: [
      'Dual role: Admin/Lecturer (login required) and Participant/Student (guest, no registration)',
      'Admin dashboard: create, edit, delete attendance forms and view all participant responses',
      'Access Code system — forms can be secured so only authorized participants can fill them in',
      'Three main tables: users (admin login), forms (form data), response_forms (participant answers)',
      'Responsive UI based on Argon Dashboard + Bootstrap 5 — clean and professional',
      'SweetAlert2 for interactive notifications and action confirmations',
      'Laravel 11 MVC architecture — structured, easily maintainable codebase',
      'Form sharing via direct link — participants need no account to submit attendance',
    ],
    liveUrl: 'https://attendance-present-app-production.up.railway.app',
    githubUrl: '#',
    img: '/images/attendance-app.png',
    isConfidential: false,
  },
  'fa2son-company': {
    title: 'FA2SON Sales Management System',
    description: 'Web-based charcoal briquette sales management system — multi-role, transaction verification, and automated commission reports.',
    longDesc: `FA2SON Company is a full-stack web application for managing charcoal briquette sales operations
    digitally. The system replaces manual record-keeping with a web-based platform that lets the sales
    team log transactions, admins verify reports, and managers monitor business performance in real time.
    Built with an MVC architecture using Node.js + Express.js as the REST API backend, MySQL (Railway)
    as the database, and Vanilla HTML/CSS/JS as the frontend. Deployed on Vercel as a Serverless Function.`,
    tech: ['Node.js', 'Express.js', 'MySQL', 'Vanilla JS', 'Multer', 'bcrypt', 'Vercel', 'Railway'],
    features: [
      'Multi-role system: Sales (transaction input), Admin (verification), Manager (performance monitoring)',
      'Authentication with bcrypt hashing & dual-mode login (username/email)',
      'Upload multiple transaction proof files (up to 10 photos) + customer ID card photo via Multer',
      'Change Request System — sales submit revisions, admin reviews before vs after & approves/rejects',
      'Automatic commission calculation & bonus candidates (sales with ≥10 approved units qualify)',
      'Analytics: Top 5 Sales Performers, transaction status distribution, real-time dashboard stats',
      'Structured REST API: 20+ endpoints (Auth, Admin, Sales, Manager) with MVC architecture',
      'Deployment: Vercel Serverless Function + Railway MySQL — fully cloud production',
    ],
    liveUrl: 'https://fa2son-company.vercel.app',
    githubUrl: 'https://github.com/greendayiezx/FA2SON_COMPANY',
    img: '/images/fa2son-thumbnail.png',
  },
  'dibishop-pentest': {
    title: 'Dibishop Security Pentest',
    description: 'Authorized black-box & grey-box penetration testing on the Dibishop e-commerce site — 3 Critical, 2 High, 2 Medium vulnerabilities found.',
    longDesc: `Authorized penetration testing of the Dibimbing-Shop web application (dibishop.duckdns.org)
    was performed on June 5–6, 2026 using the OWASP Testing Guide v4 and NIST SP 800-115 methodologies.
    The black-box & grey-box approach covered passive/active reconnaissance, vulnerability scanning,
    exploitation, and post-exploitation. The most critical finding was a chained vulnerability:
    a publicly exposed .git directory → source code & SQL dump accessed → admin credentials found
    in plaintext → admin panel compromised → all customer, order, and payment data successfully exfiltrated.`,
    tech: ['Penetration Testing', 'OWASP Top 10', 'Nmap', 'Gobuster', 'Nikto', 'Burp Suite', 'SQLMap', 'cURL', 'Google Dorking'],
    features: [
      '[CRITICAL] DS-002 — Git Repository Exposed (CVSS 9.1): exposed .git directory, entire source code publicly accessible',
      '[CRITICAL] DS-003 — DB Credentials in Public Repo (CVSS 9.4): db.php file containing MySQL credentials in plaintext on public GitHub',
      '[CRITICAL] DS-004 — Admin Credentials in SQL Dump (CVSS 9.4): public SQL dump containing plaintext admin password, admin panel accessed',
      '[HIGH] DS-005 — Insecure API (CVSS 8.6): fetch_password.php endpoint returns user passwords in plaintext without authentication',
      '[HIGH] No TLS/SSL — all HTTP communication unencrypted, vulnerable to Man-in-the-Middle',
      '[MEDIUM] Stack Trace & Missing Security Headers — detailed PHP errors exposed, X-Frame-Options & CSP not configured',
    ],
    liveUrl: 'http://dibishop.duckdns.org/',
    githubUrl: '#',
    img: '/images/cybersec-ss-1.jpg',
    isConfidential: false,
    documents: [
      { label: 'Pentest Report', url: '/dibishop-docs/Pentest_Report_Dibishop.docx', pdfUrl: '/dibishop-docs/Pentest_Report_Dibishop.pdf', icon: 'doc' },
      { label: 'Application Mapping', url: '/dibishop-docs/Application_Mapping_Dibishop.xlsx', pdfUrl: '/dibishop-docs/Application_Mapping_Dibishop.pdf', icon: 'xls' },
      { label: 'Logbook Pentest', url: '/dibishop-docs/Logbook_Pentest_Dibishop.docx', pdfUrl: '/dibishop-docs/Logbook_Pentest_Dibishop.pdf', icon: 'doc' },
    ],
    screenshots: [
      { src: '/images/cybersec-ss-1.jpg', caption: 'Target: Dibishop Shop — the electronics e-commerce platform subject to authorized penetration testing (June 5–6, 2026)' },
      { src: '/images/cybersec-ss-2.jpg', caption: '[CRITICAL] Admin Panel — successfully accessed using admin credentials found in the SQL dump on a public GitHub repository (Chained Vulnerability: Git Exposed → Credential Discovery → Admin Access)' },
    ],
  },
  'lqa-game-tester': {
    title: 'LQA Game Tester',
    description: 'Localization QA & EN→ID translator for an unreleased mobile strategy game.',
    longDesc: `A Localization Quality Assurance (LQA) project for a mobile strategy game that
    has not been officially released. Serving as both QA Tester and Translator from English
    to Indonesian, ensuring all game content — UI, dialogue, tooltips, and event narratives —
    is conveyed accurately, naturally, and free of translation errors. Every bug was reported
    in full with screenshots, video timestamps, and detailed descriptions using a standard report format.`,
    tech: ['LQA Testing', 'EN→ID Translation', 'Bug Reporting', 'Microsoft Excel', 'Screen Recording'],
    features: [
      'Thorough review and translation of all game UI content from EN to ID',
      'Bug identification: untranslated text, typos, misspellings (e.g. "Demage" → "Damage")',
      'Bug reporting with screenshots + video timestamps as evidence of findings',
      'Test documentation in Excel format (LQA Testing ID Ver.2)',
      'Terminology consistency testing to match local context and culture',
      'Translation verification across all features: events, skills, UI, and narrative',
    ],
    liveUrl: '#',
    githubUrl: '#',
    img: '/images/lqa-game-tester.png',
    videoUrl: '/lqa-demo.mp4',
    isConfidential: true,
  },
  'gains-moto-gadai': {
    title: 'GAINS Moto Gadai',
    description: 'End-to-end automation testing for Autopedia\'s digital motorcycle pawn platform — Sains by Autopedia.',
    longDesc: `A QA automation project for Autopedia's GAINS Moto Gadai application — a digital
    platform for motor vehicle pawn services. Testing covered the entire user flow from login,
    the pawn application process, data verification, through to transaction management. Implemented using
    three main tools: Playwright for E2E browser automation, Robot Framework for keyword-driven functional
    and regression testing, and Postman for API testing and response validation.`,
    tech: ['Playwright', 'Robot Framework', 'Postman', 'Katalon', 'JavaScript', 'Python'],
    features: [
      '[BUG] Police Number not integrated into the GAINS database — the Calculator process cannot continue',
      '[BUG] UI Inconsistency — padding between the "Add Unit" and "Add Customer" sections is inconsistent',
      '[BUG] Mandatory fields (red asterisk) still active on the Calculator page, all fields should be optional',
      'E2E testing of login, Calculator, pawn application, and transaction management flows with Playwright',
      'API testing and endpoint response validation using a Postman Collection',
      'Sprint planning & task tracking with Jira — MVP 2 Sprint 10 (17 work items)',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/greendayiezx/GAINS',
    img: '/images/gains-moto-gadai.png',
    reportUrl: '/gains-test-report.html',
    playwrightReportUrl: '/playwright-report/index.html',
    isConfidential: true,
    screenshots: [
      { src: '/images/gains-ss-1.jpg', caption: '[BUG] Police Number not found in the database — Police Number integration with the GAINS system is not working, so the Calculator process cannot continue' },
      { src: '/images/gains-ss-2.jpg', caption: '[BUG] UI Inconsistency — padding/spacing between the "Add Unit" and "Add Customer" sections is inconsistent, causing an untidy layout' },
      { src: '/images/gains-ss-3.jpg', caption: '[BUG] Mandatory fields (red asterisk) still appear on the Calculator page — all fields should be optional/non-mandatory on this page' },
      { src: '/images/gains-ss-4.jpg', caption: 'Sprint Board — MVP 2 Sprint 10 (Jun 12–29, 17 work items): sprint planning results covering QA tasks, TO DO, and IN PROGRESS' },
    ],
  },
  'company-website': {
    title: 'GMM Telkomsel Dashboard',
    description: 'Corporate landing page for a Telkomsel & IndiHome Agency Partner in the Sulawesi & Maluku region.',
    longDesc: `The official corporate website of CV Global Mandiri Mobilindo (GMM) — a strategic agency partner of
    PT Telkomsel operating since 2007 across 2 provinces in Eastern Indonesia. The platform comprehensively
    showcases the company profile, WOK regions, organizational structure, performance data, and business strategy.
    Equipped with a background music player, real-time statistics (235 Sales Force, 7 WOK Regions,
    90% RE/PS Ratio), and services: Telkomsel, IndiHome, FMC Services, and Telkom Akses.`,
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Sanity'],
    features: [
      'Multi-section pages: Home, Profile, WOK Regions, Structure, Performance, Strategy',
      'Dynamic statistics — 235 Sales Force, 7 WOK Regions, 17+ years of experience',
      'Toggleable GMM Corporate background music player',
      'Interactive corporate identity card with 90% RE/PS Ratio data',
      'Service showcase: Telkomsel, IndiHome, FMC Services, Telkom Akses',
      'Fully responsive design with consistent Telkomsel branding',
    ],
    liveUrl: 'https://gmm-telkom.vercel.app/',
    githubUrl: 'https://github.com/greendayiezx/GMM-Telkom',
    img: '/images/landing-page-telkom-gmm.png',
  },
  'ecommerce-platform': {
    title: 'E-Commerce Platform',
    description: 'Full-stack online shopping platform with a payment gateway and admin dashboard.',
    longDesc: `A complete e-commerce platform covering a customer storefront and a separate admin panel.
    The backend is built with Node.js + Express using a RESTful API architecture, while a MongoDB database
    stores product, order, and user data. Midtrans payment gateway integration supports various local
    Indonesian payment methods.`,
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Midtrans', 'JWT', 'Redux Toolkit'],
    features: [
      'JWT authentication with refresh tokens and role-based access control',
      'Persistent shopping cart with Redux state management',
      'Midtrans integration supporting bank transfer, e-wallet, and QRIS',
      'Admin dashboard: product, order, and sales report management',
      'Product image upload to Cloudinary with automatic compression',
      'Real-time order status notifications via WebSocket',
    ],
    liveUrl: '#',
    githubUrl: '#',
  },
  'task-management': {
    title: 'Task Management App',
    description: 'Real-time task management app with drag-and-drop and team collaboration.',
    longDesc: `A task management app inspired by Trello but with a more streamlined UX.
    Real-time collaboration lets multiple users work on the same board simultaneously.
    Drag-and-drop is implemented with DnD Kit for a smooth experience.
    A PostgreSQL database with Prisma ORM ensures data consistency.`,
    tech: ['Next.js', 'Socket.io', 'PostgreSQL', 'Prisma', 'DnD Kit', 'NextAuth.js'],
    features: [
      'Real-time collaboration via Socket.io — changes instantly visible to other members',
      'Drag-and-drop tasks between columns with smooth animations',
      'Sub-tasks, labels, due dates, and attachments per card',
      'In-app and email notifications for mentions and deadlines',
      'Activity log for an audit trail of every board change',
      'Export boards to PDF and Excel formats',
    ],
    liveUrl: '#',
    githubUrl: '#',
  },
  'wedding-invitation': {
    title: 'Digital Wedding Invitation',
    description: 'Digital wedding invitation UI in a sage green & cream theme — designed in Figma.',
    longDesc: `A digital wedding invitation UI design in an elegant sage green & cream theme, designed
    for mobile format. The layout includes a cover with the date & quote, both couple profiles,
    a countdown to the big day, ceremony & reception details, the venue location with a Google Maps button,
    a photo gallery, an RSVP confirmation form, wedding gift information, and guest wishes & prayers.
    The entire design was created in Figma with a focus on clean visual hierarchy and a warm atmosphere.`,
    tech: ['Figma', 'Mobile UI', 'UI/UX Design', 'Prototyping'],
    features: [
      'Invitation cover with event date & verse quote',
      'Both couple profiles along with parents\' names',
      'Countdown timer to the wedding day',
      'Event details: ceremony & reception with time and location',
      'Venue location with an "Open Google Maps" button',
      'Photo gallery, RSVP confirmation, and wedding gift',
      'Wishes & prayers section from the guests',
    ],
    liveUrl: '#',
    githubUrl: '#',
    img: '/images/design-figma.png',
    pdfUrl: '/images/design-figma.pdf',
    isDesign: true,
  },
  'finance-dashboard': {
    title: 'Personal Finance App',
    description: 'Personal finance app UI in a "Vibrant Joy" theme — multi-screen (Dashboard, Add Expense, History), designed in Figma.',
    longDesc: `A complete UI design for a personal finance tracker app with the cheerful, friendly
    "Vibrant Joy" design system — a violet (primary) & mint green (success) palette, the rounded
    Quicksand font, heavily rounded corners, and soft shadows without harsh lines. More than just
    one screen, this design covers several key features: (1) a Dashboard with a savings goal progress
    ring & financial summary, (2) an Add Expense form to record new transactions complete with
    category, date, and notes, and (3) an Expense History with a per-category donut chart breakdown
    and a filterable transaction list. The system intentionally avoids the color red and replaces it
    with warm tones to make managing finances feel enjoyable.`,
    tech: ['Figma', 'Mobile UI', 'UI/UX Design', 'Design System'],
    features: [
      'Dashboard: savings goal progress ring + Income/Expense/Balance summary',
      'Add Expense: amount, item name, category, date & notes input',
      'Friendly feedback ("Keep saving!") replacing scary error states',
      'History: per-category donut chart breakdown (Food, Transport, Bills, Entertainment)',
      'Transaction list with category icons and filters (All/Food/Transport)',
      'Vibrant Joy design system — violet & mint palette, Quicksand font, fully rounded',
    ],
    liveUrl: '#',
    githubUrl: '#',
    img: '/images/design-finance-dashboard.png',
    isDesign: true,
    screenshots: [
      { src: '/images/design-finance-catat.png', caption: 'Add Expense — new transaction input form with category, date & notes' },
      { src: '/images/design-finance-riwayat.png', caption: 'Expense History — per-category donut chart breakdown & transaction list' },
    ],
  },
  'brand-identity': {
    title: 'Brand Identity Package',
    description: 'A complete brand identity package including logo, color guide, and typography.',
    longDesc: `A complete brand identity project for a local tech startup. The process started with
    competitor and target-audience research, then a mood board, concept sketches, through to the final deliverable.
    The end result includes the logo in various formats, a brand guidelines document, and implementation
    mockups across various media.`,
    tech: ['Figma', 'Adobe Illustrator', 'Adobe Photoshop'],
    features: [
      'In-depth competitor research and brand positioning',
      'Primary, alternative, and favicon logos in SVG/PNG/PDF formats',
      'Primary and secondary color palettes with HEX/RGB/CMYK codes',
      'Typography system with harmonious font pairing',
      '40+ page brand guidelines document in PDF',
      'Implementation mockups: business cards, letterhead, and social media',
    ],
    liveUrl: '#',
    githubUrl: '#',
  },
  'ui-kit': {
    title: 'Dark UI Kit',
    description: 'Premium dark-mode UI components for fintech and dashboard applications.',
    longDesc: `A comprehensive UI Kit with 80+ ready-to-use dark-mode components designed
    specifically for fintech apps, analytics dashboards, and admin panels. Every component is built
    with accessibility (WCAG AA) and visual consistency in mind. Available in
    Figma format with auto-layout and variables.`,
    tech: ['Figma', 'Framer', 'Design Tokens'],
    features: [
      '80+ UI components: buttons, inputs, cards, modals, charts, tables, and more',
      'Design tokens for color, spacing, typography, and border-radius',
      'Auto-layout and constraints for responsiveness at every size',
      'Dark mode only — optimized for low-light environments',
      'Usage documentation for every component',
      'Interactive Framer prototype for developer handoff',
    ],
    liveUrl: '#',
    githubUrl: '#',
  },
};

export async function generateStaticParams() {
  return Object.keys(projectsData).map((id) => ({ id }));
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = projectsData[id];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center font-mono">
          <div className="text-red-600 text-4xl mb-4">404</div>
          <div className="text-gray-400">Project not found</div>
          <Link href="/" className="text-red-500 text-sm mt-4 inline-block hover:underline">
            &lt; Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen py-24 relative overflow-hidden">
      <ScrollReset />
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-red-950/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button — scroll position restored via sessionStorage on the home page */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-gray-500 hover:text-red-500 transition-colors mb-10 border border-[#8b0000]/20 hover:border-red-700/40 px-3 py-2 rounded-sm"
        >
          <ArrowLeft size={13} />
          Back
        </Link>

        {/* 2-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left: Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-red-500 font-mono text-base sm:text-lg font-bold tracking-widest neon-text">&gt; PROJECT DETAIL</span>
                <div className="flex-1 h-px bg-gradient-to-r from-[#8b0000]/60 to-transparent" />
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-white">{project.title.split(' ').slice(0, -1).join(' ')} </span>
                <span className="text-red-600 neon-text">{project.title.split(' ').slice(-1)}</span>
              </h1>
            </div>

            <p className="text-gray-300 text-base leading-relaxed font-mono whitespace-pre-line">
              {project.longDesc}
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              {project.isConfidential ? (
                <span className="flex items-center gap-2 bg-[#1a1a1a] border border-[#8b0000]/40 text-gray-500 text-xs font-mono uppercase tracking-widest px-5 py-2.5 rounded-sm cursor-default">
                  <Lock size={13} />
                  Confidential Project
                </span>
              ) : project.isDesign && project.pdfUrl ? (
                <a
                  href={project.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#8b0000] hover:bg-red-700 text-white text-xs font-mono uppercase tracking-widest px-5 py-2.5 rounded-sm transition-all duration-200 neon-border"
                >
                  <FileText size={13} />
                  View PDF
                </a>
              ) : project.isDesign ? (
                <DesignGalleryModal
                  label="View Design"
                  images={[
                    ...(project.img ? [{ src: project.img, caption: project.title }] : []),
                    ...(project.screenshots ?? []),
                  ]}
                />
              ) : (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#8b0000] hover:bg-red-700 text-white text-xs font-mono uppercase tracking-widest px-5 py-2.5 rounded-sm transition-all duration-200 neon-border"
                >
                  <Eye size={13} />
                  Live Demo
                </a>
              )}
              {project.reportUrl && (
                <a
                  href={project.reportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-[#8b0000] hover:bg-red-700 text-white text-xs font-mono uppercase tracking-widest px-5 py-2.5 rounded-sm transition-all duration-200 neon-border"
                >
                  <FileText size={13} />
                  Katalon Report
                </a>
              )}
              {project.playwrightReportUrl && (
                <a
                  href={project.playwrightReportUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-[#8b0000]/50 hover:border-red-700 text-gray-300 hover:text-white text-xs font-mono uppercase tracking-widest px-5 py-2.5 rounded-sm transition-all duration-200 hover:bg-[#8b0000]/10"
                >
                  <FileText size={13} />
                  Playwright Report
                </a>
              )}
              {!project.isDesign && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 border border-[#8b0000]/50 hover:border-red-700 text-gray-300 hover:text-white text-xs font-mono uppercase tracking-widest px-5 py-2.5 rounded-sm transition-all duration-200 hover:bg-[#8b0000]/10"
                >
                  <Code2 size={13} />
                  GitHub
                </a>
              )}
            </div>

            {/* Download Documents */}
            {project.documents && project.documents.length > 0 && (
              <PdfViewerModal documents={project.documents} />
            )}

            {/* Technologies */}
            <div>
              <div className="text-gray-600 text-xs font-mono uppercase tracking-widest mb-3">
                TECHNOLOGIES USED
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-3 py-1 border border-[#8b0000]/40 bg-[#8b0000]/10 text-red-400 rounded-sm hover:bg-[#8b0000]/20 transition-colors cursor-default"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Carousel or single image */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-lg">
              {/* Decorative corner brackets */}
              <div className="absolute -top-3 -left-3 w-5 h-5 border-t-2 border-l-2 border-red-800 z-10" />
              <div className="absolute -top-3 -right-3 w-5 h-5 border-t-2 border-r-2 border-red-800 z-10" />
              <div className="absolute -bottom-3 -left-3 w-5 h-5 border-b-2 border-l-2 border-red-800 z-10" />
              <div className="absolute -bottom-3 -right-3 w-5 h-5 border-b-2 border-r-2 border-red-800 z-10" />

              {project.isDesign && project.img ? (
                /* Design projects: thumbnail teaser — click for fullscreen.
                   All screens are also revealed via the "View Design" button. */
                <div className="relative">
                  <FullscreenImage
                    src={project.img}
                    alt={project.title}
                    className="border border-[#8b0000]/40 rounded-sm overflow-hidden neon-border h-[420px] bg-[#0a0a0a]"
                    imgClassName="w-full h-[420px] object-cover object-top"
                  />
                  <div className="absolute bottom-3 left-0 right-0 text-center px-3 pointer-events-none">
                    <span className="text-xs font-mono text-gray-400 bg-[#0a0a0a]/70 border border-[#8b0000]/30 px-3 py-1.5 rounded-sm">
                      {project.pdfUrl
                        ? 'Click "View PDF" for the full design →'
                        : 'Click "View Design" for all screens →'}
                    </span>
                  </div>
                </div>
              ) : project.screenshots && project.screenshots.length > 0 ? (
                <ImageCarousel
                  images={[
                    ...(project.img ? [{ src: project.img, caption: project.title }] : []),
                    ...project.screenshots,
                  ]}
                />
              ) : project.img ? (
                <FullscreenImage
                  src={project.img}
                  alt={project.title}
                  className="border border-[#8b0000]/40 rounded-sm overflow-hidden neon-border"
                  imgClassName="w-full object-cover"
                />
              ) : (
                <div className="h-64 bg-gradient-to-br from-[#1a0505] to-[#0a0a0a] border border-[#8b0000]/40 rounded-sm flex items-center justify-center">
                  <div className="text-red-800/40 text-5xl font-mono font-bold">
                    {project.title.charAt(0)}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="border-t border-[#8b0000]/20 pt-12">
          <div className="flex items-center gap-3 mb-8">
            <span className="text-red-700 font-mono text-xs tracking-widest">&gt; KEY FEATURES LIST</span>
            <div className="flex-1 h-px bg-gradient-to-r from-[#8b0000]/40 to-transparent" />
          </div>

          <h2 className="text-xl font-bold text-white mb-6">
            Key <span className="text-red-600 neon-text">Features</span>
          </h2>

          <div className="grid sm:grid-cols-2 gap-3">
            {project.features.map((feature, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-[#0d0d0d] border border-[#8b0000]/20 hover:border-[#8b0000]/50 rounded-sm px-4 py-3 transition-all duration-200 group"
              >
                <CheckCircle2
                  size={14}
                  className="text-red-700 mt-0.5 shrink-0 group-hover:text-red-500 transition-colors"
                />
                <span className="text-gray-400 text-xs font-mono leading-relaxed">
                  {feature.split(/(\[CRITICAL\]|\[HIGH\]|\[MEDIUM\]|\[BUG\])/g).map((part, j) => {
                    if (part === '[CRITICAL]') return <span key={j} className="text-red-500 font-bold">[CRITICAL]</span>;
                    if (part === '[HIGH]') return <span key={j} className="text-orange-400 font-bold">[HIGH]</span>;
                    if (part === '[MEDIUM]') return <span key={j} className="text-yellow-400 font-bold">[MEDIUM]</span>;
                    if (part === '[BUG]') return <span key={j} className="text-red-500 font-bold">[BUG]</span>;
                    return part;
                  })}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Video Demo */}
        {project.videoUrl && (
          <div className="border-t border-[#8b0000]/20 pt-12 mt-4">
            <div className="flex items-center gap-3 mb-8">
              <span className="text-red-700 font-mono text-xs tracking-widest">&gt; DEMO.video</span>
              <div className="flex-1 h-px bg-gradient-to-r from-[#8b0000]/40 to-transparent" />
            </div>
            <h2 className="text-xl font-bold text-white mb-6">
              Demo <span className="text-red-600 neon-text">Video</span>
            </h2>
            <div className="relative border border-[#8b0000]/40 rounded-sm overflow-hidden neon-border">
              <video
                controls
                className="w-full max-h-[500px]"
                poster={project.img}
              >
                <source src={project.videoUrl} type="video/mp4" />
                Your browser does not support the video player.
              </video>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
