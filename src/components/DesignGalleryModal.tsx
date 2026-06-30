'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FileText, X } from 'lucide-react';

type Shot = { src: string; caption: string };

export default function DesignGalleryModal({ images, label = 'View Design' }: { images: Shot[]; label?: string }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 bg-[#8b0000] hover:bg-red-700 text-white text-xs font-mono uppercase tracking-widest px-5 py-2.5 rounded-sm transition-all duration-200 neon-border"
      >
        <FileText size={13} />
        {label}
      </button>

      {mounted && open && createPortal(
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.95)', overflowY: 'auto' }}
          onClick={() => setOpen(false)}
        >
          {/* Close button */}
          <button
            style={{ position: 'fixed', top: 16, right: 16, zIndex: 10000 }}
            className="bg-[#0a0a0a] border border-[#8b0000]/50 hover:border-red-600 text-gray-400 hover:text-white p-2 rounded-sm transition-all"
            onClick={(e) => { e.stopPropagation(); setOpen(false); }}
          >
            <X size={18} />
          </button>

          {/* Counter */}
          <div
            style={{ position: 'fixed', top: 16, left: 16, zIndex: 10000 }}
            className="bg-[#0a0a0a]/80 border border-[#8b0000]/30 px-3 py-1 rounded-sm"
          >
            <span className="text-xs font-mono text-red-500">{images.length} screen{images.length > 1 ? 's' : ''}</span>
          </div>

          {/* Vertical gallery — all screens shown here */}
          <div
            className="flex flex-col items-center gap-10 py-16 px-4"
            onClick={(e) => e.stopPropagation()}
          >
            {images.map((img, i) => (
              <div key={i} className="flex flex-col items-center gap-3 w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img.src}
                  alt={img.caption}
                  style={{
                    display: 'block',
                    maxWidth: '100%',
                    width: 360,
                    height: 'auto',
                    borderRadius: 10,
                    border: '1px solid rgba(139,0,0,0.3)',
                    boxShadow: '0 16px 48px rgba(0,0,0,0.7)',
                  }}
                />
                <p className="text-center text-xs font-mono text-gray-500 max-w-md leading-relaxed">
                  <span className="text-red-700">{String(i + 1).padStart(2, '0')}.</span> {img.caption}
                </p>
              </div>
            ))}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
