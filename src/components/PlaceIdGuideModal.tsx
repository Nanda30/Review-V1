import React from 'react';
import { ExternalLink, MapPin, Search, X } from 'lucide-react';

interface PlaceIdGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUseSamplePlaceId: () => void;
}

export const PlaceIdGuideModal: React.FC<PlaceIdGuideModalProps> = ({
  isOpen,
  onClose,
  onUseSamplePlaceId,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="place-id-guide-title"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center">
              <MapPin size={17} />
            </div>
            <h3
              id="place-id-guide-title"
              className="text-base font-bold text-slate-900"
            >
              Cara Menemukan Google Place ID Toko Anda
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
            aria-label="Tutup panduan"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm text-slate-600">
          <p className="leading-relaxed">
            Google Place ID adalah kode unik lokasi bisnis Anda (biasanya diawali{' '}
            <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 font-mono text-xs">
              ChIJ...
            </code>
            ). Saat QR dipindai, pelanggan langsung diarahkan ke halaman tulis ulasan bintang 5.
          </p>

          <ol className="space-y-3 list-decimal list-inside bg-blue-50/70 border border-blue-100 rounded-xl p-4 text-slate-700">
            <li>
              Buka{' '}
              <a
                href="https://developers.google.com/maps/documentation/places/web-service/place-id"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
              >
                Google Place ID Finder
                <ExternalLink size={13} />
              </a>
              .
            </li>
            <li>
              Ketik <strong>nama toko, kafe, atau lokasi usaha</strong> Anda di kolom pencarian peta.
            </li>
            <li>
              Klik titik lokasi bisnis Anda pada peta, lalu salin kode di bagian{' '}
              <strong>Place ID</strong>.
            </li>
            <li>
              Tempel kode tersebut pada kolom <em>Google Place ID</em> di sebelah kiri (atau tempel
              URL ulasan yang mengandung parameter <code className="text-xs">placeid=</code>).
            </li>
          </ol>

          <div className="rounded-xl border border-amber-200 bg-amber-50/80 p-3.5 text-xs text-amber-900 leading-relaxed">
            <strong>Alternatif Cepat:</strong> Jika Anda sudah memiliki gambar QR Code dari Google
            Business Profile, pilih tab <strong>Upload Gambar QR</strong> pada Langkah 1 tanpa perlu
            memasukkan Place ID.
          </div>
        </div>

        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              onUseSamplePlaceId();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
          >
            <Search size={14} />
            <span>Coba Pakai Contoh Place ID</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            Mengerti, Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
