import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Loader2,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { CustomizerConfig, ExportScale } from '../types/customizer';
import { PALETTE_MAP } from '../constants/palettes';
import { getCardBaseDimensions, QrCardCanvas } from './QrCardCanvas';

interface PreviewPanelProps {
  config: CustomizerConfig;
  qrDataUrl: string | null;
  hasReadyQr: boolean;
  exportScale: ExportScale;
  isExporting: boolean;
  exportError: string | null;
  targetSummary: string;
  cardRef: React.RefObject<HTMLDivElement | null>;
  onChangeScale: (scale: ExportScale) => void;
  onDownloadPng: () => void;
}

const SCALE_OPTIONS: { value: ExportScale; label: string }[] = [
  { value: 2, label: '2x HD' },
  { value: 3, label: '3x Cetak' },
  { value: 4, label: '4x Ultra' },
];

export const PreviewPanel: React.FC<PreviewPanelProps> = ({
  config,
  qrDataUrl,
  hasReadyQr,
  exportScale,
  isExporting,
  exportError,
  targetSummary,
  cardRef,
  onChangeScale,
  onDownloadPng,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [previewScale, setPreviewScale] = useState(1);

  const { width: baseWidth, minHeight: baseHeight, label: ratioLabel } =
    getCardBaseDimensions(config.layoutId, config.aspectPreset);

  const activeAccentColor = config.useCustomColors
    ? config.customColors.primaryAccent
    : PALETTE_MAP[config.paletteId]?.primaryAccent ?? '#2563EB';

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateScale = () => {
      if (el.clientWidth < 100) return;
      const padX = window.innerWidth < 640 ? 24 : 36;
      const availableWidth = el.clientWidth - padX;
      const scaleW = availableWidth > 0 ? availableWidth / baseWidth : 1;

      const isDesktopSticky = window.innerWidth >= 768;
      const availableHeight = Math.max(320, window.innerHeight - 235);
      const scaleH = isDesktopSticky ? availableHeight / baseHeight : 1;

      const nextScale = Math.max(0.45, Math.min(1, scaleW, scaleH));
      setPreviewScale(Number(nextScale.toFixed(3)));
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    window.addEventListener('resize', updateScale);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [baseWidth, baseHeight]);

  const exportWidthPx = baseWidth * exportScale;
  const exportHeightPx = baseHeight * exportScale;

  return (
    <div id="live-preview-section" className="space-y-4">
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl border border-indigo-100/90 shadow-[0_12px_36px_-12px_rgba(37,99,235,0.14)] overflow-hidden">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 sm:px-5 py-3.5 border-b border-indigo-100/70 bg-gradient-to-r from-white via-indigo-50/30 to-blue-50/40">
          <div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <h2 className="text-base font-bold text-slate-900">Live Render</h2>
            </div>
            <p className="text-xs text-slate-500">
              Pratinjau otomatis mengikuti saat Anda scroll
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
            <div
              className="grid grid-cols-3 sm:inline-flex items-center p-0.5 rounded-xl bg-indigo-50/80 border border-indigo-100 w-full sm:w-auto"
              role="group"
              aria-label="Resolusi Ekspor PNG"
            >
              {SCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChangeScale(opt.value)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                    exportScale === opt.value
                      ? 'bg-white text-indigo-700 shadow-xs'
                      : 'text-slate-500 hover:text-indigo-700'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onDownloadPng}
              disabled={isExporting}
              className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-700 hover:via-indigo-700 hover:to-violet-700 disabled:opacity-60 text-white text-xs sm:text-sm font-bold shadow-md shadow-indigo-600/25 transition-all cursor-pointer disabled:cursor-wait"
            >
              {isExporting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Merender PNG...</span>
                </>
              ) : (
                <>
                  <Download size={16} />
                  <span>Download HD PNG</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Export Error Banner if any */}
        {exportError && (
          <div
            role="alert"
            className="mx-5 mt-3.5 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700"
          >
            <AlertTriangle size={15} className="shrink-0 mt-0.5 text-rose-600" />
            <span>{exportError}</span>
          </div>
        )}

        {/* Studio Stage */}
        <div
          ref={stageRef}
          className="studio-grid-bg relative px-3 py-4 sm:p-6 flex items-center justify-center overflow-x-hidden"
        >
          {/* Ambient dynamic halo (outside cardRef so never exported in PNG) */}
          <div
            aria-hidden="true"
            className="absolute inset-x-12 inset-y-8 rounded-full opacity-20 blur-2xl pointer-events-none transition-colors duration-300"
            style={{ backgroundColor: activeAccentColor }}
          />

          <div
            className="relative z-10"
            style={{
              width: Math.round(baseWidth * previewScale),
              height:
                previewScale < 1 ? Math.round(baseHeight * previewScale) : 'auto',
              minHeight: Math.round(baseHeight * previewScale),
            }}
          >
            <div
              style={{
                width: baseWidth,
                transform: previewScale < 1 ? `scale(${previewScale})` : undefined,
                transformOrigin: 'top left',
              }}
            >
              <QrCardCanvas ref={cardRef} config={config} qrDataUrl={qrDataUrl} />
            </div>
          </div>
        </div>

        {/* Print & Scannability Footer */}
        <div className="px-4 sm:px-5 py-3 bg-gradient-to-r from-slate-50/90 via-indigo-50/30 to-slate-50/90 border-t border-indigo-100/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-3 text-slate-600">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Printer size={14} className="text-indigo-600" />
              <span>
                {ratioLabel} • {exportWidthPx} × {exportHeightPx} px
              </span>
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              {hasReadyQr ? (
                <>
                  <CheckCircle2 size={14} className="text-emerald-600" />
                  <span className="text-emerald-700 font-semibold">
                    Siap Dipindai & Cetak ({exportScale}x)
                  </span>
                </>
              ) : (
                <>
                  <ShieldCheck size={14} className="text-amber-500" />
                  <span className="text-amber-700 font-semibold">
                    Menunggu QR Code valid
                  </span>
                </>
              )}
            </span>
          </div>

          <span className="text-[11px] font-mono text-slate-400 truncate max-w-[240px]">
            {targetSummary}
          </span>
        </div>
      </div>
    </div>
  );
};
