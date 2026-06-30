export default function Footer() {
  return (
    <footer className="border-t border-[#8b0000]/20 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col items-center sm:items-start gap-1">
            <span className="text-xs font-mono text-gray-700">
              <span className="text-red-800">&copy;</span> 2026 — Faras Portfolio
            </span>
            <span className="text-[10px] font-mono text-gray-800">
              Faras Perdana Subianto Putra
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-red-400">QA Engineer</span>
            <span className="text-red-800">·</span>
            <span className="text-red-400">Web Developer</span>
            <span className="text-red-800">·</span>
            <span className="text-red-400">Security Analyst</span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-gray-700">
            <span className="w-1.5 h-1.5 bg-green-600 rounded-full inline-block animate-pulse" />
            <span>AVAILABLE FOR WORK</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
