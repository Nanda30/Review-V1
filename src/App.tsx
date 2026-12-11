import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Eye,
  Info,
  Loader2,
  Palette,
  Pencil,
  QrCode,
  X,
  XCircle,
} from 'lucide-react';
import {
  CustomizerConfig,
  ExportScale,
  ToastState,
} from './types/customizer';
import { LAYOUT_DEFINITIONS } from './constants/layouts';
import { COLOR_PALETTES, PALETTE_MAP } from './constants/palettes';
import { FONT_OPTIONS } from './constants/fonts';
import { parseGoogleReviewInput } from './utils/placeId';
import { generateQrDataUrl } from './utils/qrGenerator';
import { exportCardToPng } from './utils/exportPng';
import { Header } from './components/Header';
import { EditorPanel, MobileTab } from './components/EditorPanel';
import { PreviewPanel } from './components/PreviewPanel';
import { PlaceIdGuideModal } from './components/PlaceIdGuideModal';

const DEFAULT_CONFIG: CustomizerConfig = {
  qrMode: 'auto',
  placeIdInput: 'ChIJN1t_tDeuEmsRUsoyG83frY4',
  uploadedQrDataUrl: null,
  uploadedFileName: null,
  brandName: 'Kopi Senja Nusantara',
  ctaText: 'Scan di sini untuk berikan kami bintang 5!',
  fontFamily: 'Poppins',
  customTextColor: '#0F172A',
  useCustomTextColor: false,
  layoutId: 'google-stars',
  paletteId: 'google-classic',
  customColors: {
    cardBg: '#FFFFFF',
    primaryAccent: '#2563EB',
    textColor: '#0F172A',
    qrDarkColor: '#0F172A',
  },
  useCustomColors: false,
  cornerStyle: 'rounded',
  frameStyle: 'google-four-color',
  patternStyle: 'none',
  aspectPreset: 'portrait-3-4',
  showStars: true,
  showGoogleBadge: true,
  showScanLabel: true,
};

export function App() {
  const [config, setConfig] = useState<CustomizerConfig>(DEFAULT_CONFIG);
  const [autoQrDataUrl, setAutoQrDataUrl] = useState<string | null>(null);
  const [exportScale, setExportScale] = useState<ExportScale>(3);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [mobileTab, setMobileTab] = useState<MobileTab>('content');

  const cardRef = useRef<HTMLDivElement>(null);

  const placeIdResult = useMemo(
    () => parseGoogleReviewInput(config.placeIdInput),
    [config.placeIdInput]
  );

  const activeQrDarkColor = useMemo(() => {
    if (config.useCustomColors) {
      return config.customColors.qrDarkColor;
    }
    return PALETTE_MAP[config.paletteId]?.qrDarkColor ?? '#0F172A';
  }, [config.useCustomColors, config.customColors.qrDarkColor, config.paletteId]);

  // Generate QR DataURL whenever review URL or QR color changes
  useEffect(() => {
    let cancelled = false;

    if (config.qrMode !== 'auto' || !placeIdResult.isValid) {
      setAutoQrDataUrl(null);
      return;
    }

    generateQrDataUrl(placeIdResult.reviewUrl, activeQrDarkColor)
      .then((dataUrl) => {
        if (!cancelled) {
          setAutoQrDataUrl(dataUrl);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setAutoQrDataUrl(null);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [config.qrMode, placeIdResult.isValid, placeIdResult.reviewUrl, activeQrDarkColor]);

  const showToast = (type: ToastState['type'], message: string) => {
    setToast({ id: Date.now(), type, message });
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleUpdateConfig = (patch: Partial<CustomizerConfig>) => {
    setExportError(null);
    setConfig((prev) => ({ ...prev, ...patch }));
  };

  const handleRandomize = () => {
    const randomLayout =
      LAYOUT_DEFINITIONS[Math.floor(Math.random() * LAYOUT_DEFINITIONS.length)];
    const randomPalette =
      COLOR_PALETTES[Math.floor(Math.random() * COLOR_PALETTES.length)];
    const randomFont =
      FONT_OPTIONS[Math.floor(Math.random() * FONT_OPTIONS.length)];

    setExportError(null);
    setConfig((prev) => ({
      ...prev,
      layoutId: randomLayout.id,
      paletteId: randomPalette.id,
      useCustomColors: false,
      useCustomTextColor: false,
      customTextColor: randomPalette.textColor,
      fontFamily: randomFont.name,
      frameStyle: randomLayout.recommendedFrame,
    }));
    showToast(
      'info',
      `Tema diacak: ${randomLayout.name} • ${randomPalette.name}`
    );
  };

  const handleReset = () => {
    setExportError(null);
    setConfig(DEFAULT_CONFIG);
    setExportScale(3);
    showToast('info', 'Pengaturan dikembalikan ke bawaan awal.');
  };

  const handleSwitchMobileTab = (tab: MobileTab) => {
    setMobileTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeQrDataUrl =
    config.qrMode === 'auto' ? autoQrDataUrl : config.uploadedQrDataUrl;

  const hasReadyQr = Boolean(activeQrDataUrl);

  const targetSummary =
    config.qrMode === 'auto'
      ? placeIdResult.isValid
        ? placeIdResult.extractedPlaceId
          ? `Place ID: ${placeIdResult.extractedPlaceId}`
          : 'Tautan Google Langsung'
        : 'Place ID belum valid'
      : config.uploadedFileName
      ? `File: ${config.uploadedFileName}`
      : 'Belum ada file QR';

  const handleDownloadPng = async () => {
    setExportError(null);

    if (!hasReadyQr) {
      const msg =
        config.qrMode === 'auto'
          ? 'Tidak dapat mengunduh: masukkan Google Place ID yang valid terlebih dahulu.'
          : 'Tidak dapat mengunduh: silakan unggah file gambar QR Code terlebih dahulu.';
      setExportError(msg);
      showToast('error', msg);
      return;
    }

    if (!cardRef.current) {
      const msg = 'Area pratinjau kartu belum siap dirender.';
      setExportError(msg);
      showToast('error', msg);
      return;
    }

    setIsExporting(true);
    try {
      const fileName = await exportCardToPng(cardRef.current, {
        fileName: config.brandName || 'toko-saya',
        scale: exportScale,
      });
      showToast('success', `Berhasil mengunduh ${fileName}`);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan saat mengekspor PNG HD.';
      setExportError(msg);
      showToast('error', msg);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col studio-app-bg text-slate-900">
      <Header
        onOpenGuide={() => setIsGuideOpen(true)}
        onRandomize={handleRandomize}
        onReset={handleReset}
      />

      {/* Mobile-only Sticky 3-Tab Studio Navigation (< 768px) */}
      <nav
        aria-label="Navigasi Editor Mobile"
        className="md:hidden sticky top-[58px] z-20 bg-white/95 backdrop-blur-md border-b border-indigo-100/80 px-3 py-2"
      >
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100/90 rounded-2xl border border-slate-200/70">
          <button
            type="button"
            onClick={() => handleSwitchMobileTab('content')}
            className={`flex items-center justify-center gap-1.5 min-h-[40px] px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              mobileTab === 'content'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <QrCode size={14} />
            <span>1. Konten</span>
          </button>

          <button
            type="button"
            onClick={() => handleSwitchMobileTab('style')}
            className={`flex items-center justify-center gap-1.5 min-h-[40px] px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              mobileTab === 'style'
                ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Palette size={14} />
            <span>2. Gaya</span>
          </button>

          <button
            type="button"
            onClick={() => handleSwitchMobileTab('preview')}
            className={`flex items-center justify-center gap-1.5 min-h-[40px] px-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              mobileTab === 'preview'
                ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Eye size={14} />
            <span>Preview</span>
            {hasReadyQr && (
              <span
                className={`w-2 h-2 rounded-full ${
                  mobileTab === 'preview' ? 'bg-emerald-300' : 'bg-emerald-500'
                }`}
              />
            )}
          </button>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-7 pb-24 md:pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8">
          {/* Left Panel: Editor Controls */}
          <div
            className={
              mobileTab === 'preview'
                ? 'hidden md:block md:col-span-6 lg:col-span-5'
                : 'md:col-span-6 lg:col-span-5'
            }
          >
            <EditorPanel
              config={config}
              placeIdResult={placeIdResult}
              mobileTab={mobileTab}
              onUpdate={handleUpdateConfig}
              onOpenGuide={() => setIsGuideOpen(true)}
            />
          </div>

          {/* Right Panel: Sticky on Desktop, Kept Mounted Off-screen on Mobile Tabs for Instant Download */}
          <div
            className={
              mobileTab === 'preview'
                ? 'md:col-span-6 lg:col-span-7 md:sticky md:top-[84px] md:self-start'
                : 'fixed -left-[9999px] top-0 pointer-events-none opacity-0 md:static md:opacity-100 md:pointer-events-auto md:col-span-6 lg:col-span-7 md:sticky md:top-[84px] md:self-start'
            }
          >
            <PreviewPanel
              config={config}
              qrDataUrl={activeQrDataUrl}
              hasReadyQr={hasReadyQr}
              exportScale={exportScale}
              isExporting={isExporting}
              exportError={exportError}
              targetSummary={targetSummary}
              cardRef={cardRef}
              onChangeScale={setExportScale}
              onDownloadPng={handleDownloadPng}
            />
          </div>
        </div>
      </main>

      {/* Mobile Native-Style Floating Bottom Dock (< 768px) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-indigo-100 shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.12)] px-3.5 pt-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-xl border border-slate-200 bg-white flex items-center justify-center p-1 shrink-0">
            {activeQrDataUrl ? (
              <img
                src={activeQrDataUrl}
                alt="Mini QR Preview"
                className="w-full h-full object-contain"
              />
            ) : (
              <QrCode size={18} className="text-slate-400" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900 truncate">
              {config.brandName.trim() || 'Nama Usaha Anda'}
            </p>
            <p className="text-[11px] text-slate-500 truncate">
              {hasReadyQr ? `Siap Cetak (${exportScale}x)` : 'Menunggu QR valid'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() =>
              handleSwitchMobileTab(
                mobileTab === 'preview' ? 'content' : 'preview'
              )
            }
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
          >
            {mobileTab === 'preview' ? (
              <>
                <Pencil size={13} />
                <span>Edit</span>
              </>
            ) : (
              <>
                <Eye size={14} />
                <span>Preview</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={isExporting}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 disabled:opacity-60 text-white text-xs font-bold shadow-sm cursor-pointer"
          >
            {isExporting ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Download size={14} />
            )}
            <span>{isExporting ? 'Proses...' : 'Unduh HD'}</span>
          </button>
        </div>
      </div>

      <footer className="border-t border-indigo-100/80 bg-white/80 backdrop-blur-sm py-4 px-4 text-center text-xs text-slate-500">
        QR Maps Review Customizer • Siap Cetak 300 DPI • Berjalan 100% di Browser
      </footer>

      <PlaceIdGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        onUseSamplePlaceId={() =>
          handleUpdateConfig({
            qrMode: 'auto',
            placeIdInput: 'ChIJN1t_tDeuEmsRUsoyG83frY4',
          })
        }
      />

      {/* Floating Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-20 inset-x-4 sm:inset-x-auto sm:bottom-5 sm:right-5 z-50 sm:max-w-sm flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg border bg-white text-xs font-semibold"
          style={{
            borderColor:
              toast.type === 'error'
                ? '#FECDD3'
                : toast.type === 'success'
                ? '#A7F3D0'
                : '#BFDBFE',
          }}
        >
          {toast.type === 'success' && (
            <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
          )}
          {toast.type === 'error' && (
            <XCircle size={16} className="text-rose-600 shrink-0" />
          )}
          {toast.type === 'info' && (
            <Info size={16} className="text-blue-600 shrink-0" />
          )}
          <span className="text-slate-800 flex-1">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-slate-700 ml-1 cursor-pointer"
            aria-label="Tutup notifikasi"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
