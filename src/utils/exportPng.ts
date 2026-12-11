import { toPng } from 'html-to-image';
import { ExportScale } from '../types/customizer';

interface ExportCardOptions {
  fileName: string;
  scale: ExportScale;
}

async function waitForFontsWithTimeout(timeoutMs = 2500): Promise<void> {
  if (!document.fonts?.ready) return;
  await Promise.race([
    document.fonts.ready.then(() => undefined),
    new Promise<void>((resolve) => setTimeout(resolve, timeoutMs)),
  ]);
}

function sanitizeDownloadName(rawName: string): string {
  const cleaned = rawName
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'toko-saya';
}

export async function exportCardToPng(
  element: HTMLElement,
  options: ExportCardOptions
): Promise<string> {
  await waitForFontsWithTimeout();

  const width = element.offsetWidth;
  const height = element.offsetHeight;

  const renderOptions = {
    width,
    height,
    pixelRatio: options.scale,
    quality: 1,
    cacheBust: false,
  };

  let dataUrl: string;
  try {
    dataUrl = await toPng(element, renderOptions);
  } catch {
    try {
      dataUrl = await toPng(element, {
        ...renderOptions,
        skipFonts: true,
      });
    } catch {
      throw new Error(
        'Gagal merender gambar PNG. Pastikan gambar QR valid atau coba ubah font/skala ekspor lalu ulangi.'
      );
    }
  }

  const outputName = `${sanitizeDownloadName(options.fileName)}-qr-review-${options.scale}x.png`;
  const link = document.createElement('a');
  link.download = outputName;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  return outputName;
}
