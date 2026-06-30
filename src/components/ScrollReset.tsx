'use client';

import { useEffect } from 'react';

export default function ScrollReset() {
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    // Safety: clear any scroll-lock that may have leaked from a modal on the
    // previous page so the detail page is never frozen/unresponsive.
    document.body.style.overflow = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return null;
}
