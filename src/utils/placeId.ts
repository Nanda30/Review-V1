import { PlaceIdParseResult } from '../types/customizer';

const RAW_PLACE_ID_REGEX = /^[A-Za-z0-9_-]{10,120}$/;

function isGoogleHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return (
    lower === 'goo.gl' ||
    lower === 'g.page' ||
    lower.endsWith('.g.page') ||
    lower === 'google.com' ||
    lower.endsWith('.google.com') ||
    lower.includes('.google.')
  );
}

function extractPlaceIdFromUrl(parsedUrl: URL): string | null {
  const directParam =
    parsedUrl.searchParams.get('placeid') ||
    parsedUrl.searchParams.get('place_id') ||
    parsedUrl.searchParams.get('query_place_id');

  if (directParam && RAW_PLACE_ID_REGEX.test(directParam.trim())) {
    return directParam.trim();
  }

  const queryParam = parsedUrl.searchParams.get('q');
  if (queryParam) {
    const match = queryParam.match(/place_id:([A-Za-z0-9_-]{10,120})/i);
    if (match?.[1]) {
      return match[1];
    }
  }

  return null;
}

export function buildGoogleReviewUrl(placeId: string): string {
  return `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId.trim())}`;
}

export function parseGoogleReviewInput(rawInput: string): PlaceIdParseResult {
  const trimmed = rawInput.trim();

  if (!trimmed) {
    return {
      isValid: false,
      reviewUrl: '',
      extractedPlaceId: null,
      isDirectUrl: false,
      error:
        'Google Place ID masih kosong. Masukkan Place ID toko Anda (contoh: ChIJ...) atau beralih ke mode Upload Gambar QR.',
      notice: null,
    };
  }

  if (/^https?:\/\//i.test(trimmed)) {
    let parsedUrl: URL;
    try {
      parsedUrl = new URL(trimmed);
    } catch {
      return {
        isValid: false,
        reviewUrl: '',
        extractedPlaceId: null,
        isDirectUrl: false,
        error:
          'Format URL tidak valid. Pastikan tautan diawali https:// atau masukkan kode Place ID secara langsung.',
        notice: null,
      };
    }

    const extracted = extractPlaceIdFromUrl(parsedUrl);
    if (extracted) {
      return {
        isValid: true,
        reviewUrl: buildGoogleReviewUrl(extracted),
        extractedPlaceId: extracted,
        isDirectUrl: false,
        error: null,
        notice: 'Place ID berhasil diekstrak otomatis dari URL Google Anda.',
      };
    }

    if (isGoogleHostname(parsedUrl.hostname)) {
      return {
        isValid: true,
        reviewUrl: parsedUrl.toString(),
        extractedPlaceId: null,
        isDirectUrl: true,
        error: null,
        notice:
          'Menggunakan tautan Google langsung. Disarankan memakai kode Place ID agar kamera pelanggan langsung membuka jendela tulis ulasan.',
      };
    }

    return {
      isValid: false,
      reviewUrl: '',
      extractedPlaceId: null,
      isDirectUrl: false,
      error:
        'Tautan bukan berasal dari Google Maps/Review. Gunakan kode Place ID atau URL resmi Google Maps.',
      notice: null,
    };
  }

  const normalizedId = trimmed.replace(/^place_id:/i, '').trim();

  if (!RAW_PLACE_ID_REGEX.test(normalizedId)) {
    return {
      isValid: false,
      reviewUrl: '',
      extractedPlaceId: null,
      isDirectUrl: false,
      error:
        'Format Place ID tidak valid. Place ID berupa kode unik tanpa spasi (minimal 10 karakter, contoh: ChIJN1t_tDeuEmsRUsoyG83frY4).',
      notice: null,
    };
  }

  return {
    isValid: true,
    reviewUrl: buildGoogleReviewUrl(normalizedId),
    extractedPlaceId: normalizedId,
    isDirectUrl: false,
    error: null,
    notice: null,
  };
}
