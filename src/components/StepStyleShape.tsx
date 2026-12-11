import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Frame,
  LayoutGrid,
  Palette,
  Sliders,
  Sparkles,
} from 'lucide-react';
import {
  AspectPreset,
  CornerStyle,
  CustomizerConfig,
  FrameStyle,
  PatternStyle,
} from '../types/customizer';
import { LAYOUT_DEFINITIONS } from '../constants/layouts';
import { COLOR_PALETTES, PALETTE_MAP } from '../constants/palettes';

interface StepStyleShapeProps {
  config: CustomizerConfig;
  onUpdate: (patch: Partial<CustomizerConfig>) => void;
}

const CORNER_OPTIONS: { id: CornerStyle; label: string }[] = [
  { id: 'sharp', label: 'Tajam' },
  { id: 'rounded', label: 'Rounded' },
  { id: 'pill', label: 'Ekstra Bulat' },
];

const FRAME_OPTIONS: { id: FrameStyle; label: string }[] = [
  { id: 'none', label: 'Tanpa Garis' },
  { id: 'solid', label: 'Garis Tegas' },
  { id: 'double', label: 'Bingkai Ganda' },
  { id: 'cutline', label: 'Garis Potong' },
  { id: 'google-four-color', label: 'Google 4-Warna' },
];

const ASPECT_OPTIONS: { id: AspectPreset; label: string; sub: string }[] = [
  { id: 'portrait-3-4', label: 'Kartu Meja 3:4', sub: 'Standar' },
  { id: 'square-1-1', label: 'Stiker 1:1', sub: 'Persegi' },
  { id: 'tent-9-16', label: 'Stand Akrilik', sub: 'Tinggi 9:16' },
];

const PATTERN_OPTIONS: { id: PatternStyle; label: string }[] = [
  { id: 'none', label: 'Polos' },
  { id: 'dots', label: 'Titik Halus' },
  { id: 'grid', label: 'Grid Halus' },
];

const LAYOUT_BADGE_COLORS = [
  'bg-blue-50 text-blue-700',
  'bg-violet-50 text-violet-700',
  'bg-emerald-50 text-emerald-700',
  'bg-amber-50 text-amber-800',
  'bg-rose-50 text-rose-700',
  'bg-teal-50 text-teal-700',
];

export const StepStyleShape: React.FC<StepStyleShapeProps> = ({
  config,
  onUpdate,
}) => {
  const [showCustomPalette, setShowCustomPalette] = useState(
    config.useCustomColors
  );

  const handleSelectPalette = (paletteId: CustomizerConfig['paletteId']) => {
    const selected = PALETTE_MAP[paletteId];
    onUpdate({
      paletteId,
      useCustomColors: false,
      useCustomTextColor: false,
      customTextColor: selected.textColor,
      customColors: {
        cardBg: selected.cardBg,
        primaryAccent: selected.primaryAccent,
        textColor: selected.textColor,
        qrDarkColor: selected.qrDarkColor,
      },
    });
  };

  const handleCustomColorChange = (
    field: keyof CustomizerConfig['customColors'],
    value: string
  ) => {
    onUpdate({
      useCustomColors: true,
      customColors: {
        ...config.customColors,
        [field]: value,
      },
    });
  };

  return (
    <section className="bg-white/95 rounded-3xl border border-violet-100/90 shadow-[0_8px_30px_rgb(15,23,42,0.04)] overflow-hidden">
      {/* Header Wash */}
      <div className="bg-gradient-to-r from-violet-50/80 via-fuchsia-50/40 to-transparent px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-white text-xs font-extrabold shadow-sm shadow-violet-500/25">
            2
          </span>
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Step 2: Style & Shape
            </h2>
            <p className="text-xs text-slate-500">
              Pilih tata letak, tema warna, bingkai, dan aksen visual kartu
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 sm:p-6 space-y-6">
        {/* Layout Structure */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <LayoutGrid size={14} className="text-indigo-600" />
              Layout Structure
            </span>
            <span className="text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
              {LAYOUT_DEFINITIONS.length} Opsi
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {LAYOUT_DEFINITIONS.map((layout, idx) => {
              const isActive = config.layoutId === layout.id;
              return (
                <button
                  key={layout.id}
                  type="button"
                  onClick={() => onUpdate({ layoutId: layout.id })}
                  className={`group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-2 min-h-[48px] px-2.5 sm:px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-indigo-600 to-violet-600 border-transparent text-white shadow-md shadow-indigo-500/20'
                      : 'bg-white border-slate-200/85 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/30'
                  }`}
                  title={layout.description}
                >
                  <span className="text-[11.5px] sm:text-xs font-semibold leading-snug line-clamp-2 sm:truncate">
                    {layout.name}
                  </span>
                  <span
                    className={`self-start sm:self-auto text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : LAYOUT_BADGE_COLORS[idx % LAYOUT_BADGE_COLORS.length]
                    }`}
                  >
                    {layout.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Color Palette */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Palette size={14} className="text-violet-600" />
              Color Palette
            </span>
            <span className="text-[11px] font-semibold text-violet-600 bg-violet-50 px-2 py-0.5 rounded-full">
              {COLOR_PALETTES.length} Tema
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {COLOR_PALETTES.map((palette) => {
              const isActive =
                !config.useCustomColors && config.paletteId === palette.id;
              return (
                <button
                  key={palette.id}
                  type="button"
                  onClick={() => handleSelectPalette(palette.id)}
                  className={`flex items-center justify-between gap-2 min-h-[44px] px-2.5 sm:px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-indigo-50/70 border-indigo-500 ring-2 ring-indigo-500/20 text-indigo-950 font-bold'
                      : 'bg-white border-slate-200/85 text-slate-700 hover:border-slate-300 hover:shadow-2xs'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="inline-flex items-center -space-x-1.5 shrink-0">
                      <span
                        className="w-3.5 h-3.5 rounded-full ring-1 ring-slate-200 shadow-2xs"
                        style={{ backgroundColor: palette.cardBg }}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-full ring-1 ring-white shadow-2xs"
                        style={{ backgroundColor: palette.primaryAccent }}
                      />
                      <span
                        className="w-3.5 h-3.5 rounded-full ring-1 ring-white shadow-2xs"
                        style={{ backgroundColor: palette.secondaryAccent }}
                      />
                    </span>
                    <span className="text-xs font-semibold truncate">
                      {palette.name}
                    </span>
                  </div>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-indigo-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Custom Colors Toggle */}
          <div className="rounded-xl border border-indigo-100 bg-indigo-50/30 overflow-hidden">
            <button
              type="button"
              onClick={() => setShowCustomPalette((prev) => !prev)}
              className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-bold text-slate-700 hover:bg-indigo-50/70 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <Sliders size={13} className="text-indigo-600" />
                Kustomisasi Warna Manual
                {config.useCustomColors && (
                  <span className="px-1.5 py-0.5 rounded bg-indigo-600 text-white text-[10px]">
                    Aktif
                  </span>
                )}
              </span>
              {showCustomPalette ? (
                <ChevronUp size={15} />
              ) : (
                <ChevronDown size={15} />
              )}
            </button>

            {showCustomPalette && (
              <div className="px-3.5 pb-3.5 pt-2 border-t border-indigo-100 grid grid-cols-2 gap-2.5">
                <label className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 cursor-pointer">
                  <span>Latar Kartu</span>
                  <input
                    type="color"
                    value={config.customColors.cardBg}
                    onChange={(e) =>
                      handleCustomColorChange('cardBg', e.target.value)
                    }
                    className="w-6 h-5 rounded cursor-pointer"
                  />
                </label>
                <label className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 cursor-pointer">
                  <span>Warna Aksen</span>
                  <input
                    type="color"
                    value={config.customColors.primaryAccent}
                    onChange={(e) =>
                      handleCustomColorChange('primaryAccent', e.target.value)
                    }
                    className="w-6 h-5 rounded cursor-pointer"
                  />
                </label>
                <label className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 cursor-pointer">
                  <span>Warna Teks</span>
                  <input
                    type="color"
                    value={config.customColors.textColor}
                    onChange={(e) =>
                      handleCustomColorChange('textColor', e.target.value)
                    }
                    className="w-6 h-5 rounded cursor-pointer"
                  />
                </label>
                <label className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-white border border-slate-200 text-[11px] font-semibold text-slate-700 cursor-pointer">
                  <span>Modul QR</span>
                  <input
                    type="color"
                    value={config.customColors.qrDarkColor}
                    onChange={(e) =>
                      handleCustomColorChange('qrDarkColor', e.target.value)
                    }
                    className="w-6 h-5 rounded cursor-pointer"
                  />
                </label>
              </div>
            )}
          </div>
        </div>

        <hr className="border-slate-100" />

        {/* Frame, Corners, Aspect, Accents */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Corner Style */}
            <div className="space-y-2">
              <span className="block text-xs font-bold text-slate-700">
                Bentuk Sudut Kartu
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {CORNER_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdate({ cornerStyle: opt.id })}
                    className={`py-2 px-2 rounded-xl border text-[11px] font-semibold transition-all cursor-pointer ${
                      config.cornerStyle === opt.id
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                        : 'bg-white border-slate-200/85 text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/30'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Pattern Style */}
            <div className="space-y-2">
              <span className="block text-xs font-bold text-slate-700">
                Pola Latar Kartu
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {PATTERN_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onUpdate({ patternStyle: opt.id })}
                    className={`py-2 px-2 rounded-xl border text-[11px] font-semibold transition-all cursor-pointer ${
                      config.patternStyle === opt.id
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                        : 'bg-white border-slate-200/85 text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/30'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Frame Style */}
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Frame size={14} className="text-blue-600" />
              Gaya Bingkai / Garis Potong
            </span>
            <div className="flex flex-wrap gap-1.5">
              {FRAME_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onUpdate({ frameStyle: opt.id })}
                  className={`px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    config.frameStyle === opt.id
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 border-transparent text-white shadow-xs'
                      : 'bg-white border-slate-200/85 text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/30'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Aspect Preset */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-700">
                Rasio Ukuran Cetak
              </span>
              {config.layoutId === 'table-horizontal' && (
                <span className="text-[11px] font-semibold text-blue-600">
                  Mode Landscape 16:10 Aktif
                </span>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {ASPECT_OPTIONS.map((opt) => {
                const disabled = config.layoutId === 'table-horizontal';
                const active = !disabled && config.aspectPreset === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => onUpdate({ aspectPreset: opt.id })}
                    className={`py-2 px-2.5 rounded-xl border text-left transition-all ${
                      disabled
                        ? 'opacity-50 cursor-not-allowed bg-slate-50 border-slate-200 text-slate-400'
                        : active
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs cursor-pointer'
                        : 'bg-white border-slate-200/85 text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/30 cursor-pointer'
                    }`}
                  >
                    <div className="text-[11px] font-bold">{opt.label}</div>
                    <div
                      className={`text-[10px] ${
                        active ? 'text-indigo-100' : 'text-slate-400'
                      }`}
                    >
                      {opt.sub}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visual Accents */}
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Sparkles size={14} className="text-amber-500" />
              Aksen Visual Kartu
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onUpdate({ showStars: !config.showStars })}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  config.showStars
                    ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-2xs'
                    : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
              >
                <Check
                  size={13}
                  className={config.showStars ? 'opacity-100' : 'opacity-25'}
                />
                <span>Ikon 5 Bintang</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onUpdate({ showGoogleBadge: !config.showGoogleBadge })
                }
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  config.showGoogleBadge
                    ? 'bg-blue-50 border-blue-300 text-blue-900 shadow-2xs'
                    : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
              >
                <Check
                  size={13}
                  className={config.showGoogleBadge ? 'opacity-100' : 'opacity-25'}
                />
                <span>Badge Google</span>
              </button>

              <button
                type="button"
                onClick={() => onUpdate({ showScanLabel: !config.showScanLabel })}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                  config.showScanLabel
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-2xs'
                    : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
              >
                <Check
                  size={13}
                  className={config.showScanLabel ? 'opacity-100' : 'opacity-25'}
                />
                <span>Label &quot;SCAN HERE&quot;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
