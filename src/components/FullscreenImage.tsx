'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { ZoomIn, X } from 'lucide-react';

export default function FullscreenImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full object-cover',
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className={`relative group cursor-zoom-in ${className}`}
      >
        <Image src={src} alt={alt} width={800} height={600} className={imgClassName} />
        {/* Zoom hint */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-200 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#0a0a0a]/80 border border-[#8b0000]/50 px-3 py-2 rounded-sm flex items-center gap-2">
            <ZoomIn size={14} className="text-red-500" />
            <span className="text-xs font-mono text-gray-300">Click for fullscreen</span>
          </div>
        </div>
      </div>

      {mounted && open && createPortal(
        <div
          style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.95)', overflowY: 'auto' }}
          onClick={() => setOpen(false)}
        >
          <button
            style={{ position: 'fixed', top: 16, right: 16, zIndex: 10000 }}
            className="bg-[#0a0a0a] border border-[#8b0000]/50 hover:border-red-600 text-gray-400 hover:text-white p-2 rounded-sm transition-all"
            onClick={(e) => { e.stopPropagation(); setOpen(false); }}
          >
            <X size={18} />
          </button>
          <div
            className="min-h-full flex items-center justify-center py-16 px-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={alt}
              style={{ maxWidth: '100%', height: 'auto', maxHeight: 'none', borderRadius: 6, border: '1px solid rgba(139,0,0,0.3)' }}
            />
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
