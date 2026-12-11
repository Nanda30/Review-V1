import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  HelpCircle,
  ImagePlus,
  Link2,
  MapPin,
  MessageSquarePlus,
  Palette,
  QrCode,
  Sparkles,
  Store,
  Trash2,
  Type,
  Upload,
} from 'lucide-react';
import {
  CustomizerConfig,
  PlaceIdParseResult,
  QrSourceMode,
} from '../types/customizer';
import { CTA_PRESETS, FONT_OPTIONS } from '../constants/fonts';
import { readAndValidateQrFile } from '../utils/qrGenerator';

interface StepContentQrProps {
  config: CustomizerConfig;
  placeIdResult: PlaceIdParseResult;
  onUpdate: (patch: Partial<CustomizerConfig>) => void;
  onOpenGuide: () => void;
}

const SAMPLE_PLACE_ID = 'ChIJN1t_tDeuEmsRUsoyG83frY4';

const CTA_PILL_STYLES = [
  'bg-blue-50/80 border-blue-200/70 text-blue-700 hover:bg-blue-100/80',
  'bg-violet-50/80 border-violet-200/70 text-violet-700 hover:bg-violet-100/80',
  'bg-amber-50/80 border-amber-200/70 text-amber-800 hover:bg-amber-100/80',
];

export const StepContentQr: React.FC<StepContentQrProps> = ({
  config,
  placeIdResult,
  onUpdate,
  onOpenGuide,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleModeSwitch = (mode: QrSourceMode) => {
    setUploadError(null);
    onUpdate({ qrMode: mode });
  };

  const handleFileProcess = async (file: File | undefined) => {
    if (!file) return;
    setUploadError(null);
    try {
      const { dataUrl, fileName } = await readAndValidateQrFile(file);
      onUpdate({
        qrMode: 'upload',
        uploadedQrDataUrl: dataUrl,
        uploadedFileName: fileName,
      });
    } catch (err) {
      setUploadError(
        err instanceof Error
          ? err.message
          : 'Gagal memuat file gambar QR. Coba file lain.'
      );
    }
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    await handleFileProcess(file);
  };

  const handleCopyReviewLink = async () => {
    if (!placeIdResult.isValid || !placeIdResult.reviewUrl) return;
    try {
      await navigator.clipboard.writeText(placeIdResult.reviewUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission blocked
    }
  };

  return (
    <section className="bg-white/95 rounded-3xl border border-blue-100/90 shadow-[0_8px_30px_rgb(15,23,42,0.04)] overflow-hidden">
      {/* Header Wash */}
      <div className="bg-gradient-to-r from-blue-50/80 via-indigo-50/40 to-transparent px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white text-xs font-extrabold shadow-sm shadow-blue-500/25">
            1
          </span>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Step 1: Konten & QR Code
            </h2>
            <p className="text-xs text-slate-500">
              Atur teks brand dan sumber QR Code ulasan Anda
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-5">
        {/* Mode Switcher */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100/90 rounded-2xl border border-slate-200/70">
          <button
            type="button"
            onClick={() => handleModeSwitch('auto')}
            className={`flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] py-2.5 px-2.5 sm:px-3 rounded-xl text-[11.5px] sm:text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              config.qrMode === 'auto'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm shadow-blue-600/20'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <QrCode size={15} />
            <span>Auto QR (Place ID)</span>
          </button>
          <button
            type="button"
            onClick={() => handleModeSwitch('upload')}
            className={`flex items-center justify-center gap-1.5 sm:gap-2 min-h-[44px] py-2.5 px-2.5 sm:px-3 rounded-xl text-[11.5px] sm:text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              config.qrMode === 'upload'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm shadow-blue-600/20'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Upload size={15} />
            <span>Upload Gambar QR</span>
          </button>
        </div>

        {/* Mode Content: Auto QR vs Upload */}
        {config.qrMode === 'auto' ? (
          <div key="auto-qr-panel" className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="place-id-input"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700"
              >
                <MapPin size={13} className="text-blue-600" />
                <span>Google Place ID / URL Maps</span>
              </label>
              <div className="flex items-center gap-2.5">
                {config.placeIdInput !== SAMPLE_PLACE_ID && (
                  <button
                    type="button"
                    onClick={() => onUpdate({ placeIdInput: SAMPLE_PLACE_ID })}
                    className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 hover:underline cursor-pointer"
                  >
                    Pakai Contoh
                  </button>
                )}
                {config.placeIdInput && (
                  <button
                    type="button"
                    onClick={() => onUpdate({ placeIdInput: '' })}
                    className="text-[11px] font-semibold text-slate-400 hover:text-rose-600 cursor-pointer"
                  >
                    Kosongkan
                  </button>
                )}
              </div>
            </div>

            <input
              id="place-id-input"
              type="text"
              value={config.placeIdInput}
              onChange={(e) => onUpdate({ placeIdInput: e.target.value })}
              placeholder="Contoh: ChIJN1t_tDeuEmsRUsoyG83frY4 atau tempel URL"
              className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border text-base sm:text-sm font-mono transition-all focus:outline-none focus:ring-4 ${
                placeIdResult.error
                  ? 'border-rose-300 bg-rose-50/40 text-rose-900 focus:ring-rose-500/10 focus:border-rose-400'
                  : 'border-slate-200/90 bg-white hover:border-blue-300 text-slate-800 focus:ring-blue-500/10 focus:border-blue-500'
              }`}
            />

            {/* Validation Error or Generated URL Preview */}
            {placeIdResult.error ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700"
              >
                <AlertCircle size={15} className="shrink-0 mt-0.5 text-rose-600" />
                <span className="leading-relaxed">{placeIdResult.error}</span>
              </div>
            ) : (
              <div className="rounded-xl border border-emerald-200/80 bg-gradient-to-r from-emerald-50/90 to-teal-50/60 px-3.5 py-2.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                    <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                    <span>Tautan Ulasan Aktif</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleCopyReviewLink}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white border border-emerald-200 hover:bg-emerald-100/70 text-[11px] font-semibold text-emerald-700 transition-colors cursor-pointer"
                    >
                      {copiedLink ? <Check size={11} /> : <Copy size={11} />}
                      <span>{copiedLink ? 'Tersalin' : 'Salin Link'}</span>
                    </button>
                    <a
                      href={placeIdResult.reviewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-[11px] font-semibold text-white transition-colors"
                    >
                      <span>Tes Link</span>
                      <ExternalLink size={11} />
                    </a>
                  </div>
                </div>
                <p className="text-[11px] font-mono text-emerald-900/80 break-all leading-snug">
                  {placeIdResult.reviewUrl}
                </p>
                {placeIdResult.notice && (
                  <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200/70 rounded-lg px-2 py-1">
                    {placeIdResult.notice}
                  </p>
                )}
              </div>
            )}

            {/* Inline Place ID Guide */}
            <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-sky-50/90 to-indigo-50/60 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-950">
                  <Link2 size={14} className="text-blue-600" />
                  Cara Menemukan Place ID:
                </span>
                <button
                  type="button"
                  onClick={onOpenGuide}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:underline cursor-pointer"
                >
                  <HelpCircle size={13} />
                  <span>Panduan Lengkap</span>
                </button>
              </div>
              <div className="space-y-1.5 text-[11.5px] text-slate-600">
                <div className="flex items-start gap-2">
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] font-bold shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    Buka{' '}
                    <a
                      href="https://developers.google.com/maps/documentation/places/web-service/place-id"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 font-semibold hover:underline"
                    >
                      Google Place ID Finder
                    </a>
                    .
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-indigo-600 text-white text-[10px] font-bold shrink-0 mt-0.5">
                    2
                  </span>
                  <span>Ketik nama usaha atau toko Anda di peta pencarian.</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-violet-600 text-white text-[10px] font-bold shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Klik pin lokasi, lalu salin kode Place ID (contoh: ChIJ...) ke kolom di atas.
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div key="upload-qr-panel" className="space-y-3">
            <label className="block text-xs font-bold text-slate-700">
              Upload File QR Code (PNG, JPG, SVG, WEBP)
            </label>

            <input
              ref={fileInputRef}
              type="file"
              accept=".png,.jpg,.jpeg,.svg,.webp,image/png,image/jpeg,image/svg+xml,image/webp"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                void handleFileProcess(file);
                e.target.value = '';
              }}
            />

            {config.uploadedQrDataUrl ? (
              <div className="flex items-center justify-between gap-3 p-3 rounded-xl border border-indigo-200/70 bg-indigo-50/40">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={config.uploadedQrDataUrl}
                    alt="Preview QR terunggah"
                    className="w-14 h-14 rounded-lg border border-slate-200 bg-white object-contain p-1 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 truncate">
                      {config.uploadedFileName || 'gambar-qr.png'}
                    </p>
                    <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">
                      Siap dirender ke kartu
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold cursor-pointer"
                  >
                    Ganti
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdate({
                        uploadedQrDataUrl: null,
                        uploadedFileName: null,
                      })
                    }
                    className="p-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer"
                    aria-label="Hapus gambar QR"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ) : (
              <div
                role="button"
                tabIndex={0}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`rounded-2xl border-2 border-dashed p-6 text-center transition-colors cursor-pointer ${
                  isDragging
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-indigo-200 bg-gradient-to-br from-slate-50/70 to-indigo-50/40 hover:border-blue-400 hover:bg-blue-50/40'
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-white border border-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-2.5 shadow-xs">
                  <ImagePlus size={19} />
                </div>
                <p className="text-xs font-bold text-slate-800">
                  Klik atau seret gambar QR ke area ini
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Mendukung PNG, JPG, SVG, WEBP • Maksimal 10 MB
                </p>
              </div>
            )}

            {uploadError && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700"
              >
                <AlertCircle size={15} className="shrink-0 mt-0.5 text-rose-600" />
                <span>{uploadError}</span>
              </div>
            )}
          </div>
        )}

        <hr className="border-slate-100" />

        {/* Brand Name */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="brand-name-input"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700"
            >
              <Store size={13} className="text-indigo-600" />
              <span>Nama Toko / Brand</span>
            </label>
            <span className="text-[11px] font-medium text-slate-400">
              {config.brandName.length}/60
            </span>
          </div>
          <input
            id="brand-name-input"
            type="text"
            maxLength={60}
            value={config.brandName}
            onChange={(e) => onUpdate({ brandName: e.target.value })}
            placeholder="Contoh: Kopi Senja Nusantara"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200/90 bg-white hover:border-blue-300 text-base sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
          />
        </div>

        {/* CTA */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="cta-text-input"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700"
            >
              <MessageSquarePlus size={13} className="text-violet-600" />
              <span>Call to Action (CTA)</span>
            </label>
            <span className="text-[11px] font-medium text-slate-400">
              {config.ctaText.length}/110
            </span>
          </div>
          <input
            id="cta-text-input"
            type="text"
            maxLength={110}
            value={config.ctaText}
            onChange={(e) => onUpdate({ ctaText: e.target.value })}
            placeholder="Scan di sini untuk berikan kami bintang 5!"
            className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200/90 bg-white hover:border-blue-300 text-base sm:text-sm text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all"
          />
          <div className="flex overflow-x-auto no-scrollbar sm:flex-wrap gap-1.5 pb-1">
            {CTA_PRESETS.slice(0, 3).map((preset, idx) => (
              <button
                key={preset}
                type="button"
                onClick={() => onUpdate({ ctaText: preset })}
                className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 sm:py-1 rounded-full border text-[11px] font-medium transition-colors cursor-pointer ${
                  CTA_PILL_STYLES[idx % CTA_PILL_STYLES.length]
                }`}
              >
                <Sparkles size={10} />
                <span className="truncate max-w-[210px]">{preset}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Typography & Text Color */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
          <div className="sm:col-span-7 space-y-1.5">
            <label
              htmlFor="font-select"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700"
            >
              <Type size={13} className="text-blue-600" />
              <span>Typography ({FONT_OPTIONS.length}+ Fonts)</span>
            </label>
            <select
              id="font-select"
              value={config.fontFamily}
              onChange={(e) => onUpdate({ fontFamily: e.target.value })}
              style={{
                fontFamily:
                  FONT_OPTIONS.find((f) => f.name === config.fontFamily)?.family ??
                  'inherit',
              }}
              className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200/90 bg-white hover:border-blue-300 text-base sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 cursor-pointer transition-all"
            >
              {FONT_OPTIONS.map((font) => (
                <option
                  key={font.name}
                  value={font.name}
                  style={{ fontFamily: font.family }}
                >
                  {font.name} ({font.category})
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-5 space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="text-color-input"
                className="flex items-center gap-1.5 text-xs font-bold text-slate-700"
              >
                <Palette size={13} className="text-violet-600" />
                <span>Warna Teks</span>
              </label>
              {config.useCustomTextColor && (
                <button
                  type="button"
                  onClick={() => onUpdate({ useCustomTextColor: false })}
                  className="text-[11px] font-semibold text-blue-600 hover:underline cursor-pointer"
                >
                  Ikuti Tema
                </button>
              )}
            </div>
            <label
              htmlFor="text-color-input"
              className="flex items-center gap-2.5 min-h-[44px] px-3 py-2 rounded-xl border border-slate-200/90 bg-white hover:border-blue-300 cursor-pointer transition-all"
            >
              <input
                id="text-color-input"
                type="color"
                value={config.customTextColor}
                onChange={(e) =>
                  onUpdate({
                    customTextColor: e.target.value,
                    useCustomTextColor: true,
                  })
                }
                className="w-7 h-6 rounded border border-slate-300 cursor-pointer bg-transparent p-0"
              />
              <span className="text-xs font-mono font-semibold text-slate-700 uppercase">
                {config.useCustomTextColor ? config.customTextColor : 'Otomatis'}
              </span>
            </label>
          </div>
        </div>
      </div>
    </section>
  );
};
