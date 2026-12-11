import React from 'react';
import { HelpCircle, QrCode, RotateCcw, Shuffle, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenGuide: () => void;
  onRandomize: () => void;
  onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenGuide,
  onRandomize,
  onReset,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-indigo-100/80 shadow-[0_2px_20px_-12px_rgba(37,99,235,0.15)]">
      {/* Subtle colorful top accent stripe */}
      <div className="h-[3px] w-full bg-gradient-to-r from-blue-600 via-indigo-500 via-emerald-500 to-amber-400" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/25 shrink-0">
              <QrCode size={20} />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  QR Maps Review{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                    Customizer
                  </span>
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 border border-indigo-100 text-indigo-700 text-[10px] font-bold tracking-wider uppercase">
                  <Sparkles size={10} />
                  <span>Studio Editor</span>
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5 truncate">
                Desain kartu & stiker QR ulasan Google Maps instan, siap cetak PNG HD.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenGuide}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-blue-200/80 bg-blue-50/90 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition-colors cursor-pointer"
            >
              <HelpCircle size={14} />
              <span>Panduan Place ID</span>
            </button>
            <button
              type="button"
              onClick={onRandomize}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-violet-200/80 bg-violet-50/90 hover:bg-violet-100 text-violet-700 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Shuffle size={14} />
              <span>Acak Desain</span>
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 text-slate-600 text-xs font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
              <span>Reset</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
