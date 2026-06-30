'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import PortfolioSection from '@/components/PortfolioSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import WelcomeIntro from '@/components/WelcomeIntro';
import ScrollReveal from '@/components/ScrollReveal';

// Module-level flag — survives client-side (SPA) navigation because the JS bundle
// stays loaded, but RESETS on a real page reload/refresh. This is exactly what we want:
//  - Refresh / fresh load  → flag is false → welcome shows
//  - Back from detail page → flag is true  → welcome skipped (smooth SPA return)
let introSeenThisLoad = false;

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [revealed, setRevealed] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

    // Skip intro if seen this session (SPA nav) OR if we navigated into a detail
    // page and came back (flag persists across a possible reload of the home route)
    const skipFromNav = sessionStorage.getItem('fp_skip_intro') === '1';

    if (introSeenThisLoad || skipFromNav) {
      // Back-navigation path: skip intro, show content instantly
      setShowIntro(false);
      setRevealed(true);
      introSeenThisLoad = true;
      sessionStorage.removeItem('fp_skip_intro');

      // Restore scroll position to where the user clicked into the detail page
      const savedY = sessionStorage.getItem('fp_scroll_y');
      if (savedY !== null) {
        const y = parseInt(savedY, 10);
        // Wait for content layout to settle before scrolling
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            window.scrollTo({ top: y, behavior: 'instant' });
            sessionStorage.removeItem('fp_scroll_y');
          });
        });
      }
    } else {
      // Fresh load / refresh: scroll to top before showing intro
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    setHydrated(true);
  }, []);

  const handleDone = () => {
    introSeenThisLoad = true;
    setShowIntro(false);
    setRevealed(true);
  };

  // Avoid flash: render nothing until sessionStorage is checked
  if (!hydrated) return null;

  return (
    <>
      {showIntro && <WelcomeIntro onDone={handleDone} />}

      <Navbar />

      {/* Main content — slides up when welcome exits */}
      <div
        style={{
          transform: revealed ? 'translateY(0)' : 'translateY(60px)',
          opacity: revealed ? 1 : 0,
          transition: 'transform 0.9s cubic-bezier(0.22,1,0.36,1), opacity 0.7s ease',
        }}
      >
        <HeroSection />
        <ScrollReveal direction="up" delay={0}>
          <AboutSection />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0}>
          <PortfolioSection />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0}>
          <ContactSection />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0}>
          <Footer />
        </ScrollReveal>
      </div>
    </>
  );
}
