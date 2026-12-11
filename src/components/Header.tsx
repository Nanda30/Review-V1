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
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-indigo-100/80 shadow-[0_2px_20px_-12px_rgba(37,99,235,0.15)]">
      {/* Subtle colorful top accent stripe */}
      <div className="h-[3px] w-full bg-gradient-to-r from-blue-600 via-indigo-500 via-emerald-500 to-amber-400" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-md shadow-indigo-500/25 shrink-0">
              <QrCode size={19} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-xl font-extrabold text-slate-900 tracking-tight leading-tight truncate">
                  QR Maps{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent">
                    Customizer
                  </span>
                </h1>
                <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-50 to-indigo-50 border border-indigo-100 text-indigo-700 text-[10px] font-bold tracking-wider uppercase shrink-0">
                  <Sparkles size={10} />
                  <span>Studio Editor</span>
                </span>
              </div>
              <p className="hidden sm:block text-xs text-slate-500 mt-0.5 truncate">
                Desain kartu & stiker QR ulasan Google Maps instan, siap cetak PNG HD.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenGuide}
              aria-label="Panduan Place ID"
              title="Panduan Place ID"
              className="inline-flex items-center justify-center gap-1.5 min-h-[36px] min-w-[36px] px-2.5 sm:px-3 py-1.5 rounded-full border border-blue-200/80 bg-blue-50/90 hover:bg-blue-100 text-blue-700 text-xs font-semibold transition-colors cursor-pointer"
            >
              <HelpCircle size={15} />
              <span className="hidden sm:inline">Panduan Place ID</span>
            </button>
            <button
              type="button"
              onClick={onRandomize}
              aria-label="Acak Desain"
              title="Acak Desain"
              className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-full border border-violet-200/80 bg-violet-50/90 hover:bg-violet-100 text-violet-700 text-xs font-semibold transition-colors cursor-pointer"
            >
              <Shuffle size={14} />
              <span className="sm:hidden">Acak</span>
              <span className="hidden sm:inline">Acak Desain</span>
            </button>
            <button
              type="button"
              onClick={onReset}
              aria-label="Reset Pengaturan"
              title="Reset Pengaturan"
              className="inline-flex items-center justify-center gap-1.5 min-h-[36px] min-w-[36px] px-2.5 sm:px-3 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 text-slate-600 text-xs font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw size={14} />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
