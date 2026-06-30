'use client';

import { useState } from 'react';
import { Eye, X, Download, FileText, Sheet } from 'lucide-react';

type Doc = {
  label: string;
  url: string;
  pdfUrl?: string;
  icon: 'pdf' | 'doc' | 'xls';
};

export default function PdfViewerModal({ documents }: { documents: Doc[] }) {
  const [activeDoc, setActiveDoc] = useState<Doc | null>(null);

  return (
    <>
      {/* Document list */}
      <div className="flex flex-col gap-2 pt-1">
        <div className="text-gray-600 text-xs font-mono uppercase tracking-widest mb-1">
          Download Dokumen
        </div>
        {documents.map((doc, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="flex flex-1 items-center gap-3 bg-[#0d0d0d] border border-[#8b0000]/20 rounded-sm px-4 py-3">
              <div className="shrink-0">
                {doc.icon === 'xls'
                  ? <Sheet size={16} className="text-green-600" />
                  : <FileText size={16} className="text-blue-500" />
                }
              </div>
              <span className="flex-1 text-xs font-mono text-gray-300">
                {doc.label}
                <span className="text-gray-600 ml-1 uppercase">
                  {doc.icon === 'xls' ? '.xlsx' : '.docx'}
                </span>
              </span>
              <a
                href={doc.url}
                download
                title="Download"
                className="text-gray-600 hover:text-red-500 transition-colors p-1"
              >
                <Download size={13} />
              </a>
            </div>

            {/* View button */}
            {doc.pdfUrl && (
              <button
                onClick={() => setActiveDoc(doc)}
                className="flex items-center gap-1.5 shrink-0 border border-[#8b0000]/30 hover:border-red-600 bg-[#0d0d0d] hover:bg-[#8b0000]/10 text-gray-500 hover:text-white text-xs font-mono uppercase tracking-widest px-3 py-3 rounded-sm transition-all duration-200"
              >
                <Eye size={12} />
                View
              </button>
            )}
          </div>
        ))}
      </div>

      {/* PDF Modal */}
      {activeDoc && (
        <div className="fixed inset-0 z-50 bg-black/90 flex flex-col" onClick={() => setActiveDoc(null)}>
          {/* Header */}
          <div
            className="flex items-center justify-between px-5 py-3 border-b border-[#8b0000]/30 bg-[#0a0a0a]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <FileText size={15} className="text-red-600" />
              <span className="text-white text-sm font-mono">{activeDoc.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <a
                href={activeDoc.url}
                download
                className="flex items-center gap-1.5 border border-[#8b0000]/40 hover:border-red-600 text-gray-400 hover:text-white text-xs font-mono uppercase px-3 py-1.5 rounded-sm transition-all"
              >
                <Download size={12} />
                Download
              </a>
              <button
                onClick={() => setActiveDoc(null)}
                className="border border-[#8b0000]/40 hover:border-red-600 text-gray-400 hover:text-white p-1.5 rounded-sm transition-all"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* PDF iframe */}
          <div className="flex-1 p-4" onClick={(e) => e.stopPropagation()}>
            <iframe
              src={activeDoc.pdfUrl}
              className="w-full h-full rounded-sm border border-[#8b0000]/20"
              title={activeDoc.label}
            />
          </div>
        </div>
      )}
    </>
  );
}
