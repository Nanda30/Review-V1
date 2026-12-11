import QRCode from 'qrcode';

const ALLOWED_MIME_TYPES = new Set([
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/svg+xml',
  'image/webp',
]);

const ALLOWED_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.svg', '.webp'];
const MAX_UPLOAD_SIZE_BYTES = 10 * 1024 * 1024;

export async function generateQrDataUrl(
  targetUrl: string,
  darkColor = '#0F172A'
): Promise<string> {
  if (!targetUrl.trim()) {
    throw new Error('Tautan tujuan QR Code kosong.');
  }

  return QRCode.toDataURL(targetUrl, {
    width: 1024,
    margin: 1,
    errorCorrectionLevel: 'H',
    color: {
      dark: darkColor,
      light: '#FFFFFF',
    },
  });
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Gagal membaca data file gambar.'));
      }
    };
    reader.onerror = () => {
      reject(new Error('Gagal membaca file gambar dari perangkat Anda.'));
    };
    reader.readAsDataURL(file);
  });
}

function verifyImageDecodes(dataUrl: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('File gambar rusak atau tidak dapat didekode.'));
    img.src = dataUrl;
  });
}

export async function readAndValidateQrFile(
  file: File
): Promise<{ dataUrl: string; fileName: string }> {
  const lowerName = file.name.toLowerCase();
  const hasAllowedExtension = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
  const hasAllowedMime = file.type ? ALLOWED_MIME_TYPES.has(file.type.toLowerCase()) : false;

  if (!hasAllowedMime && !hasAllowedExtension) {
    throw new Error(
      'Format file tidak didukung. Harap unggah gambar QR berformat PNG, JPG, SVG, atau WEBP.'
    );
  }

  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    throw new Error('Ukuran file terlalu besar (maksimal 10 MB).');
  }

  const dataUrl = await readFileAsDataUrl(file);
  await verifyImageDecodes(dataUrl);

  return {
    dataUrl,
    fileName: file.name,
  };
}
