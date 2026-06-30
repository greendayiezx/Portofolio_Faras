'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';

function formatCaption(caption: string) {
  return caption.split(/(\[BUG\]|\[CRITICAL\]|\[HIGH\]|\[MEDIUM\])/g).map((part, i) => {
    if (part === '[CRITICAL]') return <span key={i} className="text-red-500 font-bold">[CRITICAL]</span>;
    if (part === '[HIGH]')     return <span key={i} className="text-orange-400 font-bold">[HIGH]</span>;
    if (part === '[MEDIUM]')   return <span key={i} className="text-yellow-400 font-bold">[MEDIUM]</span>;
    if (part === '[BUG]')      return <span key={i} className="text-red-500 font-bold">[BUG]</span>;
    return part;
  });
}

export default function ImageCarousel({ images, contain = false }: { images: { src: string; caption: string }[]; contain?: boolean }) {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const prev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));

  return (
    <>
      <div className="space-y-3">
        {/* Main image */}
        <div className="relative border border-[#8b0000]/40 rounded-sm overflow-hidden neon-border group cursor-zoom-in"
          onClick={() => setLightbox(true)}
        >
          <div className={`relative w-full h-[280px] sm:h-[460px] ${contain ? 'bg-[#0a0a0a]' : ''}`}>
            <Image
              src={images[current].src}
              alt={images[current].caption}
              fill
              className={contain ? 'object-contain' : 'object-cover'}
            />
            {/* Zoom hint */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-200 flex items-center justify-center">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#0a0a0a]/80 border border-[#8b0000]/50 px-3 py-2 rounded-sm flex items-center gap-2">
                <ZoomIn size={14} className="text-red-500" />
                <span className="text-xs font-mono text-gray-300">Click for fullscreen</span>
              </div>
            </div>
          </div>

          {/* Prev / Next */}
          <button onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#0a0a0a]/80 border border-[#8b0000]/40 hover:border-red-600 text-gray-400 hover:text-white p-2 rounded-sm transition-all duration-200 z-10"
          >
            <ChevronLeft size={18} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#0a0a0a]/80 border border-[#8b0000]/40 hover:border-red-600 text-gray-400 hover:text-white p-2 rounded-sm transition-all duration-200 z-10"
          >
            <ChevronRight size={18} />
          </button>

          {/* Counter */}
          <div className="absolute top-2 right-2 bg-[#0a0a0a]/80 border border-[#8b0000]/30 px-2 py-0.5 z-10">
            <span className="text-xs font-mono text-red-700">{current + 1} / {images.length}</span>
          </div>
        </div>

        {/* Caption */}
        <p className="text-center text-xs font-mono text-gray-500 leading-relaxed px-2">
          {formatCaption(images[current].caption)}
        </p>

        {/* Thumbnails */}
        <div className="flex gap-2 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button key={i} onClick={() => setCurrent(i)}
              className={`relative shrink-0 w-20 h-14 border rounded-sm overflow-hidden transition-all duration-200 ${
                i === current ? 'border-red-600 opacity-100' : 'border-[#8b0000]/20 opacity-40 hover:opacity-70'
              }`}
            >
              <Image src={img.src} alt={img.caption} fill className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
          onClick={() => setLightbox(false)}
        >
          {/* Close */}
          <button
            className="absolute top-4 right-4 bg-[#0a0a0a] border border-[#8b0000]/50 hover:border-red-600 text-gray-400 hover:text-white p-2 rounded-sm transition-all z-10"
            onClick={() => setLightbox(false)}
          >
            <X size={18} />
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-4 bg-[#0a0a0a]/80 border border-[#8b0000]/30 px-3 py-1 z-10">
            <span className="text-xs font-mono text-red-700">{current + 1} / {images.length}</span>
          </div>

          {/* Image */}
          <div className="relative w-full max-w-5xl max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[current].src}
              alt={images[current].caption}
              width={1280}
              height={800}
              className="w-full h-auto max-h-[80vh] object-contain"
            />
          </div>

          {/* Caption */}
          <p className="mt-4 text-center text-xs font-mono text-gray-400 max-w-2xl leading-relaxed">
            {formatCaption(images[current].caption)}
          </p>

          {/* Prev / Next */}
          <div className="flex gap-4 mt-4">
            <button onClick={(e) => { e.stopPropagation(); prev(); }}
              className="bg-[#0a0a0a] border border-[#8b0000]/40 hover:border-red-600 text-gray-400 hover:text-white px-4 py-2 rounded-sm transition-all font-mono text-xs flex items-center gap-2"
            >
              <ChevronLeft size={14} /> PREV
            </button>
            <button onClick={(e) => { e.stopPropagation(); next(); }}
              className="bg-[#0a0a0a] border border-[#8b0000]/40 hover:border-red-600 text-gray-400 hover:text-white px-4 py-2 rounded-sm transition-all font-mono text-xs flex items-center gap-2"
            >
              NEXT <ChevronRight size={14} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
