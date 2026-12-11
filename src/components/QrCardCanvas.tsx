import React from 'react';
import { QrCode, Scissors, Star } from 'lucide-react';
import {
  AspectPreset,
  ColorPalette,
  CornerStyle,
  CustomizerConfig,
  FrameStyle,
  LayoutId,
} from '../types/customizer';
import { PALETTE_MAP } from '../constants/palettes';
import { FONT_OPTIONS } from '../constants/fonts';

export interface QrCardCanvasProps {
  config: CustomizerConfig;
  qrDataUrl: string | null;
}

export function getCardBaseDimensions(
  layoutId: LayoutId,
  aspectPreset: AspectPreset
): { width: number; minHeight: number; label: string } {
  if (layoutId === 'table-horizontal') {
    return { width: 560, minHeight: 350, label: 'Landscape 16:10' };
  }
  switch (aspectPreset) {
    case 'square-1-1':
      return { width: 460, minHeight: 460, label: 'Persegi 1:1' };
    case 'tent-9-16':
      return { width: 390, minHeight: 590, label: 'Stand 9:16' };
    case 'portrait-3-4':
    default:
      return { width: 420, minHeight: 560, label: 'Kartu 3:4' };
  }
}

function getCornerRadiusPx(cornerStyle: CornerStyle): number {
  switch (cornerStyle) {
    case 'sharp':
      return 6;
    case 'pill':
      return 42;
    case 'rounded':
    default:
      return 26;
  }
}

function getAdaptiveBrandSize(text: string, base: number): number {
  const len = text.trim().length;
  if (len <= 16) return base;
  if (len <= 24) return Math.round(base * 0.88);
  if (len <= 34) return Math.round(base * 0.76);
  if (len <= 46) return Math.round(base * 0.66);
  return Math.max(15, Math.round(base * 0.58));
}

function getAdaptiveCtaSize(text: string, base: number): number {
  const len = text.trim().length;
  if (len <= 34) return base;
  if (len <= 55) return Math.round(base * 0.9);
  if (len <= 80) return Math.round(base * 0.82);
  return Math.max(11, Math.round(base * 0.74));
}

function resolvePalette(config: CustomizerConfig): ColorPalette {
  const base = PALETTE_MAP[config.paletteId] ?? PALETTE_MAP['google-classic'];
  const custom = config.customColors;

  const palette: ColorPalette = config.useCustomColors
    ? {
        ...base,
        cardBg: custom.cardBg,
        primaryAccent: custom.primaryAccent,
        textColor: custom.textColor,
        qrDarkColor: custom.qrDarkColor,
        borderColor: custom.primaryAccent,
      }
    : base;

  if (config.useCustomTextColor && config.customTextColor) {
    return {
      ...palette,
      textColor: config.customTextColor,
    };
  }
  return palette;
}

function GoogleWordmark({
  isDarkCard,
  size = 'md',
}: {
  isDarkCard: boolean;
  size?: 'sm' | 'md' | 'lg';
}) {
  const fontSize = size === 'lg' ? 34 : size === 'sm' ? 22 : 28;
  // On dark/colored surfaces, keep a crisp white pill behind Google colors for legibility & brand clarity
  if (isDarkCard) {
    return (
      <span
        className="inline-flex items-center px-3.5 py-1 rounded-full bg-white shadow-sm font-bold tracking-tight leading-none"
        style={{ fontSize, fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
      >
        <span style={{ color: '#4285F4' }}>G</span>
        <span style={{ color: '#EA4335' }}>o</span>
        <span style={{ color: '#FBBC05' }}>o</span>
        <span style={{ color: '#4285F4' }}>g</span>
        <span style={{ color: '#34A853' }}>l</span>
        <span style={{ color: '#EA4335' }}>e</span>
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center font-bold tracking-tight leading-none"
      style={{ fontSize, fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
    >
      <span style={{ color: '#4285F4' }}>G</span>
      <span style={{ color: '#EA4335' }}>o</span>
      <span style={{ color: '#FBBC05' }}>o</span>
      <span style={{ color: '#4285F4' }}>g</span>
      <span style={{ color: '#34A853' }}>l</span>
      <span style={{ color: '#EA4335' }}>e</span>
    </span>
  );
}

function FiveStars({ size = 24 }: { size?: number }) {
  return (
    <div className="inline-flex items-center gap-1.5" aria-label="5 Bintang">
      {[0, 1, 2, 3, 4].map((idx) => (
        <Star
          key={idx}
          size={size}
          fill="#FBBF24"
          stroke="#D97706"
          strokeWidth={1.6}
          className="drop-shadow-[0_1px_1px_rgba(0,0,0,0.15)]"
        />
      ))}
    </div>
  );
}

function QrBox({
  qrDataUrl,
  size,
  borderColor,
  withViewfinder = false,
  accentColor = '#2563EB',
}: {
  qrDataUrl: string | null;
  size: number;
  borderColor?: string;
  withViewfinder?: boolean;
  accentColor?: string;
}) {
  const boxStyle: React.CSSProperties = {
    width: size,
    height: size,
    padding: Math.max(10, Math.round(size * 0.055)),
    backgroundColor: '#FFFFFF',
    borderColor: borderColor ?? 'rgba(15, 23, 42, 0.12)',
  };

  return (
    <div className="relative inline-flex items-center justify-center shrink-0">
      {withViewfinder && (
        <>
          <span
            className="absolute -top-2.5 -left-2.5 w-6 h-6 border-t-4 border-l-4 rounded-tl-lg pointer-events-none"
            style={{ borderColor: accentColor }}
          />
          <span
            className="absolute -top-2.5 -right-2.5 w-6 h-6 border-t-4 border-r-4 rounded-tr-lg pointer-events-none"
            style={{ borderColor: accentColor }}
          />
          <span
            className="absolute -bottom-2.5 -left-2.5 w-6 h-6 border-b-4 border-l-4 rounded-bl-lg pointer-events-none"
            style={{ borderColor: accentColor }}
          />
          <span
            className="absolute -bottom-2.5 -right-2.5 w-6 h-6 border-b-4 border-r-4 rounded-br-lg pointer-events-none"
            style={{ borderColor: accentColor }}
          />
        </>
      )}

      <div
        className="rounded-2xl border shadow-sm flex items-center justify-center overflow-hidden"
        style={boxStyle}
      >
        {qrDataUrl ? (
          <img
            src={qrDataUrl}
            alt="QR Code Ulasan Google Maps"
            className="w-full h-full object-contain block select-none"
            draggable={false}
          />
        ) : (
          <div className="w-full h-full rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center text-center px-3 gap-1.5">
            <QrCode size={34} className="text-slate-400" />
            <span className="text-xs font-semibold text-slate-600 leading-tight">
              Belum ada QR Code
            </span>
            <span className="text-[10px] text-slate-400 leading-tight">
              Isi Place ID atau upload gambar QR
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export const QrCardCanvas = React.forwardRef<HTMLDivElement, QrCardCanvasProps>(
  ({ config, qrDataUrl }, ref) => {
    const palette = resolvePalette(config);
    const fontEntry =
      FONT_OPTIONS.find((f) => f.name === config.fontFamily) ?? FONT_OPTIONS[0];

    const { width, minHeight } = getCardBaseDimensions(
      config.layoutId,
      config.aspectPreset
    );
    const radius = getCornerRadiusPx(config.cornerStyle);

    const displayBrand = config.brandName.trim() || 'Nama Usaha Anda';
    const displayCta =
      config.ctaText.trim() || 'Scan di sini untuk berikan kami bintang 5!';

    const isSquare = config.aspectPreset === 'square-1-1';
    const isTent = config.aspectPreset === 'tent-9-16';
    const qrBaseSize =
      config.layoutId === 'table-horizontal'
        ? 192
        : isSquare
        ? 196
        : isTent
        ? 212
        : 204;

    // Pattern background overlay CSS
    const patternBgImage =
      config.patternStyle === 'dots'
        ? `radial-gradient(${
            palette.isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.09)'
          } 1.3px, transparent 1.3px)`
        : config.patternStyle === 'grid'
        ? `linear-gradient(to right, ${
            palette.isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.05)'
          } 1px, transparent 1px), linear-gradient(to bottom, ${
            palette.isDark ? 'rgba(255,255,255,0.07)' : 'rgba(15,23,42,0.05)'
          } 1px, transparent 1px)`
        : 'none';

    const patternBgSize =
      config.patternStyle === 'dots'
        ? '16px 16px'
        : config.patternStyle === 'grid'
        ? '22px 22px'
        : 'auto';

    // Frame wrapper styling
    const effectiveFrame: FrameStyle = config.frameStyle;
    const isGoogleFrame = effectiveFrame === 'google-four-color';

    const outerWrapperStyle: React.CSSProperties = {
      width,
      minHeight,
      borderRadius: radius,
      fontFamily: fontEntry.family,
      ...(isGoogleFrame
        ? {
            padding: 9,
            background:
              'conic-gradient(from -45deg, #4285F4 0deg 90deg, #34A853 90deg 180deg, #FBBC05 180deg 270deg, #EA4335 270deg 360deg)',
          }
        : {}),
    };

    const innerCardRadius = isGoogleFrame ? Math.max(4, radius - 7) : radius;

    const innerBorderStyle: React.CSSProperties =
      effectiveFrame === 'solid'
        ? { border: `3px solid ${palette.borderColor}` }
        : effectiveFrame === 'double'
        ? {
            border: `3px solid ${palette.borderColor}`,
            boxShadow: `inset 0 0 0 6px ${palette.cardBg}, inset 0 0 0 8px ${palette.primaryAccent}`,
          }
        : effectiveFrame === 'cutline'
        ? { border: `2.5px dashed ${palette.mutedTextColor}` }
        : effectiveFrame === 'none'
        ? {
            border: palette.isDark
              ? '1px solid rgba(255,255,255,0.12)'
              : '1px solid rgba(15,23,42,0.1)',
          }
        : {};

    const renderLayoutBody = () => {
      switch (config.layoutId) {
        // 1. Google Style (Bintang 5) - faithful to reference video 00:14-00:26
        case 'google-stars': {
          return (
            <div className="flex flex-col items-center justify-between text-center w-full h-full px-7 py-7 gap-4">
              <div className="flex flex-col items-center gap-1.5 w-full">
                {config.showGoogleBadge && (
                  <>
                    <span
                      className="text-sm font-semibold tracking-wide"
                      style={{ color: palette.mutedTextColor }}
                    >
                      Review Us On
                    </span>
                    <GoogleWordmark isDarkCard={palette.isDark} size="lg" />
                  </>
                )}
                {config.showScanLabel && (
                  <span
                    className="mt-1 text-xs font-extrabold uppercase tracking-[0.22em]"
                    style={{ color: palette.textColor }}
                  >
                    SCAN HERE
                  </span>
                )}
              </div>

              <QrBox
                qrDataUrl={qrDataUrl}
                size={qrBaseSize}
                borderColor={palette.borderColor}
              />

              <div className="flex flex-col items-center gap-2 w-full">
                <h2
                  className="font-extrabold leading-tight tracking-tight w-full"
                  style={{
                    color: palette.textColor,
                    fontSize: getAdaptiveBrandSize(displayBrand, 26),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayBrand}
                </h2>
                <p
                  className="font-medium leading-snug max-w-[92%]"
                  style={{
                    color: palette.mutedTextColor,
                    fontSize: getAdaptiveCtaSize(displayCta, 13),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayCta}
                </p>
                {config.showStars && (
                  <div className="pt-1">
                    <FiveStars size={26} />
                  </div>
                )}
              </div>
            </div>
          );
        }

        // 2. Top QR Modern - faithful to reference video 00:43-00:56
        case 'top-qr-modern': {
          return (
            <div className="flex flex-col items-center justify-between text-center w-full h-full px-7 py-7 gap-4">
              <div className="flex flex-col items-center gap-2 w-full">
                {config.showGoogleBadge && (
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: palette.badgeBg,
                      color: palette.badgeText,
                    }}
                  >
                    Google Maps Review
                  </span>
                )}
                <h2
                  className="font-black uppercase tracking-wide leading-tight w-full"
                  style={{
                    color: palette.textColor,
                    fontSize: getAdaptiveBrandSize(displayBrand, 30),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayBrand}
                </h2>
              </div>

              <div className="flex flex-col items-center gap-2">
                <QrBox
                  qrDataUrl={qrDataUrl}
                  size={qrBaseSize + 8}
                  borderColor={palette.borderColor}
                />
                {config.showScanLabel && (
                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.2em]"
                    style={{ color: palette.mutedTextColor }}
                  >
                    SCAN QR CODE
                  </span>
                )}
              </div>

              <div className="flex flex-col items-center gap-2.5 w-full">
                <div
                  className="w-full px-4 py-2.5 rounded-xl font-semibold leading-snug shadow-sm"
                  style={{
                    backgroundColor: palette.badgeBg,
                    color: palette.badgeText,
                    fontSize: getAdaptiveCtaSize(displayCta, 13.5),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayCta}
                </div>
                {config.showStars && <FiveStars size={20} />}
              </div>
            </div>
          );
        }

        // 3. Minimalis Kartu Bisnis - clean & airy (reference video 00:39-00:42)
        case 'minimalist-card': {
          return (
            <div className="flex flex-col items-center justify-between text-center w-full h-full px-8 py-8 gap-5">
              <div className="flex flex-col items-center gap-2 w-full">
                <h2
                  className="font-bold leading-tight tracking-tight w-full"
                  style={{
                    color: palette.textColor,
                    fontSize: getAdaptiveBrandSize(displayBrand, 31),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayBrand}
                </h2>
                <div
                  className="w-12 h-1 rounded-full"
                  style={{ backgroundColor: palette.primaryAccent }}
                />
              </div>

              <QrBox
                qrDataUrl={qrDataUrl}
                size={qrBaseSize + 12}
                borderColor={palette.borderColor}
              />

              <div className="flex flex-col items-center gap-2.5 w-full">
                <p
                  className="font-medium leading-snug w-full"
                  style={{
                    color: palette.mutedTextColor,
                    fontSize: getAdaptiveCtaSize(displayCta, 14),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayCta}
                </p>
                {config.showStars && <FiveStars size={19} />}
                {config.showGoogleBadge && (
                  <div className="pt-0.5 flex items-center gap-2 text-xs font-semibold">
                    <span style={{ color: palette.mutedTextColor }}>Powered by</span>
                    <GoogleWordmark isDarkCard={palette.isDark} size="sm" />
                  </div>
                )}
              </div>
            </div>
          );
        }

        // 4. Clean Standard
        case 'clean-standard': {
          return (
            <div className="flex flex-col items-center justify-between text-center w-full h-full px-7 py-7 gap-4">
              <div className="flex items-center justify-between w-full gap-2">
                {config.showGoogleBadge ? (
                  <GoogleWordmark isDarkCard={palette.isDark} size="sm" />
                ) : (
                  <span />
                )}
                {config.showStars && <FiveStars size={16} />}
              </div>

              <div className="flex flex-col items-center gap-1.5 w-full">
                <h2
                  className="font-extrabold leading-tight w-full"
                  style={{
                    color: palette.textColor,
                    fontSize: getAdaptiveBrandSize(displayBrand, 26),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayBrand}
                </h2>
                {config.showScanLabel && (
                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.22em]"
                    style={{ color: palette.primaryAccent }}
                  >
                    SCAN TO REVIEW
                  </span>
                )}
              </div>

              <QrBox
                qrDataUrl={qrDataUrl}
                size={qrBaseSize}
                borderColor={palette.borderColor}
              />

              <p
                className="font-semibold leading-snug w-full px-2"
                style={{
                  color: palette.mutedTextColor,
                  fontSize: getAdaptiveCtaSize(displayCta, 14),
                  overflowWrap: 'anywhere',
                  wordBreak: 'break-word',
                }}
              >
                {displayCta}
              </p>
            </div>
          );
        }

        // 5. Compact Badge (Curved header banner)
        case 'compact-badge': {
          return (
            <div className="flex flex-col items-center justify-between text-center w-full h-full pb-6 gap-4">
              <div
                className="w-full px-6 pt-6 pb-8 rounded-b-[44px] flex flex-col items-center gap-1.5 shadow-sm"
                style={{
                  backgroundColor: palette.badgeBg,
                  color: palette.badgeText,
                }}
              >
                {config.showGoogleBadge && (
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] opacity-85">
                    Google Review
                  </span>
                )}
                <h2
                  className="font-extrabold leading-tight w-full"
                  style={{
                    color: palette.badgeText,
                    fontSize: getAdaptiveBrandSize(displayBrand, 25),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayBrand}
                </h2>
              </div>

              <div className="-mt-9">
                <QrBox
                  qrDataUrl={qrDataUrl}
                  size={qrBaseSize}
                  borderColor={palette.borderColor}
                />
              </div>

              <div className="flex flex-col items-center gap-2 px-6 w-full">
                {config.showScanLabel && (
                  <span
                    className="px-3.5 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider"
                    style={{
                      backgroundColor: palette.surfaceBg,
                      color: palette.textColor,
                      border: `1px solid ${palette.borderColor}`,
                    }}
                  >
                    Arahkan Kamera HP Anda
                  </span>
                )}
                <p
                  className="font-semibold leading-snug w-full"
                  style={{
                    color: palette.textColor,
                    fontSize: getAdaptiveCtaSize(displayCta, 14),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayCta}
                </p>
                {config.showStars && <FiveStars size={20} />}
              </div>
            </div>
          );
        }

        // 6. Capsule Pill
        case 'capsule-pill': {
          return (
            <div className="flex flex-col items-center justify-between text-center w-full h-full px-7 py-7 gap-4">
              <div
                className="px-5 py-2 rounded-full border shadow-xs max-w-full"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                }}
              >
                <h2
                  className="font-extrabold leading-tight"
                  style={{
                    color: palette.textColor,
                    fontSize: getAdaptiveBrandSize(displayBrand, 22),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayBrand}
                </h2>
              </div>

              {config.showGoogleBadge && (
                <GoogleWordmark isDarkCard={palette.isDark} size="md" />
              )}

              <QrBox
                qrDataUrl={qrDataUrl}
                size={qrBaseSize - 6}
                borderColor={palette.borderColor}
              />

              <div className="flex flex-col items-center gap-2.5 w-full">
                {config.showStars && <FiveStars size={20} />}
                <div
                  className="px-5 py-2.5 rounded-full w-full font-semibold leading-snug"
                  style={{
                    backgroundColor: palette.badgeBg,
                    color: palette.badgeText,
                    fontSize: getAdaptiveCtaSize(displayCta, 13),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayCta}
                </div>
              </div>
            </div>
          );
        }

        // 7. Geometric Viewfinder Scan
        case 'geometric-elegant': {
          return (
            <div className="flex flex-col items-center justify-between text-center w-full h-full px-7 py-7 gap-5">
              <div className="flex flex-col items-center gap-1.5 w-full">
                {config.showScanLabel && (
                  <span
                    className="text-[11px] font-bold uppercase tracking-[0.26em]"
                    style={{ color: palette.primaryAccent }}
                  >
                    SCAN & REVIEW
                  </span>
                )}
                <h2
                  className="font-extrabold leading-tight w-full"
                  style={{
                    color: palette.textColor,
                    fontSize: getAdaptiveBrandSize(displayBrand, 27),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayBrand}
                </h2>
              </div>

              <QrBox
                qrDataUrl={qrDataUrl}
                size={qrBaseSize}
                borderColor={palette.borderColor}
                withViewfinder
                accentColor={palette.primaryAccent}
              />

              <div className="flex flex-col items-center gap-2 w-full">
                <p
                  className="font-medium leading-snug w-full"
                  style={{
                    color: palette.mutedTextColor,
                    fontSize: getAdaptiveCtaSize(displayCta, 14),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayCta}
                </p>
                <div className="flex items-center gap-3 pt-1">
                  {config.showGoogleBadge && (
                    <GoogleWordmark isDarkCard={palette.isDark} size="sm" />
                  )}
                  {config.showStars && <FiveStars size={18} />}
                </div>
              </div>
            </div>
          );
        }

        // 8. Modern Asimetris
        case 'modern-asymmetric': {
          return (
            <div className="flex flex-col justify-between w-full h-full overflow-hidden">
              <div
                className="px-7 pt-7 pb-6 flex flex-col gap-1.5"
                style={{
                  backgroundColor: palette.badgeBg,
                  color: palette.badgeText,
                  clipPath: 'polygon(0 0, 100% 0, 100% 84%, 0 100%)',
                }}
              >
                {config.showGoogleBadge && (
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] opacity-80">
                    Google Maps Review
                  </span>
                )}
                <h2
                  className="font-extrabold leading-tight w-full"
                  style={{
                    color: palette.badgeText,
                    fontSize: getAdaptiveBrandSize(displayBrand, 26),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayBrand}
                </h2>
              </div>

              <div className="flex flex-col items-center justify-center px-7 py-4 gap-3 flex-1">
                <QrBox
                  qrDataUrl={qrDataUrl}
                  size={qrBaseSize}
                  borderColor={palette.borderColor}
                />
                {config.showScanLabel && (
                  <span
                    className="text-xs font-extrabold uppercase tracking-[0.22em]"
                    style={{ color: palette.primaryAccent }}
                  >
                    SCAN HERE
                  </span>
                )}
              </div>

              <div className="px-7 pb-7 flex flex-col items-center text-center gap-2">
                {config.showStars && <FiveStars size={21} />}
                <p
                  className="font-semibold leading-snug w-full"
                  style={{
                    color: palette.textColor,
                    fontSize: getAdaptiveCtaSize(displayCta, 14),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayCta}
                </p>
              </div>
            </div>
          );
        }

        // 9. Gaya Sertifikat
        case 'certificate-classic': {
          return (
            <div className="flex flex-col items-center justify-between text-center w-full h-full p-5">
              <div
                className="w-full h-full flex flex-col items-center justify-between px-5 py-6 gap-4"
                style={{
                  borderRadius: Math.max(4, innerCardRadius - 10),
                  border: `2px solid ${palette.primaryAccent}`,
                }}
              >
                <div className="flex flex-col items-center gap-1.5 w-full">
                  {config.showGoogleBadge && (
                    <span
                      className="text-[10px] font-bold uppercase tracking-[0.28em]"
                      style={{ color: palette.primaryAccent }}
                    >
                      Official Customer Review
                    </span>
                  )}
                  <h2
                    className="font-bold leading-tight w-full"
                    style={{
                      color: palette.textColor,
                      fontSize: getAdaptiveBrandSize(displayBrand, 25),
                      overflowWrap: 'anywhere',
                      wordBreak: 'break-word',
                    }}
                  >
                    {displayBrand}
                  </h2>
                  <div
                    className="w-20 h-0.5 mt-1"
                    style={{ backgroundColor: palette.primaryAccent }}
                  />
                </div>

                <QrBox
                  qrDataUrl={qrDataUrl}
                  size={qrBaseSize - 10}
                  borderColor={palette.primaryAccent}
                />

                <div className="flex flex-col items-center gap-2 w-full">
                  {config.showStars && <FiveStars size={20} />}
                  <p
                    className="font-medium leading-snug w-full"
                    style={{
                      color: palette.mutedTextColor,
                      fontSize: getAdaptiveCtaSize(displayCta, 13.5),
                      overflowWrap: 'anywhere',
                      wordBreak: 'break-word',
                    }}
                  >
                    {displayCta}
                  </p>
                </div>
              </div>
            </div>
          );
        }

        // 10. Stand Akrilik Arch
        case 'acrylic-arch': {
          return (
            <div className="flex flex-col items-center justify-between text-center w-full h-full pt-6">
              <div
                className="mx-6 flex-1 w-[calc(100%-3rem)] rounded-t-[180px] rounded-b-2xl border-2 px-6 pt-8 pb-6 flex flex-col items-center justify-between gap-3"
                style={{
                  backgroundColor: palette.surfaceBg,
                  borderColor: palette.borderColor,
                }}
              >
                <div className="flex flex-col items-center gap-1.5 w-full">
                  {config.showGoogleBadge && (
                    <GoogleWordmark isDarkCard={palette.isDark} size="md" />
                  )}
                  <h2
                    className="font-extrabold leading-tight w-full"
                    style={{
                      color: palette.textColor,
                      fontSize: getAdaptiveBrandSize(displayBrand, 23),
                      overflowWrap: 'anywhere',
                      wordBreak: 'break-word',
                    }}
                  >
                    {displayBrand}
                  </h2>
                </div>

                <QrBox
                  qrDataUrl={qrDataUrl}
                  size={qrBaseSize - 12}
                  borderColor={palette.borderColor}
                />

                <div className="flex flex-col items-center gap-1.5 w-full">
                  {config.showStars && <FiveStars size={19} />}
                  <p
                    className="font-semibold leading-snug w-full"
                    style={{
                      color: palette.mutedTextColor,
                      fontSize: getAdaptiveCtaSize(displayCta, 13),
                      overflowWrap: 'anywhere',
                      wordBreak: 'break-word',
                    }}
                  >
                    {displayCta}
                  </p>
                </div>
              </div>

              <div
                className="w-full mt-4 py-3 px-6 text-center text-xs font-bold uppercase tracking-[0.22em]"
                style={{
                  backgroundColor: palette.badgeBg,
                  color: palette.badgeText,
                }}
              >
                {config.showScanLabel ? 'SCAN UNTUK ULASAN GOOGLE' : displayBrand}
              </div>
            </div>
          );
        }

        // 11. Ticket / Coupon Style
        case 'ticket-coupon': {
          return (
            <div className="relative flex flex-col items-center justify-between text-center w-full h-full px-7 py-7 gap-4">
              <div className="flex flex-col items-center gap-1.5 w-full">
                {config.showGoogleBadge && (
                  <span
                    className="px-3 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-widest"
                    style={{
                      backgroundColor: palette.badgeBg,
                      color: palette.badgeText,
                    }}
                  >
                    REVIEW PASS • GOOGLE MAPS
                  </span>
                )}
                <h2
                  className="font-extrabold leading-tight w-full mt-1"
                  style={{
                    color: palette.textColor,
                    fontSize: getAdaptiveBrandSize(displayBrand, 26),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayBrand}
                </h2>
              </div>

              <QrBox
                qrDataUrl={qrDataUrl}
                size={qrBaseSize - 8}
                borderColor={palette.borderColor}
              />

              {/* Perforation divider */}
              <div className="relative w-full flex items-center justify-center my-1">
                <div
                  className="w-full border-t-2 border-dashed"
                  style={{ borderColor: palette.borderColor }}
                />
              </div>

              <div className="flex flex-col items-center gap-2 w-full">
                <p
                  className="font-semibold leading-snug w-full"
                  style={{
                    color: palette.mutedTextColor,
                    fontSize: getAdaptiveCtaSize(displayCta, 13.5),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayCta}
                </p>
                {config.showStars && <FiveStars size={20} />}
              </div>
            </div>
          );
        }

        // 12. Stiker Meja Horizontal (2-column Landscape)
        case 'table-horizontal': {
          return (
            <div className="flex items-center justify-between w-full h-full px-7 py-6 gap-6">
              <div className="flex flex-col items-start justify-center text-left flex-1 min-w-0 gap-3">
                {config.showGoogleBadge && (
                  <div className="flex flex-col items-start gap-1">
                    <span
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: palette.mutedTextColor }}
                    >
                      Review Us On
                    </span>
                    <GoogleWordmark isDarkCard={palette.isDark} size="md" />
                  </div>
                )}

                <h2
                  className="font-extrabold leading-tight w-full"
                  style={{
                    color: palette.textColor,
                    fontSize: getAdaptiveBrandSize(displayBrand, 25),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayBrand}
                </h2>

                <p
                  className="font-medium leading-snug w-full"
                  style={{
                    color: palette.mutedTextColor,
                    fontSize: getAdaptiveCtaSize(displayCta, 13.5),
                    overflowWrap: 'anywhere',
                    wordBreak: 'break-word',
                  }}
                >
                  {displayCta}
                </p>

                {config.showStars && (
                  <div className="pt-1">
                    <FiveStars size={21} />
                  </div>
                )}
              </div>

              <div className="flex flex-col items-center justify-center gap-2 shrink-0">
                <QrBox
                  qrDataUrl={qrDataUrl}
                  size={196}
                  borderColor={palette.borderColor}
                />
                {config.showScanLabel && (
                  <span
                    className="text-[11px] font-extrabold uppercase tracking-[0.2em]"
                    style={{ color: palette.primaryAccent }}
                  >
                    SCAN HERE
                  </span>
                )}
              </div>
            </div>
          );
        }
      }
    };

    return (
      <div
        ref={ref}
        className="relative flex flex-col shadow-xl select-none overflow-hidden"
        style={outerWrapperStyle}
      >
        <div
          className="relative flex-1 w-full h-full flex flex-col overflow-hidden"
          style={{
            backgroundColor: palette.cardBg,
            backgroundImage: patternBgImage,
            backgroundSize: patternBgSize,
            borderRadius: innerCardRadius,
            ...innerBorderStyle,
          }}
        >
          {effectiveFrame === 'cutline' && (
            <div
              className="absolute top-2.5 right-3 flex items-center gap-1 text-[10px] font-semibold opacity-70 pointer-events-none"
              style={{ color: palette.mutedTextColor }}
            >
              <Scissors size={12} />
              <span>Area Potong</span>
            </div>
          )}
          {renderLayoutBody()}
        </div>
      </div>
    );
  }
);

QrCardCanvas.displayName = 'QrCardCanvas';
