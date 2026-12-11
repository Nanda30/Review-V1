export type QrSourceMode = 'auto' | 'upload';

export type LayoutId =
  | 'google-stars'
  | 'top-qr-modern'
  | 'minimalist-card'
  | 'clean-standard'
  | 'compact-badge'
  | 'capsule-pill'
  | 'geometric-elegant'
  | 'modern-asymmetric'
  | 'certificate-classic'
  | 'acrylic-arch'
  | 'ticket-coupon'
  | 'table-horizontal';

export type CornerStyle = 'sharp' | 'rounded' | 'pill';

export type FrameStyle =
  | 'none'
  | 'solid'
  | 'double'
  | 'cutline'
  | 'google-four-color';

export type PatternStyle = 'none' | 'dots' | 'grid';

export type AspectPreset = 'portrait-3-4' | 'square-1-1' | 'tent-9-16';

export type ExportScale = 2 | 3 | 4;

export type PaletteId =
  | 'google-classic'
  | 'modern-blue'
  | 'dark-mode'
  | 'coral-red'
  | 'emerald'
  | 'warm-amber'
  | 'royal-purple'
  | 'luxury-gold'
  | 'monochrome'
  | 'coffee-espresso'
  | 'rose-pink'
  | 'teal-mint';

export interface ColorPalette {
  id: PaletteId;
  name: string;
  cardBg: string;
  surfaceBg: string;
  primaryAccent: string;
  secondaryAccent: string;
  textColor: string;
  mutedTextColor: string;
  qrDarkColor: string;
  borderColor: string;
  badgeBg: string;
  badgeText: string;
  isDark: boolean;
}

export interface CustomPaletteColors {
  cardBg: string;
  primaryAccent: string;
  textColor: string;
  qrDarkColor: string;
}

export interface LayoutDefinition {
  id: LayoutId;
  name: string;
  badge: string;
  description: string;
  recommendedFrame: FrameStyle;
}

export interface FontOption {
  name: string;
  family: string;
  category: 'Sans-Serif' | 'Display' | 'Serif';
}

export interface CustomizerConfig {
  qrMode: QrSourceMode;
  placeIdInput: string;
  uploadedQrDataUrl: string | null;
  uploadedFileName: string | null;
  brandName: string;
  ctaText: string;
  fontFamily: string;
  customTextColor: string;
  useCustomTextColor: boolean;
  layoutId: LayoutId;
  paletteId: PaletteId;
  customColors: CustomPaletteColors;
  useCustomColors: boolean;
  cornerStyle: CornerStyle;
  frameStyle: FrameStyle;
  patternStyle: PatternStyle;
  aspectPreset: AspectPreset;
  showStars: boolean;
  showGoogleBadge: boolean;
  showScanLabel: boolean;
}

export interface PlaceIdParseResult {
  isValid: boolean;
  reviewUrl: string;
  extractedPlaceId: string | null;
  isDirectUrl: boolean;
  error: string | null;
  notice: string | null;
}

export interface ToastState {
  id: number;
  type: 'success' | 'error' | 'info';
  message: string;
}
